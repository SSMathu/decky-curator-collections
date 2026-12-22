import asyncio
import html
import http.cookiejar
import json
import logging
import os
import re
import ssl
import time
import urllib.error
import urllib.parse
import urllib.request
import zipfile
from datetime import datetime
from pathlib import Path
from typing import Any

try:
    import certifi
except ImportError:
    certifi = None

try:
    import aiohttp
except ImportError:
    aiohttp = None

try:
    import decky as _decky_mod
    logger = _decky_mod.logger
    SETTINGS_DIR = Path(getattr(_decky_mod, "DECKY_PLUGIN_SETTINGS_DIR", "/tmp"))
except ImportError:
    try:
        import decky_plugin as _decky_mod
        logger = _decky_mod.logger
        SETTINGS_DIR = Path(getattr(_decky_mod, "DECKY_PLUGIN_SETTINGS_DIR", "/tmp"))
    except ImportError:
        logger = logging.getLogger("CuratorCollections")
        SETTINGS_DIR = Path("/tmp")

USER_AGENT = (
    "Mozilla/5.0 (X11; Linux x86_64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/130.0.0.0 Safari/537.36"
)

AGE_BYPASS_COOKIES = (
    "birthtime=0; "
    "lastagecheckage=1-January-1970; "
    "wants_mature_content=1; "
    "mature_content=1"
)

STEAMID64_BASE = 76561197960265728
AVAILABLE_REGIONS = ("US", "BR", "ES", "MX", "AR", "DE", "JP", "GB", "CA", "AU", "FR", "RU")
DEFAULT_REGIONS = ["US"]

_ACTIVE_ACCOUNT_ID = ""


def _steam_id_to_account_id(raw_id: Any) -> str:
    s = str(raw_id or "").strip()
    if not s or not s.isdigit():
        return ""
    val = int(s)
    if val >= STEAMID64_BASE:
        val = val - STEAMID64_BASE
    return str(val) if val > 0 else ""


def _detect_account_id_from_vdf() -> str:
    candidate_vdfs: list[Path] = []
    decky_home = os.environ.get("DECKY_USER_HOME") or ""
    if decky_home:
        candidate_vdfs.append(Path(decky_home) / ".local/share/Steam/config/loginusers.vdf")
        candidate_vdfs.append(Path(decky_home) / ".steam/steam/config/loginusers.vdf")
    candidate_vdfs.extend(
        [
            Path("/home/deck/.local/share/Steam/config/loginusers.vdf"),
            Path("/home/deck/.steam/steam/config/loginusers.vdf"),
            Path.home() / ".local/share/Steam/config/loginusers.vdf",
            Path.home() / ".steam/steam/config/loginusers.vdf",
        ]
    )
    for vdf_path in candidate_vdfs:
        try:
            if not vdf_path.is_file():
                continue
            text = vdf_path.read_text(encoding="utf-8", errors="replace")
            blocks = re.findall(r'"(\d{17})"\s*\{([^}]*)\}', text, re.DOTALL)
            for sid64, body in blocks:
                if re.search(r'"MostRecent"\s*"1"', body, re.IGNORECASE):
                    aid = _steam_id_to_account_id(sid64)
                    if aid:
                        return aid
        except Exception:
            continue
    return ""


def _resolve_account_id(account_id: str | None = None) -> str:
    global _ACTIVE_ACCOUNT_ID
    cleaned = _steam_id_to_account_id(account_id)
    if cleaned:
        _ACTIVE_ACCOUNT_ID = cleaned
        return cleaned
    if _ACTIVE_ACCOUNT_ID:
        return _ACTIVE_ACCOUNT_ID
    detected = _detect_account_id_from_vdf()
    if detected:
        _ACTIVE_ACCOUNT_ID = detected
    return _ACTIVE_ACCOUNT_ID


def _get_user_settings_dir(account_id: str | None = None) -> Path:
    aid = _resolve_account_id(account_id)
    if aid:
        return SETTINGS_DIR / "users" / aid
    return SETTINGS_DIR


def _config_file(account_id: str | None = None) -> Path:
    return _get_user_settings_dir(account_id) / "config.json"


def _saved_curators_file(account_id: str | None = None) -> Path:
    return _get_user_settings_dir(account_id) / "saved_curators.json"


def _followed_cache_file(account_id: str | None = None) -> Path:
    return _get_user_settings_dir(account_id) / "followed_curators_cache.json"


def _diagnostics_file(account_id: str | None = None) -> Path:
    return _get_user_settings_dir(account_id) / "curator_collections_diagnostics.json"


def _normalize_region_code(raw_code: Any) -> str:
    code = str(raw_code or "").strip().upper()
    if len(code) == 2 and code.isalpha():
        return code
    return ""


def _normalize_regions(raw_regions: Any, fallback_region: str = "") -> list[str]:
    fb = _normalize_region_code(fallback_region) or "US"
    if not isinstance(raw_regions, list):
        return [fb]
    out: list[str] = []
    seen: set[str] = set()
    for r in raw_regions:
        code = _normalize_region_code(r)
        if code and code not in seen:
            seen.add(code)
            out.append(code)
    return out if out else [fb]


ALLOWED_STEAM_HOSTS = frozenset({"store.steampowered.com"})
ALLOWED_SESSION_COOKIES = frozenset(
    {"steamLoginSecure", "sessionid", "browserid", "steamCountry"}
)
SENSITIVE_COOKIE_NAMES = frozenset({"steamLoginSecure", "sessionid"})
SYSTEM_CA_BUNDLES = (
    "/etc/ssl/certs/ca-certificates.crt",
    "/etc/ca-certificates/extracted/tls-ca-bundle.pem",
    "/etc/pki/tls/certs/ca-bundle.crt",
    "/etc/ssl/cert.pem",
)


def _validate_steam_https_url(url: str) -> None:
    parsed = urllib.parse.urlparse(url)
    host = (parsed.hostname or "").lower()
    if parsed.scheme.lower() != "https" or host not in ALLOWED_STEAM_HOSTS:
        raise ValueError(f"Blocked non-Steam or non-HTTPS URL: {parsed.scheme}://{host}")


def _has_sensitive_cookies(cookie_header: str | None) -> bool:
    if not cookie_header:
        return False
    for part in cookie_header.split(";"):
        if "=" not in part:
            continue
        k = part.split("=", 1)[0].strip()
        if k in SENSITIVE_COOKIE_NAMES:
            return True
    return False


def _iter_verified_ssl_contexts() -> list[ssl.SSLContext]:
    contexts: list[ssl.SSLContext] = []
    tried_paths: set[str] = set()

    if certifi is not None:
        try:
            cpath = certifi.where()
            if cpath and os.path.isfile(cpath):
                tried_paths.add(cpath)
                contexts.append(ssl.create_default_context(cafile=cpath))
        except Exception as exc:
            logger.warning(f"Falha ao carregar certifi: {exc}")

    for ca_path in SYSTEM_CA_BUNDLES:
        if ca_path not in tried_paths and os.path.isfile(ca_path):
            tried_paths.add(ca_path)
            try:
                contexts.append(ssl.create_default_context(cafile=ca_path))
            except Exception:
                continue

    if os.path.isdir("/etc/ssl/certs"):
        try:
            contexts.append(ssl.create_default_context(capath="/etc/ssl/certs"))
        except Exception:
            pass

    try:
        contexts.append(ssl.create_default_context())
    except Exception:
        pass

    return contexts


def _create_ssl_context() -> ssl.SSLContext:
    contexts = _iter_verified_ssl_contexts()
    return contexts[0] if contexts else ssl.create_default_context()


class _SafeSteamRedirectHandler(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        resolved = urllib.parse.urljoin(req.full_url, newurl)
        _validate_steam_https_url(resolved)
        return super().redirect_request(req, fp, code, msg, headers, resolved)


def _make_cookie_jar(cookie_header: str | None) -> http.cookiejar.CookieJar:
    jar = http.cookiejar.CookieJar()
    if not cookie_header:
        return jar
    for part in cookie_header.split(";"):
        part = part.strip()
        if "=" not in part:
            continue
        k, v = part.split("=", 1)
        k = k.strip()
        v = v.strip()
        if not k:
            continue
        cookie = http.cookiejar.Cookie(
            version=0,
            name=k,
            value=v,
            port=None,
            port_specified=False,
            domain="store.steampowered.com",
            domain_specified=True,
            domain_initial_dot=False,
            path="/",
            path_specified=True,
            secure=True,
            expires=None,
            discard=True,
            comment=None,
            comment_url=None,
            rest={},
            rfc2109=False,
        )
        jar.set_cookie(cookie)
    return jar


def _http_get(
    url: str,
    timeout: int = 20,
    cookie_header: str | None = None,
    extra_headers: dict[str, str] | None = None,
) -> str:
    _validate_steam_https_url(url)

    headers = {
        "User-Agent": USER_AGENT,
        "Accept-Language": "en-US,en;q=0.9,pt-BR;q=0.8",
    }
    if extra_headers:
        headers.update(extra_headers)

    def _do_request(ctx: ssl.SSLContext) -> str:
        jar = _make_cookie_jar(cookie_header)
        opener = urllib.request.build_opener(
            _SafeSteamRedirectHandler(),
            urllib.request.HTTPCookieProcessor(jar),
            urllib.request.HTTPSHandler(context=ctx),
        )
        req = urllib.request.Request(url, headers=headers)
        with opener.open(req, timeout=timeout) as resp:
            return resp.read().decode("utf-8", errors="replace")

    is_sensitive = _has_sensitive_cookies(cookie_header)
    last_ssl_exc: Exception | None = None

    for ctx in _iter_verified_ssl_contexts():
        try:
            return _do_request(ctx)
        except urllib.error.URLError as exc:
            reason_str = str(exc.reason)
            if isinstance(exc.reason, ssl.SSLError) or "CERTIFICATE_VERIFY_FAILED" in reason_str:
                last_ssl_exc = exc
                continue
            raise

    if last_ssl_exc is not None:
        if is_sensitive:
            logger.error(
                "SSL certificate verification failed for authenticated Steam request; refusing to send session cookies over unverified TLS."
            )
            raise RuntimeError(
                "SSL verification failed. Session cookies were NOT sent for your security. Check your network/clock."
            ) from last_ssl_exc
        logger.warning(
            "Falha na verificação SSL local para requisição pública (sem cookies de sessão); tentando fallback público."
        )
        return _do_request(ssl._create_unverified_context())

    raise RuntimeError("No SSL context available for Steam HTTPS request.")


def _read_json_file(path: Path, default: Any) -> Any:
    try:
        if path.is_file():
            return json.loads(path.read_text(encoding="utf-8"))
    except Exception as exc:
        logger.warning(f"Falha ao ler {path.name}: {exc}")
    return default


def _write_json_file(path: Path, data: Any) -> None:
    try:
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    except Exception as exc:
        logger.warning(f"Falha ao salvar {path.name}: {exc}")


def _normalize_store_filters(raw_filters: Any) -> list[dict[str, str]]:
    if not isinstance(raw_filters, list):
        return []
    out: list[dict[str, str]] = []
    seen: set[str] = set()
    for item in raw_filters:
        if not isinstance(item, dict):
            continue
        fid = str(item.get("id") or "").strip()
        if not re.match(r"^(cat|tag|deck):\d+$", fid):
            continue
        if fid in seen:
            continue
        seen.add(fid)
        mode = "exclude" if str(item.get("mode") or "").strip().lower() == "exclude" else "include"
        out.append({"id": fid, "mode": mode})
    return out


def _normalize_store_filter_scope(raw_scope: Any) -> str:
    return "plus_library" if str(raw_scope or "").strip().lower() == "plus_library" else "curator_only"


def _normalize_links(links: list[Any]) -> list[dict[str, Any]]:
    """Garante que cada vínculo tenha autoSync (bool) e migra formatos antigos."""
    normalized: list[dict[str, Any]] = []
    seen: set[tuple[str, str]] = set()
    for item in links:
        if not isinstance(item, dict):
            continue
        col_name = str(item.get("collectionName") or "").strip()
        clan_id = str(item.get("clanId") or "").strip()
        curator_input = str(item.get("curatorInput") or clan_id).strip()
        if not col_name or not curator_input:
            continue
        if not clan_id and curator_input.isdigit():
            clan_id = curator_input
        key = (col_name, clan_id or curator_input)
        if key in seen:
            continue
        seen.add(key)
        raw_known = item.get("lastKnownAppIds")
        known_ids = sorted({int(x) for x in raw_known if str(x).isdigit()}) if isinstance(raw_known, list) else []
        raw_missing = item.get("missingAppIds")
        missing_ids = sorted({int(x) for x in raw_missing if str(x).isdigit()}) if isinstance(raw_missing, list) else []
        normalized.append(
            {
                "collectionName": col_name,
                "curatorInput": curator_input,
                "clanId": clan_id,
                "curatorName": str(item.get("curatorName") or f"Curador {clan_id}").strip(),
                "reviewFilter": str(item.get("reviewFilter") or "all").strip() or "all",
                "autoSync": bool(item.get("autoSync", True)),
                "lastSync": int(item.get("lastSync") or 0),
                "lastKnownAppIds": known_ids,
                "missingAppIds": missing_ids,
                "storeFilters": _normalize_store_filters(item.get("storeFilters")),
                "storeFilterScope": _normalize_store_filter_scope(item.get("storeFilterScope")),
            }
        )
    normalized.sort(key=lambda x: (x["curatorName"].lower(), x["collectionName"].lower()))
    return normalized


def _normalize_presets(raw_presets: Any) -> list[dict[str, Any]]:
    if not isinstance(raw_presets, list):
        return []
    out: list[dict[str, Any]] = []
    seen_names: set[str] = set()
    for item in raw_presets:
        if not isinstance(item, dict):
            continue
        name = str(item.get("name") or "").strip()
        raw_ids = item.get("ids")
        if not name or not isinstance(raw_ids, list):
            continue
        key = name.lower()
        if key in seen_names:
            continue
        seen_names.add(key)
        clean_ids: list[str] = []
        seen_ids: set[str] = set()
        for rid in raw_ids:
            s = str(rid or "").strip()
            if s and s not in seen_ids:
                seen_ids.add(s)
                clean_ids.append(s)
        if clean_ids:
            out.append({"name": name, "ids": clean_ids})
    out.sort(key=lambda x: x["name"].lower())
    return out


def _load_config(account_id: str | None = None, initial_region: str = "") -> dict[str, Any]:
    cfg_path = _config_file(account_id)
    cfg = _read_json_file(cfg_path, {})
    if not isinstance(cfg, dict):
        cfg = {}
    changed = False
    if "auto_sync_on_startup" not in cfg:
        cfg["auto_sync_on_startup"] = True
    if cfg.get("language") not in ("pt-BR", "en", "es"):
        cfg["language"] = "en"
    raw_links = cfg.get("linked_collections")
    cfg["linked_collections"] = _normalize_links(raw_links if isinstance(raw_links, list) else [])
    cfg["curator_presets"] = _normalize_presets(cfg.get("curator_presets"))
    if not isinstance(cfg.get("regions"), list) or len(cfg.get("regions", [])) == 0:
        first_reg = _normalize_region_code(initial_region) or "US"
        cfg["regions"] = [first_reg]
        if account_id or _ACTIVE_ACCOUNT_ID:
            changed = True
    else:
        cfg["regions"] = _normalize_regions(cfg.get("regions"), initial_region)
    if changed:
        _save_config(cfg, account_id)
    return cfg


def _save_config(cfg: dict[str, Any], account_id: str | None = None) -> None:
    _write_json_file(_config_file(account_id), cfg)


def _load_saved_curators(account_id: str | None = None) -> list[dict[str, str]]:
    data = _read_json_file(_saved_curators_file(account_id), [])
    return data if isinstance(data, list) else []


def _load_followed_cache(account_id: str | None = None) -> list[dict[str, str]]:
    data = _read_json_file(_followed_cache_file(account_id), [])
    return data if isinstance(data, list) else []


def _save_followed_cache(curators: list[dict[str, str]], account_id: str | None = None) -> None:
    if curators:
        _write_json_file(_followed_cache_file(account_id), curators)


def _merge_curator_lists(
    primary: list[dict[str, str]], secondary: list[dict[str, str]]
) -> list[dict[str, str]]:
    merged: dict[str, dict[str, str]] = {}
    for lst in (secondary, primary):
        for item in lst:
            cid = str(item.get("clanId") or "").strip()
            if not cid:
                continue
            name = str(item.get("name") or f"Curator {cid}").strip()
            url = str(item.get("url") or f"https://store.steampowered.com/curator/{cid}/")
            if cid not in merged or (
                not name.startswith(("Curador ", "Curator "))
                and merged[cid]["name"].startswith(("Curador ", "Curator "))
            ):
                merged[cid] = {"clanId": cid, "name": name, "url": url}
            elif lst is primary and name:
                merged[cid] = {"clanId": cid, "name": name, "url": url}
    result = list(merged.values())
    result.sort(key=lambda x: x["name"].lower())
    return result


def _save_curator_to_history(clan_id: str, name: str) -> None:
    items = _load_saved_curators()
    updated = False
    for item in items:
        if item.get("clanId") == clan_id:
            if name and not name.startswith(("Curador ", "Curator ")):
                item["name"] = name
            updated = True
            break
    if not updated:
        items.append(
            {
                "clanId": clan_id,
                "name": name or f"Curador {clan_id}",
                "url": f"https://store.steampowered.com/curator/{clan_id}/",
            }
        )
    items.sort(key=lambda x: str(x.get("name", "")).lower())
    _write_json_file(_saved_curators_file(), items)


def _upsert_linked_collection(
    collection_name: str,
    curator_input: str,
    clan_id: str,
    curator_name: str,
    review_filter: str,
    auto_sync: bool = True,
    store_filters: list[dict[str, Any]] | None = None,
    store_filter_scope: str | None = None,
) -> list[dict[str, Any]]:
    """Adiciona ou atualiza o par (collectionName, clanId), permitindo múltiplos curadores por coleção."""
    cfg = _load_config()
    links: list[dict[str, Any]] = cfg["linked_collections"]
    now_ts = int(time.time())
    norm_sf = _normalize_store_filters(store_filters) if store_filters is not None else None
    norm_scope = _normalize_store_filter_scope(store_filter_scope) if store_filter_scope is not None else None

    entry = {
        "collectionName": collection_name,
        "curatorInput": curator_input,
        "clanId": clan_id,
        "curatorName": curator_name or f"Curador {clan_id}",
        "reviewFilter": review_filter or "all",
        "autoSync": bool(auto_sync),
        "lastSync": now_ts,
        "storeFilters": norm_sf if norm_sf is not None else [],
        "storeFilterScope": norm_scope if norm_scope is not None else "curator_only",
    }

    found = False
    for idx, item in enumerate(links):
        if (
            item.get("collectionName") == collection_name
            and str(item.get("clanId") or "") == str(clan_id)
        ):
            # Preserva autoSync, rastreamento e storeFilters existentes quando não sobrescritos
            entry["autoSync"] = bool(auto_sync) if auto_sync is not None else bool(item.get("autoSync", True))
            entry["lastKnownAppIds"] = item.get("lastKnownAppIds", [])
            entry["missingAppIds"] = item.get("missingAppIds", [])
            if norm_sf is None:
                entry["storeFilters"] = _normalize_store_filters(item.get("storeFilters"))
            if norm_scope is None:
                entry["storeFilterScope"] = _normalize_store_filter_scope(item.get("storeFilterScope"))
            links[idx] = entry
            found = True
            break
    if not found:
        links.append(entry)

    links = _normalize_links(links)
    cfg["linked_collections"] = links
    _save_config(cfg)
    return links


def _remove_linked_collection(collection_name: str, clan_id: str = "") -> list[dict[str, Any]]:
    cfg = _load_config()
    if clan_id:
        links = [
            item
            for item in cfg["linked_collections"]
            if not (
                item.get("collectionName") == collection_name
                and str(item.get("clanId") or "") == str(clan_id)
            )
        ]
    else:
        links = [
            item
            for item in cfg["linked_collections"]
            if item.get("collectionName") != collection_name
        ]
    cfg["linked_collections"] = _normalize_links(links)
    _save_config(cfg)
    return cfg["linked_collections"]


def _set_link_auto_sync(collection_name: str, clan_id: str, enabled: bool) -> list[dict[str, Any]]:
    cfg = _load_config()
    for item in cfg["linked_collections"]:
        if item.get("collectionName") == collection_name and (
            not clan_id or str(item.get("clanId") or "") == str(clan_id)
        ):
            item["autoSync"] = bool(enabled)
    _save_config(cfg)
    return cfg["linked_collections"]


def _set_link_review_filter(
    collection_name: str, clan_id: str, review_filter: str
) -> list[dict[str, Any]]:
    valid_filters = ("all", "recommended", "informational", "not_recommended")
    flt = review_filter if review_filter in valid_filters else "all"
    cfg = _load_config()
    for item in cfg["linked_collections"]:
        if item.get("collectionName") == collection_name and (
            not clan_id or str(item.get("clanId") or "") == str(clan_id)
        ):
            item["reviewFilter"] = flt
    _save_config(cfg)
    return cfg["linked_collections"]


def _find_cloud_storage_json(account_id: str | None = None) -> Path | None:
    aid = _resolve_account_id(account_id)
    candidate_roots: list[Path] = []
    decky_home = os.environ.get("DECKY_USER_HOME") or ""
    if decky_home:
        candidate_roots.append(Path(decky_home) / ".local/share/Steam/userdata")
        candidate_roots.append(Path(decky_home) / ".steam/steam/userdata")
    candidate_roots.extend(
        [
            Path("/home/deck/.local/share/Steam/userdata"),
            Path("/home/deck/.steam/steam/userdata"),
            Path.home() / ".local/share/Steam/userdata",
            Path.home() / ".steam/steam/userdata",
        ]
    )

    if aid:
        for root in candidate_roots:
            exact = root / aid / "config" / "cloudstorage" / "cloud-storage-namespace-1.json"
            try:
                if exact.is_file():
                    return exact
            except Exception:
                continue

    found_files: list[Path] = []
    seen_real: set[str] = set()
    for root in candidate_roots:
        try:
            if not root.exists() or not root.is_dir():
                continue
            for match in root.glob("*/config/cloudstorage/cloud-storage-namespace-1.json"):
                if not match.is_file():
                    continue
                real_key = str(match.resolve())
                if real_key in seen_real:
                    continue
                seen_real.add(real_key)
                found_files.append(match)
        except Exception:
            continue

    if not found_files:
        return None
    found_files.sort(key=lambda p: p.stat().st_mtime, reverse=True)
    return found_files[0]


MAX_CLOUD_STORAGE_BACKUPS = 10


def _backup_cloud_storage_json_sync(account_id: str | None = None) -> dict[str, Any]:
    target = _find_cloud_storage_json(account_id)
    if target is None:
        return {
            "ok": False,
            "error": "cloud-storage-namespace-1.json not found.",
        }
    stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    zip_name = f"cloud-storage-namespace-1-backup-{stamp}.zip"
    zip_path = target.parent / zip_name
    counter = 1
    while zip_path.exists():
        zip_name = f"cloud-storage-namespace-1-backup-{stamp}-{counter}.zip"
        zip_path = target.parent / zip_name
        counter += 1

    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.write(target, arcname=target.name)

    deleted_old = 0
    try:
        existing_backups = [
            p for p in target.parent.glob("cloud-storage-namespace-1-backup-*.zip") if p.is_file()
        ]
        existing_backups.sort(key=lambda p: (p.stat().st_mtime, p.name), reverse=True)
        for old_file in existing_backups[MAX_CLOUD_STORAGE_BACKUPS:]:
            try:
                old_file.unlink()
                deleted_old += 1
            except Exception as exc:
                logger.warning(f"Falha ao remover backup antigo {old_file.name}: {exc}")
        retained = min(len(existing_backups), MAX_CLOUD_STORAGE_BACKUPS)
    except Exception:
        retained = 1

    return {
        "ok": True,
        "retained_count": retained,
        "deleted_old_count": deleted_old,
        "timestamp": stamp,
    }


def _parse_curator_input(user_input: str) -> tuple[str, str | None]:
    raw = user_input.strip()
    if raw.isdigit():
        return raw, None

    match_list = re.search(r"/curator/(\d+)(?:-[^/?#]+)?/list/(\d+)", raw)
    if match_list:
        return match_list.group(1), match_list.group(2)

    match_curator = re.search(r"/curator/(\d+)", raw)
    if match_curator:
        return match_curator.group(1), None

    raise ValueError("Invalid curator URL or ID.")


def _extract_appids_from_html(fragment: str) -> list[int]:
    found = re.findall(r'data-ds-appid="([\d,]+)"', fragment)
    appids: list[int] = []
    seen: set[int] = set()
    for raw in found:
        for part in raw.split(","):
            if part.isdigit():
                appid = int(part)
                if appid not in seen:
                    seen.add(appid)
                    appids.append(appid)
    return appids


def _fetch_list_appids(clan_id: str, list_id: str) -> list[int]:
    url = f"https://store.steampowered.com/curator/{clan_id}/list/{list_id}/"
    page_html = _http_get(url, cookie_header=AGE_BYPASS_COOKIES)

    match = re.search(r'data-curatorlistdata="([^"]+)"', page_html)
    if not match:
        raise RuntimeError("Could not read data from this curator list.")

    raw_json = html.unescape(match.group(1))
    data = json.loads(raw_json)

    apps = []
    for block in data:
        for detail_list in block.get("multi_detail_lists", []):
            apps.extend(detail_list.get("apps", []))

    apps.sort(key=lambda x: x.get("sort_order", 0))

    appids: list[int] = []
    seen: set[int] = set()
    for item in apps:
        appid = item.get("recommended_app", {}).get("appid")
        if isinstance(appid, int) and appid not in seen:
            seen.add(appid)
            appids.append(appid)

    return appids


def _fetch_all_public_lists_appids(clan_id: str) -> list[int]:
    all_ids: list[int] = []
    seen: set[int] = set()
    lists_url = f"https://store.steampowered.com/curator/{clan_id}/lists/"
    try:
        page_html = _http_get(lists_url, cookie_header=AGE_BYPASS_COOKIES)
    except Exception as exc:
        logger.warning(f"Falha ao abrir listas do curador {clan_id}: {exc}")
        return all_ids

    list_ids = sorted(set(re.findall(rf"/curator/{clan_id}/list/(\d+)", page_html)))
    for lid in list_ids:
        try:
            ids = _fetch_list_appids(clan_id, lid)
            for appid in ids:
                if appid not in seen:
                    seen.add(appid)
                    all_ids.append(appid)
        except Exception as exc:
            logger.warning(f"Falha ao ler lista {lid} do curador {clan_id}: {exc}")
        time.sleep(0.2)

    return all_ids


def _fetch_curator_region_pass(
    clan_id: str,
    cc: str,
    review_filter: str = "all",
    page_size: int = 50,
) -> tuple[list[int], int]:
    filter_map = {
        "all": None,
        "recommended": "1",
        "not_recommended": "2",
        "informational": "3",
    }
    filter_value = filter_map.get(review_filter)

    appids: list[int] = []
    seen: set[int] = set()
    start = 0
    total_count = 0

    while True:
        params_dict: dict[str, Any] = {
            "query": "",
            "start": start,
            "count": page_size,
            "cc": cc,
            "l": "english",
            "ignore_preferences": "1",
        }
        if filter_value is not None:
            params_dict["filter"] = f"recommendation_{filter_value}"

        params = urllib.parse.urlencode(params_dict)
        url = (
            f"https://store.steampowered.com/curator/{clan_id}/"
            f"ajaxgetfilteredrecommendations/render/?{params}"
        )
        raw = _http_get(url, cookie_header=AGE_BYPASS_COOKIES)
        data = json.loads(raw)

        if not data.get("success"):
            raise RuntimeError(f"Steam API error (cc={cc}, start={start}).")

        results_html = data.get("results_html", "")
        if start == 0:
            total_count = int(data.get("total_count", 0) or 0)

        batch = _extract_appids_from_html(results_html)
        new_count = 0
        for appid in batch:
            if appid not in seen:
                seen.add(appid)
                appids.append(appid)
                new_count += 1

        start += page_size
        if not results_html.strip() or (total_count and start >= total_count) or new_count == 0:
            break

        time.sleep(0.2)

    return appids, total_count


def _fetch_all_curator_appids(
    clan_id: str,
    review_filter: str = "all",
    page_size: int = 50,
    regions: list[str] | None = None,
) -> dict[str, Any]:
    merged: list[int] = []
    seen: set[int] = set()
    max_reported = 0
    active_regions = _normalize_regions(regions) if regions is not None else _load_config().get("regions", DEFAULT_REGIONS)

    for cc in active_regions:
        try:
            region_ids, region_total = _fetch_curator_region_pass(
                clan_id, cc=cc, review_filter=review_filter, page_size=page_size
            )
            max_reported = max(max_reported, region_total)
            for appid in region_ids:
                if appid not in seen:
                    seen.add(appid)
                    merged.append(appid)
        except Exception as exc:
            logger.warning(f"Falha na região {cc} para curador {clan_id}: {exc}")

    if review_filter == "all":
        try:
            list_ids = _fetch_all_public_lists_appids(clan_id)
            for appid in list_ids:
                if appid not in seen:
                    seen.add(appid)
                    merged.append(appid)
        except Exception as exc:
            logger.warning(f"Falha ao mesclar listas públicas do curador {clan_id}: {exc}")

    return {
        "appids": merged,
        "total_reported": max(max_reported, len(merged)),
    }


def _fetch_curator_name_fallback(clan_id: str) -> str:
    try:
        page = _http_get(
            f"https://store.steampowered.com/curator/{clan_id}/",
            timeout=10,
            cookie_header=AGE_BYPASS_COOKIES,
        )
        m = re.search(r"<title>(.*?)</title>", page, re.IGNORECASE | re.DOTALL)
        if m:
            title = html.unescape(m.group(1)).strip()
            title = re.sub(r"^Curador Steam:\s*", "", title, flags=re.IGNORECASE)
            title = re.sub(r"^Steam Curator:\s*", "", title, flags=re.IGNORECASE)
            if title:
                return title
    except Exception:
        pass
    return f"Curador {clan_id}"


def _fetch_curator_sync(
    curator_input: str,
    review_filter: str,
    regions: list[str] | None = None,
    skip_name_lookup: bool = False,
) -> dict[str, Any]:
    clan_id, list_id = _parse_curator_input(curator_input)
    if skip_name_lookup:
        curator_name = f"Curador {clan_id}"
    else:
        curator_name = _fetch_curator_name_fallback(clan_id)
        _save_curator_to_history(clan_id, curator_name)

    if list_id:
        appids = _fetch_list_appids(clan_id, list_id)
        return {
            "ok": True,
            "clan_id": clan_id,
            "curator_name": curator_name,
            "appids": appids,
            "total_reported": len(appids),
        }

    result = _fetch_all_curator_appids(clan_id, review_filter, regions=regions)
    return {
        "ok": True,
        "clan_id": clan_id,
        "curator_name": curator_name,
        "appids": result["appids"],
        "total_reported": result["total_reported"],
    }


async def _cdp_call(ws: Any, req_id: int, method: str, params: dict[str, Any] | None = None) -> dict[str, Any]:
    payload: dict[str, Any] = {"id": req_id, "method": method}
    if params:
        payload["params"] = params
    await ws.send_json(payload)
    deadline = time.monotonic() + 8.0
    while time.monotonic() < deadline:
        msg = await ws.receive(timeout=max(0.5, deadline - time.monotonic()))
        if msg.type == aiohttp.WSMsgType.TEXT:
            data = json.loads(msg.data)
            if data.get("id") == req_id:
                return data
        elif msg.type in (aiohttp.WSMsgType.CLOSED, aiohttp.WSMsgType.ERROR):
            break
    return {}


async def _get_steam_store_cookies_via_cdp() -> str:
    if aiohttp is None:
        raise RuntimeError("aiohttp not available in Decky Python environment.")

    timeout = aiohttp.ClientTimeout(total=10)
    ws_urls: list[str] = []

    async with aiohttp.ClientSession(timeout=timeout) as session:
        try:
            async with session.get("http://127.0.0.1:8080/json/version") as resp:
                if resp.status == 200:
                    ver_data = await resp.json(content_type=None)
                    if ver_data.get("webSocketDebuggerUrl"):
                        ws_urls.append(ver_data["webSocketDebuggerUrl"])
        except Exception as exc:
            logger.warning(f"Falha ao consultar /json/version do CEF: {exc}")

        try:
            async with session.get("http://127.0.0.1:8080/json") as resp:
                if resp.status == 200:
                    targets = await resp.json(content_type=None)
                    for t in targets:
                        if isinstance(t, dict) and t.get("webSocketDebuggerUrl"):
                            ws_urls.append(t["webSocketDebuggerUrl"])
        except Exception as exc:
            logger.warning(f"Falha ao consultar /json do CEF: {exc}")

        if not ws_urls:
            raise RuntimeError("Could not connect to Steam CEF at 127.0.0.1:8080.")

        cookies_found: list[dict[str, Any]] = []

        for ws_url in ws_urls[:5]:
            parsed_ws = urllib.parse.urlparse(ws_url)
            if (parsed_ws.hostname or "").lower() not in ("127.0.0.1", "localhost"):
                continue
            try:
                async with session.ws_connect(ws_url, max_msg_size=16 * 1024 * 1024) as ws:
                    res = await _cdp_call(ws, 1, "Storage.getCookies")
                    cookies = res.get("result", {}).get("cookies", [])
                    if not cookies:
                        await _cdp_call(ws, 2, "Network.enable")
                        res2 = await _cdp_call(ws, 3, "Network.getAllCookies")
                        cookies = res2.get("result", {}).get("cookies", [])

                    if cookies:
                        cookies_found = cookies
                        break
            except Exception as exc:
                logger.warning(f"CDP falhou em {ws_url}: {exc}")
                continue

    store_cookies: dict[str, str] = {}
    for c in cookies_found:
        domain = str(c.get("domain", "")).lstrip(".").lower()
        name = str(c.get("name") or "")
        value = c.get("value")
        if not name or value is None or name not in ALLOWED_SESSION_COOKIES:
            continue
        if domain == "store.steampowered.com" or domain == "steampowered.com":
            if name not in store_cookies or domain == "store.steampowered.com":
                store_cookies[name] = str(value)

    if "steamLoginSecure" not in store_cookies:
        raise RuntimeError(
            "Store session cookie (steamLoginSecure) not found. Open the Steam Store tab once and try again."
        )

    return "; ".join(f"{k}={v}" for k, v in store_cookies.items())


def _parse_curators_from_html(page_html: str) -> dict[str, str]:
    names: dict[str, str] = {}
    if not page_html:
        return names

    normalized = page_html.replace("\/", "/")

    for match in re.finditer(
        r"""<a[^>]+href=["'](?:https?://store\.steampowered\.com)?/curator/(\d+)[^"']*["'][^>]*>(.*?)</a>""",
        normalized,
        re.IGNORECASE | re.DOTALL,
    ):
        clan_id = match.group(1)
        inner = re.sub(r"<[^>]+>", " ", match.group(2))
        text = html.unescape(re.sub(r"\s+", " ", inner)).strip()
        if text and len(text) >= 2 and (clan_id not in names or not names[clan_id]):
            names[clan_id] = text

    for match in re.finditer(r"""data-clanid=["'](\d+)["']""", normalized, re.IGNORECASE):
        cid = match.group(1)
        names.setdefault(cid, "")

    return names


def _parse_curators_from_json_obj(obj: Any, curators_map: dict[str, str]) -> None:
    if isinstance(obj, dict):
        cid = obj.get("clanid") or obj.get("curator_clanid")
        if cid is not None and str(cid).isdigit():
            cid_s = str(cid)
            name = str(obj.get("name") or "").strip()
            if cid_s not in curators_map or (name and not curators_map[cid_s]):
                curators_map[cid_s] = name

        for key in ("curators", "apps", "results", "rgCurators"):
            if key in obj:
                val = obj[key]
                if isinstance(val, dict):
                    for k, v in val.items():
                        if str(k).isdigit():
                            v_name = str(v.get("name") or "").strip() if isinstance(v, dict) else ""
                            if str(k) not in curators_map or (v_name and not curators_map[str(k)]):
                                curators_map[str(k)] = v_name
                        else:
                            _parse_curators_from_json_obj(v, curators_map)
                elif isinstance(val, list):
                    for item in val:
                        _parse_curators_from_json_obj(item, curators_map)
    elif isinstance(obj, list):
        for item in obj:
            _parse_curators_from_json_obj(item, curators_map)


def _fetch_followed_curators_sync(cookie_header: str) -> tuple[list[dict[str, str]], str, bool]:
    curators_map: dict[str, str] = {}
    debug_parts: list[str] = []
    session_logged_in = False

    for endpoint in (
        "https://store.steampowered.com/curators/ajaxgetcurators/render/",
        "https://store.steampowered.com/curators/ajaxgetcurators/",
    ):
        try:
            start = 0
            count = 50
            ajax_total = 0
            sample_keys = ""
            sample_len = 0
            while True:
                params = urllib.parse.urlencode(
                    {
                        "query": "",
                        "start": start,
                        "count": count,
                        "filter": "mycurators",
                        "l": "brazilian",
                    }
                )
                ajax_raw = _http_get(
                    f"{endpoint}?{params}",
                    cookie_header=cookie_header,
                    extra_headers={
                        "Referer": "https://store.steampowered.com/curators/mycurators/",
                        "X-Requested-With": "XMLHttpRequest",
                    },
                )
                ajax_data = json.loads(ajax_raw)
                if start == 0:
                    sample_keys = ",".join(list(ajax_data.keys())[:8])

                results_html = ajax_data.get("results_html", "")
                if start == 0:
                    sample_len = len(results_html)

                before = len(curators_map)
                batch_html = _parse_curators_from_html(results_html)
                for cid, name in batch_html.items():
                    if cid not in curators_map or (name and not curators_map[cid]):
                        curators_map[cid] = name

                _parse_curators_from_json_obj(ajax_data, curators_map)
                added = len(curators_map) - before

                ajax_total = int(ajax_data.get("total_count", 0) or 0)
                if ajax_total > 0:
                    session_logged_in = True
                start += count
                if (added == 0 and not batch_html) or (ajax_total and start >= ajax_total) or start >= 500:
                    break
                time.sleep(0.2)

            ep_short = "render" if endpoint.endswith("/render/") else "ajax"
            debug_parts.append(
                f"{ep_short}(total={ajax_total}, html_len={sample_len}, found={len(curators_map)}, keys={sample_keys})"
            )
            if curators_map:
                break
        except Exception as exc:
            ep_short = "render" if endpoint.endswith("/render/") else "ajax"
            debug_parts.append(f"{ep_short}_err={exc}")
            logger.warning(f"Falha ao ler {endpoint}: {exc}")

    try:
        ud_raw = _http_get(
            f"https://store.steampowered.com/dynamicstore/userdata/?t={int(time.time())}",
            cookie_header=cookie_header,
            extra_headers={"Referer": "https://store.steampowered.com/"},
        )
        ud = json.loads(ud_raw)
        owned_len = len(ud.get("rgOwnedApps", []) or [])
        if owned_len > 0:
            session_logged_in = True
        rg_curators = ud.get("rgCurators")
        debug_parts.append(
            f"userdata(owned={owned_len}, rgCurators={len(rg_curators) if hasattr(rg_curators, '__len__') else 0})"
        )
        _parse_curators_from_json_obj({"rgCurators": rg_curators}, curators_map)
    except Exception as exc:
        debug_parts.append(f"userdata_err={exc}")
        logger.warning(f"Falha ao ler dynamicstore/userdata: {exc}")

    if not curators_map:
        try:
            my_html = _http_get(
                "https://store.steampowered.com/curators/mycurators/",
                cookie_header=cookie_header,
                extra_headers={"Referer": "https://store.steampowered.com/"},
            )
            html_names = _parse_curators_from_html(my_html)
            for cid, name in html_names.items():
                if cid not in curators_map or (name and not curators_map[cid]):
                    curators_map[cid] = name
            debug_parts.append(f"html(len={len(my_html)}, found={len(html_names)})")
        except Exception as exc:
            debug_parts.append(f"html_err={exc}")
            logger.warning(f"Falha ao ler /curators/mycurators/: {exc}")

    result: list[dict[str, str]] = []
    fallback_lookups = 0
    for cid, name in curators_map.items():
        final_name = name
        if not final_name:
            if fallback_lookups < 25:
                final_name = _fetch_curator_name_fallback(cid)
                fallback_lookups += 1
            else:
                final_name = f"Curador {cid}"
        result.append(
            {
                "clanId": cid,
                "name": final_name,
                "url": f"https://store.steampowered.com/curator/{cid}/",
            }
        )

    result.sort(key=lambda item: item["name"].lower())
    if result:
        _save_followed_cache(result)
    return result, " | ".join(debug_parts), session_logged_in


class Plugin:
    async def get_initial_state(
        self, account_id: str = "", initial_region: str = ""
    ) -> dict[str, Any]:
        aid = _resolve_account_id(account_id)
        cfg = _load_config(aid, initial_region=initial_region)
        followed_cache = _load_followed_cache(aid)
        saved = _load_saved_curators(aid)
        curators = _merge_curator_lists(followed_cache, saved)
        avail = list(AVAILABLE_REGIONS)
        for r in cfg.get("regions", []):
            if r not in avail:
                avail.insert(0, r)
        return {
            "ok": True,
            "account_id": aid,
            "auto_sync_on_startup": bool(cfg.get("auto_sync_on_startup", True)),
            "language": cfg.get("language", "en"),
            "regions": cfg.get("regions", DEFAULT_REGIONS),
            "available_regions": avail,
            "linked_collections": cfg.get("linked_collections", []),
            "presets": cfg.get("curator_presets", []),
            "curators": curators,
        }

    async def set_language(self, language: str, account_id: str = "") -> dict[str, Any]:
        aid = _resolve_account_id(account_id)
        cfg = _load_config(aid)
        lang = language if language in ("pt-BR", "en", "es") else "en"
        cfg["language"] = lang
        _save_config(cfg, aid)
        return {"ok": True, "language": lang, "account_id": aid}

    async def set_regions(self, regions: list[str], account_id: str = "") -> dict[str, Any]:
        aid = _resolve_account_id(account_id)
        cfg = _load_config(aid)
        normalized = _normalize_regions(regions)
        cfg["regions"] = normalized
        _save_config(cfg, aid)
        return {"ok": True, "regions": normalized, "account_id": aid}

    async def set_auto_sync(self, enabled: bool) -> dict[str, Any]:
        cfg = _load_config()
        cfg["auto_sync_on_startup"] = bool(enabled)
        _save_config(cfg)
        return {"ok": True, "auto_sync_on_startup": cfg["auto_sync_on_startup"]}

    async def set_link_auto_sync(
        self, collection_name: str, clan_id: str = "", enabled: bool = True, account_id: str = ""
    ) -> dict[str, Any]:
        _resolve_account_id(account_id)
        links = _set_link_auto_sync(collection_name, clan_id, enabled)
        return {"ok": True, "linked_collections": links}

    async def link_collection(
        self,
        collection_name: str,
        curator_input: str,
        curator_name: str = "",
        review_filter: str = "all",
        auto_sync: bool = True,
        store_filters: list[dict[str, Any]] | None = None,
        store_filter_scope: str | None = None,
        account_id: str = "",
    ) -> dict[str, Any]:
        try:
            _resolve_account_id(account_id)
            clan_id, _ = _parse_curator_input(curator_input)
            final_curator_name = curator_name.strip()
            if not final_curator_name:
                final_curator_name = await asyncio.to_thread(
                    _fetch_curator_name_fallback, clan_id
                )
            _save_curator_to_history(clan_id, final_curator_name)
            links = _upsert_linked_collection(
                collection_name=collection_name.strip(),
                curator_input=curator_input.strip(),
                clan_id=clan_id,
                curator_name=final_curator_name,
                review_filter=review_filter or "all",
                auto_sync=bool(auto_sync),
                store_filters=store_filters,
                store_filter_scope=store_filter_scope,
            )
            return {
                "ok": True,
                "linked_collections": links,
                "clan_id": clan_id,
                "curator_name": final_curator_name,
            }
        except Exception as exc:
            logger.error(f"Erro ao vincular coleção: {exc}")
            return {
                "ok": False,
                "error": str(exc),
                "linked_collections": _load_config().get("linked_collections", []),
            }

    async def unlink_collection(
        self, collection_name: str, clan_id: str = "", account_id: str = ""
    ) -> dict[str, Any]:
        _resolve_account_id(account_id)
        links = _remove_linked_collection(collection_name, clan_id)
        return {"ok": True, "linked_collections": links}

    async def rename_linked_collection(
        self, old_name: str, new_name: str, account_id: str = ""
    ) -> dict[str, Any]:
        aid = _resolve_account_id(account_id)
        old_clean = str(old_name or "").strip()
        new_clean = str(new_name or "").strip()
        cfg = _load_config(aid)
        if old_clean and new_clean and old_clean != new_clean:
            for item in cfg["linked_collections"]:
                if item.get("collectionName") == old_clean:
                    item["collectionName"] = new_clean
            cfg["linked_collections"] = _normalize_links(cfg["linked_collections"])
            _save_config(cfg, aid)
        return {"ok": True, "linked_collections": cfg["linked_collections"]}

    async def set_link_review_filter(
        self, collection_name: str, clan_id: str = "", review_filter: str = "all", account_id: str = ""
    ) -> dict[str, Any]:
        _resolve_account_id(account_id)
        links = _set_link_review_filter(collection_name, clan_id, review_filter)
        return {"ok": True, "linked_collections": links}

    async def save_preset(self, name: str, ids: list[str]) -> dict[str, Any]:
        clean_name = str(name or "").strip()
        if not clean_name:
            return {"ok": False, "error": "Nome do rascunho vazio."}
        clean_ids = [str(x).strip() for x in (ids or []) if str(x).strip()]
        if not clean_ids:
            return {"ok": False, "error": "Nenhum curador para salvar no rascunho."}
        cfg = _load_config()
        presets = [p for p in cfg.get("curator_presets", []) if p.get("name", "").lower() != clean_name.lower()]
        presets.append({"name": clean_name, "ids": clean_ids})
        cfg["curator_presets"] = _normalize_presets(presets)
        _save_config(cfg)
        return {"ok": True, "presets": cfg["curator_presets"]}

    async def delete_preset(self, name: str) -> dict[str, Any]:
        clean_name = str(name or "").strip().lower()
        cfg = _load_config()
        presets = [p for p in cfg.get("curator_presets", []) if p.get("name", "").lower() != clean_name]
        cfg["curator_presets"] = _normalize_presets(presets)
        _save_config(cfg)
        return {"ok": True, "presets": cfg["curator_presets"]}

    async def touch_linked_sync(
        self,
        collection_name: str,
        clan_id: str = "",
        current_appids: list[int] | None = None,
    ) -> dict[str, Any]:
        cfg = _load_config()
        now_ts = int(time.time())
        newly_missing: list[int] = []
        current_set: set[int] | None = None
        if isinstance(current_appids, list) and len(current_appids) > 0:
            current_set = {int(x) for x in current_appids if str(x).isdigit()}
        for item in cfg["linked_collections"]:
            if item.get("collectionName") == collection_name and (
                not clan_id or str(item.get("clanId") or "") == str(clan_id)
            ):
                item["lastSync"] = now_ts
                if current_set is not None:
                    prev_known = {int(x) for x in (item.get("lastKnownAppIds") or []) if str(x).isdigit()}
                    prev_missing = {int(x) for x in (item.get("missingAppIds") or []) if str(x).isdigit()}
                    if prev_known:
                        diff = sorted(prev_known - current_set)
                        for aid in diff:
                            if aid not in newly_missing:
                                newly_missing.append(aid)
                        still_missing = sorted((prev_missing | set(diff)) - current_set)
                        item["missingAppIds"] = still_missing
                    item["lastKnownAppIds"] = sorted(current_set)
        _save_config(cfg)
        return {
            "ok": True,
            "linked_collections": cfg["linked_collections"],
            "newly_missing": newly_missing,
        }

    async def touch_linked_sync_batch(
        self,
        collection_name: str,
        entries: list[dict[str, Any]] | None = None,
        account_id: str = "",
    ) -> dict[str, Any]:
        aid = _resolve_account_id(account_id)
        cfg = _load_config(aid)
        now_ts = int(time.time())
        newly_missing: list[int] = []
        by_clan: dict[str, set[int]] = {}
        for ent in (entries or []):
            if not isinstance(ent, dict):
                continue
            cid = str(ent.get("clan_id") or "").strip()
            raw_ids = ent.get("current_appids")
            if cid and isinstance(raw_ids, list) and len(raw_ids) > 0:
                by_clan[cid] = {int(x) for x in raw_ids if str(x).isdigit()}

        for item in cfg["linked_collections"]:
            if item.get("collectionName") != collection_name:
                continue
            item_cid = str(item.get("clanId") or "")
            if by_clan and item_cid not in by_clan:
                continue
            item["lastSync"] = now_ts
            current_set = by_clan.get(item_cid)
            if current_set is not None:
                prev_known = {int(x) for x in (item.get("lastKnownAppIds") or []) if str(x).isdigit()}
                prev_missing = {int(x) for x in (item.get("missingAppIds") or []) if str(x).isdigit()}
                if prev_known:
                    diff = sorted(prev_known - current_set)
                    for app_id in diff:
                        if app_id not in newly_missing:
                            newly_missing.append(app_id)
                    still_missing = sorted((prev_missing | set(diff)) - current_set)
                    item["missingAppIds"] = still_missing[:500]
                item["lastKnownAppIds"] = sorted(current_set)[:2000]

        _save_config(cfg, aid)
        return {
            "ok": True,
            "linked_collections": cfg["linked_collections"],
            "newly_missing": newly_missing,
        }

    async def export_diagnostics(self) -> dict[str, Any]:
        try:
            cfg = _load_config()
            links = cfg.get("linked_collections", [])
            presets = cfg.get("curator_presets", [])
            total_missing = sum(len(l.get("missingAppIds") or []) for l in links)
            payload = {
                "exported_at": datetime.now().isoformat(timespec="seconds"),
                "language": cfg.get("language", "pt-BR"),
                "auto_sync_on_startup": bool(cfg.get("auto_sync_on_startup", True)),
                "linked_count": len(links),
                "presets_count": len(presets),
                "total_missing_tracked": total_missing,
                "linked_collections": [
                    {
                        "collectionName": l.get("collectionName"),
                        "curatorName": l.get("curatorName"),
                        "clanId": l.get("clanId"),
                        "reviewFilter": l.get("reviewFilter"),
                        "autoSync": l.get("autoSync"),
                        "lastSync": l.get("lastSync"),
                        "lastSyncIso": (
                            datetime.fromtimestamp(int(l["lastSync"])).isoformat(timespec="seconds")
                            if l.get("lastSync")
                            else ""
                        ),
                        "trackedAppIdsCount": len(l.get("lastKnownAppIds") or []),
                        "missingAppIds": l.get("missingAppIds") or [],
                    }
                    for l in links
                ],
                "presets": presets,
            }
            diag_path = _diagnostics_file()
            _write_json_file(diag_path, payload)
            return {
                "ok": True,
                "path": str(diag_path),
                "linked_count": len(links),
                "presets_count": len(presets),
                "total_missing_tracked": total_missing,
            }
        except Exception as exc:
            logger.error(f"Erro ao exportar diagnóstico: {exc}")
            return {"ok": False, "error": str(exc)}

    async def backup_cloud_storage_json(self, account_id: str = "") -> dict[str, Any]:
        try:
            aid = _resolve_account_id(account_id)
            return await asyncio.to_thread(_backup_cloud_storage_json_sync, aid)
        except Exception as exc:
            logger.error(f"Erro ao fazer backup do cloud-storage-namespace-1.json: {exc}")
            return {"ok": False, "error": str(exc)}

    async def get_saved_curators(self) -> dict[str, Any]:
        curators = _merge_curator_lists(_load_followed_cache(), _load_saved_curators())
        return {"ok": True, "curators": curators}

    async def fetch_followed_curators(self) -> dict[str, Any]:
        try:
            cookie_header = await _get_steam_store_cookies_via_cdp()
            curators, debug_info, session_logged_in = await asyncio.to_thread(
                _fetch_followed_curators_sync, cookie_header
            )
            merged = _merge_curator_lists(curators, _load_saved_curators()) if curators else []
            return {
                "ok": True,
                "curators": merged if curators else [],
                "debug": debug_info,
                "logged_in": session_logged_in,
            }
        except Exception as exc:
            logger.error(f"Erro ao buscar curadores seguidos: {exc}")
            return {
                "ok": False,
                "error": str(exc),
                "curators": [],
                "debug": "",
                "logged_in": False,
            }

    async def fetch_curator_appids(
        self,
        curator_input: str,
        review_filter: str = "all",
        regions: list[str] | None = None,
        account_id: str = "",
        skip_name_lookup: bool = False,
    ) -> dict[str, Any]:
        try:
            aid = _resolve_account_id(account_id)
            use_regions = _normalize_regions(regions) if regions is not None else _load_config(aid).get("regions", DEFAULT_REGIONS)
            logger.info(
                f"Buscando curador '{curator_input}' (filtro={review_filter}, regioes={use_regions})"
            )
            return await asyncio.to_thread(
                _fetch_curator_sync,
                curator_input,
                review_filter,
                use_regions,
                bool(skip_name_lookup),
            )
        except Exception as exc:
            logger.error(f"Erro ao buscar curador: {exc}")
            return {"ok": False, "error": str(exc), "appids": [], "total_reported": 0}

    async def _main(self):
        logger.info("Curator Collections iniciado.")

    async def _unload(self):
        logger.info("Curator Collections descarregado.")

    async def _uninstall(self):
        logger.info("Curator Collections removido.")

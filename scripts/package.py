#!/usr/bin/env python3
"""Packages the plugin into an installable Decky Loader zip.

Usage:
  python3 scripts/package.py           # creates decky-curator-collections-v<version>.zip
  python3 scripts/package.py --verify  # verifies existing zip (or builds and verifies)
"""
from __future__ import annotations

import ast
import json
import sys
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PKG = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
SLUG = PKG["name"]
VERSION = PKG["version"]
OUT_ZIP = ROOT / f"{SLUG}-v{VERSION}.zip"

REQUIRED_FILES = [
    "plugin.json",
    "package.json",
    "main.py",
    "README.md",
    "LICENSE",
    "dist/index.js",
]


def validate_sources() -> list[str]:
    errors: list[str] = []
    for rel in REQUIRED_FILES:
        if not (ROOT / rel).is_file():
            errors.append(f"Missing required file: {rel}")
    if (ROOT / "main.py").is_file():
        try:
            ast.parse((ROOT / "main.py").read_text(encoding="utf-8"))
        except SyntaxError as exc:
            errors.append(f"main.py syntax error: {exc}")
    for jf in ("plugin.json", "package.json"):
        if (ROOT / jf).is_file():
            try:
                json.loads((ROOT / jf).read_text(encoding="utf-8"))
            except json.JSONDecodeError as exc:
                errors.append(f"{jf} invalid JSON: {exc}")
    return errors


def build_zip() -> Path:
    errors = validate_sources()
    if errors:
        raise SystemExit("\n".join(errors))
    with zipfile.ZipFile(OUT_ZIP, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for rel in REQUIRED_FILES:
            zf.write(ROOT / rel, f"{SLUG}/{rel}")
    print(f"Packaged {OUT_ZIP.name} ({OUT_ZIP.stat().st_size} bytes)")
    return OUT_ZIP


def verify_zip(zip_path: Path) -> None:
    if not zip_path.is_file():
        raise SystemExit(f"Zip not found: {zip_path}")
    with zipfile.ZipFile(zip_path, "r") as zf:
        names = set(zf.namelist())
        for rel in REQUIRED_FILES:
            expected = f"{SLUG}/{rel}"
            if expected not in names:
                raise SystemExit(f"Missing {expected} in {zip_path.name}")
        for forbidden in (".gitignore", "config.json", ".env"):
            if any(n.endswith("/" + forbidden) or n == forbidden for n in names):
                raise SystemExit(f"Forbidden file {forbidden} in {zip_path.name}")
    print(f"Verified {zip_path.name}: OK ({len(names)} entries)")


def main() -> None:
    args = sys.argv[1:]
    if "--verify" in args:
        idx = args.index("--verify")
        target = Path(args[idx + 1]) if len(args) > idx + 1 else OUT_ZIP
        if not target.is_file():
            target = build_zip()
        verify_zip(target)
    else:
        verify_zip(build_zip())


if __name__ == "__main__":
    main()

  var STEAM_STORE_FILTERS = [
    // Steam Deck Compatibility
    { id: "deck:3", g: "Deck", en: "Steam Deck Verified", pt: "Steam Deck Verificado", es: "Verificado en Steam Deck" },
    { id: "deck:2", g: "Deck", en: "Steam Deck Playable", pt: "Steam Deck Jogável", es: "Jugable en Steam Deck" },
    { id: "deck:1", g: "Deck", en: "Steam Deck Unsupported", pt: "Steam Deck Não compatível", es: "No compatible en Steam Deck" },
    { id: "deck:0", g: "Deck", en: "Steam Deck Unknown", pt: "Steam Deck Desconhecido", es: "Desconocido en Steam Deck" },

    // Players & Multiplayer (Steam Store Categories)
    { id: "cat:2", g: "Players", en: "Single-player", pt: "Um jogador", es: "Un jugador" },
    { id: "cat:1", g: "Players", en: "Multi-player", pt: "Multijogador", es: "Multijugador" },
    { id: "cat:9", g: "Players", en: "Co-op", pt: "Cooperativo", es: "Cooperativo" },
    { id: "cat:38", g: "Players", en: "Online Co-op", pt: "Cooperativo online", es: "Cooperativo en línea" },
    { id: "cat:48", g: "Players", en: "LAN Co-op", pt: "Cooperativo em LAN", es: "Cooperativo en LAN" },
    { id: "cat:39", g: "Players", en: "Shared/Split Screen Co-op", pt: "Cooperativo em tela dividida", es: "Cooperativo en pantalla dividida" },
    { id: "cat:49", g: "Players", en: "PvP", pt: "JxJ (PvP)", es: "JcJ (PvP)" },
    { id: "cat:36", g: "Players", en: "Online PvP", pt: "JxJ online", es: "JcJ en línea" },
    { id: "cat:47", g: "Players", en: "LAN PvP", pt: "JxJ em LAN", es: "JcJ en LAN" },
    { id: "cat:37", g: "Players", en: "Shared/Split Screen PvP", pt: "JxJ em tela dividida", es: "JcJ en pantalla dividida" },
    { id: "cat:24", g: "Players", en: "Shared/Split Screen", pt: "Tela dividida", es: "Pantalla dividida" },
    { id: "cat:20", g: "Players", en: "MMO", pt: "MMO", es: "MMO" },
    { id: "cat:27", g: "Players", en: "Cross-Platform Multiplayer", pt: "Multijogador multiplataforma", es: "Multijugador multiplataforma" },

    // Features & Hardware (Steam Store Categories)
    { id: "cat:28", g: "Feature", en: "Full controller support", pt: "Compatibilidade total com controle", es: "Compatibilidad total con mando" },
    { id: "cat:18", g: "Feature", en: "Partial controller support", pt: "Compatibilidade parcial com controle", es: "Compatibilidad parcial con mando" },
    { id: "cat:22", g: "Feature", en: "Steam Achievements", pt: "Conquistas Steam", es: "Logros de Steam" },
    { id: "cat:23", g: "Feature", en: "Steam Cloud", pt: "Nuvem Steam", es: "Steam Cloud" },
    { id: "cat:29", g: "Feature", en: "Steam Trading Cards", pt: "Cartas Colecionáveis Steam", es: "Cromos de Steam" },
    { id: "cat:30", g: "Feature", en: "Steam Workshop", pt: "Oficina Steam", es: "Steam Workshop" },
    { id: "cat:62", g: "Feature", en: "Family Sharing", pt: "Compartilhamento em família", es: "Préstamo familiar" },
    { id: "cat:44", g: "Feature", en: "Remote Play Together", pt: "Remote Play Together", es: "Remote Play Together" },
    { id: "cat:41", g: "Feature", en: "Remote Play on Phone", pt: "Remote Play no celular", es: "Remote Play en teléfono" },
    { id: "cat:42", g: "Feature", en: "Remote Play on Tablet", pt: "Remote Play no tablet", es: "Remote Play en tablet" },
    { id: "cat:43", g: "Feature", en: "Remote Play on TV", pt: "Remote Play na TV", es: "Remote Play en TV" },
    { id: "cat:53", g: "Feature", en: "VR Supported", pt: "Compatível com RV (VR)", es: "Compatible con RV (VR)" },
    { id: "cat:54", g: "Feature", en: "VR Only", pt: "Apenas RV (VR)", es: "Solo RV (VR)" },
    { id: "cat:52", g: "Feature", en: "Tracked Controller Support", pt: "Controle rastreado RV", es: "Mando con seguimiento RV" },
    { id: "cat:61", g: "Feature", en: "HDR available", pt: "HDR disponível", es: "HDR disponible" },
    { id: "cat:13", g: "Feature", en: "Captions available", pt: "Legendas disponíveis", es: "Subtítulos disponibles" },
    { id: "cat:14", g: "Feature", en: "Commentary available", pt: "Comentários disponíveis", es: "Comentarios disponibles" },
    { id: "cat:15", g: "Feature", en: "Stats", pt: "Estatísticas", es: "Estadísticas" },
    { id: "cat:17", g: "Feature", en: "Includes level editor", pt: "Inclui editor de níveis", es: "Incluye editor de niveles" },
    { id: "cat:25", g: "Feature", en: "Steam Leaderboards", pt: "Classificações Steam", es: "Tablas de clasificación" },
    { id: "cat:35", g: "Feature", en: "In-App Purchases", pt: "Compras no aplicativo", es: "Compras dentro de la aplicación" },
    { id: "cat:8", g: "Feature", en: "Valve Anti-Cheat enabled", pt: "VAC ativado", es: "VAC activado" },

    // Genres & Store Tags
    { id: "tag:19", g: "Tag", en: "Action", pt: "Ação", es: "Acción" },
    { id: "tag:21", g: "Tag", en: "Adventure", pt: "Aventura", es: "Aventura" },
    { id: "tag:4106", g: "Tag", en: "Action-Adventure", pt: "Ação e Aventura", es: "Acción y aventura" },
    { id: "tag:122", g: "Tag", en: "RPG", pt: "RPG", es: "Rol (RPG)" },
    { id: "tag:4231", g: "Tag", en: "Action RPG", pt: "RPG de Ação", es: "Rol de acción" },
    { id: "tag:4434", g: "Tag", en: "JRPG", pt: "JRPG", es: "JRPG" },
    { id: "tag:9", g: "Tag", en: "Strategy", pt: "Estratégia", es: "Estrategia" },
    { id: "tag:1676", g: "Tag", en: "RTS", pt: "Estratégia em Tempo Real (RTS)", es: "Estrategia en tiempo real (RTS)" },
    { id: "tag:1708", g: "Tag", en: "Tactical", pt: "Tático", es: "Táctico" },
    { id: "tag:1677", g: "Tag", en: "Turn-Based", pt: "Em Turnos", es: "Por turnos" },
    { id: "tag:599", g: "Tag", en: "Simulation", pt: "Simulação", es: "Simulación" },
    { id: "tag:597", g: "Tag", en: "Casual", pt: "Casual", es: "Casual" },
    { id: "tag:492", g: "Tag", en: "Indie", pt: "Indie", es: "Indie" },
    { id: "tag:701", g: "Tag", en: "Sports", pt: "Esportes", es: "Deportes" },
    { id: "tag:699", g: "Tag", en: "Racing", pt: "Corrida", es: "Carreras" },
    { id: "tag:113", g: "Tag", en: "Free to Play", pt: "Gratuito para Jogar", es: "Free to Play" },
    { id: "tag:493", g: "Tag", en: "Early Access", pt: "Acesso Antecipado", es: "Acceso anticipado" },
    { id: "tag:1667", g: "Tag", en: "Horror", pt: "Terror", es: "Terror" },
    { id: "tag:1721", g: "Tag", en: "Psychological Horror", pt: "Terror Psicológico", es: "Terror psicológico" },
    { id: "tag:1662", g: "Tag", en: "Survival", pt: "Sobrevivência", es: "Supervivencia" },
    { id: "tag:1695", g: "Tag", en: "Open World", pt: "Mundo Aberto", es: "Mundo abierto" },
    { id: "tag:1625", g: "Tag", en: "Platformer", pt: "Plataforma", es: "Plataformas" },
    { id: "tag:1628", g: "Tag", en: "Metroidvania", pt: "Metroidvania", es: "Metroidvania" },
    { id: "tag:1664", g: "Tag", en: "Puzzle", pt: "Quebra-cabeça", es: "Puzles" },
    { id: "tag:1716", g: "Tag", en: "Roguelike", pt: "Roguelike", es: "Roguelike" },
    { id: "tag:3959", g: "Tag", en: "Roguelite", pt: "Roguelite", es: "Roguelite" },
    { id: "tag:29482", g: "Tag", en: "Souls-like", pt: "Souls-like", es: "Souls-like" },
    { id: "tag:1743", g: "Tag", en: "Fighting", pt: "Luta", es: "Lucha" },
    { id: "tag:4158", g: "Tag", en: "Beat 'em up", pt: "Beat 'em up", es: "Beat 'em up" },
    { id: "tag:1646", g: "Tag", en: "Hack and Slash", pt: "Hack and Slash", es: "Hack and Slash" },
    { id: "tag:1774", g: "Tag", en: "Shooter", pt: "Tiro", es: "Disparos" },
    { id: "tag:1663", g: "Tag", en: "FPS", pt: "FPS", es: "FPS" },
    { id: "tag:3814", g: "Tag", en: "Third-Person Shooter", pt: "Tiro em Terceira Pessoa", es: "Disparos en tercera persona" },
    { id: "tag:4255", g: "Tag", en: "Shoot 'Em Up", pt: "Shoot 'Em Up", es: "Shoot 'Em Up" },
    { id: "tag:1687", g: "Tag", en: "Stealth", pt: "Furtivo", es: "Sigilo" },
    { id: "tag:3799", g: "Tag", en: "Visual Novel", pt: "Romance Visual", es: "Novela visual" },
    { id: "tag:4085", g: "Tag", en: "Anime", pt: "Anime", es: "Anime" },
    { id: "tag:4004", g: "Tag", en: "Retro", pt: "Retrô", es: "Retro" },
    { id: "tag:3964", g: "Tag", en: "Pixel Graphics", pt: "Gráficos Pixelados", es: "Gráficos pixelados" },
    { id: "tag:1742", g: "Tag", en: "Story Rich", pt: "Boa Trama", es: "Buena trama" },
    { id: "tag:4166", g: "Tag", en: "Atmospheric", pt: "Atmosférico", es: "Atmosférico" },
    { id: "tag:1684", g: "Tag", en: "Fantasy", pt: "Fantasia", es: "Fantasía" },
    { id: "tag:3942", g: "Tag", en: "Sci-fi", pt: "Ficção Científica", es: "Ciencia ficción" },
    { id: "tag:1756", g: "Tag", en: "Great Soundtrack", pt: "Trilha Sonora Excelente", es: "Gran banda sonora" },
    { id: "tag:1666", g: "Tag", en: "Card Game", pt: "Jogo de Cartas", es: "Juego de cartas" },
    { id: "tag:1645", g: "Tag", en: "Tower Defense", pt: "Defesa de Torres", es: "Defensa de torres" },
    { id: "tag:1752", g: "Tag", en: "Rhythm", pt: "Ritmo", es: "Ritmo" },
    { id: "tag:1654", g: "Tag", en: "Relaxing", pt: "Relaxante", es: "Relajante" },
    { id: "tag:1719", g: "Tag", en: "Comedy", pt: "Comédia", es: "Comedia" },
    { id: "tag:128", g: "Tag", en: "Massively Multiplayer", pt: "Multijogador Massivo", es: "Multijugador masivo" },
    { id: "tag:21978", g: "Tag", en: "VR", pt: "RV (VR)", es: "RV (VR)" },
    { id: "tag:4667", g: "Tag", en: "Violent", pt: "Violento", es: "Violento" },
    { id: "tag:4345", g: "Tag", en: "Gore", pt: "Sangue / Gore", es: "Gore" },
    { id: "tag:12095", g: "Tag", en: "Sexual Content", pt: "Conteúdo Sexual", es: "Contenido sexual" },
    { id: "tag:6650", g: "Tag", en: "Nudity", pt: "Nudez", es: "Desnudez" },
    { id: "tag:9130", g: "Tag", en: "Hentai", pt: "Hentai", es: "Hentai" }
  ];

  function getStoreFilterLabel(filterId, lang) {
    var fid = String(filterId || "");
    for (var i = 0; i < STEAM_STORE_FILTERS.length; i++) {
      var f = STEAM_STORE_FILTERS[i];
      if (f.id === fid) {
        if (lang === "pt-BR") return f.pt;
        if (lang === "es") return f.es;
        return f.en;
      }
    }
    return fid;
  }

  function getStoreFilterDropdownOptions(lang, category) {
    var cat = String(category || "").trim();
    var placeholder = lang === "pt-BR"
      ? "-- Selecione um filtro --"
      : (lang === "es" ? "-- Seleccionar filtro --" : "-- Select a filter --");
    var opts = [{ data: "__NONE__", label: placeholder }];
    for (var i = 0; i < STEAM_STORE_FILTERS.length; i++) {
      var f = STEAM_STORE_FILTERS[i];
      if (cat && f.g !== cat) continue;
      var lbl = lang === "pt-BR" ? f.pt : (lang === "es" ? f.es : f.en);
      opts.push({ data: f.id, label: cat ? lbl : ("[" + f.g + "] " + lbl) });
    }
    return opts;
  }

  function upsertStoreFilterEntry(list, filterId, mode) {
    var fid = String(filterId || "").trim();
    if (!fid || fid === "__NONE__") return Array.isArray(list) ? list.slice() : [];
    var m = mode === "exclude" ? "exclude" : "include";
    var out = Array.isArray(list) ? list.slice() : [];
    for (var i = 0; i < out.length; i++) {
      if (out[i] && out[i].id === fid) {
        out[i] = { id: fid, mode: m };
        return out;
      }
    }
    out.push({ id: fid, mode: m });
    return out;
  }

  function toggleStoreFilterEntryMode(list, filterId) {
    var out = Array.isArray(list) ? list.slice() : [];
    for (var i = 0; i < out.length; i++) {
      if (out[i] && out[i].id === filterId) {
        out[i] = { id: out[i].id, mode: out[i].mode === "exclude" ? "include" : "exclude" };
        break;
      }
    }
    return out;
  }

  function removeStoreFilterEntry(list, filterId) {
    var out = [];
    if (!Array.isArray(list)) return out;
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].id !== filterId) out.push(list[i]);
    }
    return out;
  }

  function appMatchesSingleStoreFilter(ov, filterId) {
    if (!ov || !filterId) return false;
    var parts = String(filterId).split(":");
    if (parts.length !== 2) return false;
    var kind = parts[0];
    var num = parseInt(parts[1], 10);
    if (isNaN(num)) return false;

    if (kind === "deck") {
      var cat = ov.steam_deck_compat_category !== undefined ? Number(ov.steam_deck_compat_category) : 0;
      return cat === num;
    }
    if (kind === "cat") {
      try {
        if (typeof ov.BHasStoreCategory === "function" && ov.BHasStoreCategory(num)) return true;
      } catch (_) {}
      if (Array.isArray(ov.store_category) && ov.store_category.indexOf(num) !== -1) return true;
      if (ov.m_setStoreCategories && typeof ov.m_setStoreCategories.has === "function" && ov.m_setStoreCategories.has(num)) return true;
      if (num === 28) {
        if (ov.controller_support === "full") return true;
        try {
          if (typeof ov.BHasFullControllerSupport === "function" && ov.BHasFullControllerSupport()) return true;
        } catch (_) {}
      }
      if (num === 18 && ov.controller_support === "partial") return true;
      return false;
    }
    if (kind === "tag") {
      try {
        if (typeof ov.BHasStoreTag === "function" && ov.BHasStoreTag(num)) return true;
      } catch (_) {}
      if (Array.isArray(ov.store_tag) && ov.store_tag.indexOf(num) !== -1) return true;
      if (ov.m_setStoreTags && typeof ov.m_setStoreTags.has === "function" && ov.m_setStoreTags.has(num)) return true;
      return false;
    }
    return false;
  }

  function appMatchesStoreFilters(ov, storeFilters) {
    if (!Array.isArray(storeFilters) || storeFilters.length === 0) return true;
    if (!ov) return false;
    var hasInclude = false;
    for (var i = 0; i < storeFilters.length; i++) {
      var sf = storeFilters[i];
      if (!sf || !sf.id) continue;
      if (sf.mode === "exclude") {
        if (appMatchesSingleStoreFilter(ov, sf.id)) return false;
      } else {
        hasInclude = true;
      }
    }
    if (hasInclude) {
      for (var j = 0; j < storeFilters.length; j++) {
        var inc = storeFilters[j];
        if (!inc || !inc.id || inc.mode === "exclude") continue;
        if (!appMatchesSingleStoreFilter(ov, inc.id)) return false;
      }
    }
    return true;
  }

  function getAllOwnedAppIdsFromAppStore() {
    var ids = [];
    var appStore = window.appStore;
    if (!appStore) return ids;
    try {
      if (Array.isArray(appStore.allApps)) {
        for (var i = 0; i < appStore.allApps.length; i++) {
          var app = appStore.allApps[i];
          if (app && app.appid && (!app.app_type || app.app_type === 1)) {
            ids.push(Number(app.appid));
          }
        }
        return ids;
      }
      if (appStore.m_mapApps && typeof appStore.m_mapApps.forEach === "function") {
        appStore.m_mapApps.forEach(function (app) {
          if (app && app.appid && (!app.app_type || app.app_type === 1)) {
            ids.push(Number(app.appid));
          }
        });
      }
    } catch (_) {}
    return ids;
  }

  function appPassesExcludeStoreFilters(ov, storeFilters) {
    if (!Array.isArray(storeFilters) || storeFilters.length === 0) return true;
    if (!ov) return false;
    for (var i = 0; i < storeFilters.length; i++) {
      var sf = storeFilters[i];
      if (sf && sf.id && sf.mode === "exclude" && appMatchesSingleStoreFilter(ov, sf.id)) {
        return false;
      }
    }
    return true;
  }

  function resolveFilteredOwnedApps(curatorAppIds, storeFilters, storeFilterScope) {
    var appStore = window.appStore;
    var hasCuratorIds = Array.isArray(curatorAppIds) && curatorAppIds.length > 0;
    var hasFilters = Array.isArray(storeFilters) && storeFilters.length > 0;
    var plusLib = storeFilterScope === "plus_library";

    var ownedIds = [];
    var ownedOverviews = [];
    var seen = {};
    var curatorIdSet = {};
    var libraryExtraIdSet = {};

    function pushApp(id, ov, source) {
      var numId = Number(id);
      if (!numId || seen[numId]) return;
      seen[numId] = true;
      ownedIds.push(numId);
      if (ov) ownedOverviews.push(ov);
      if (source === "curator") curatorIdSet[numId] = true;
      else if (source === "library") libraryExtraIdSet[numId] = true;
    }

    if (hasCuratorIds) {
      for (var i = 0; i < curatorAppIds.length; i++) {
        var cid = curatorAppIds[i];
        if (appStore && typeof appStore.GetAppOverviewByAppID === "function") {
          var ov = appStore.GetAppOverviewByAppID(cid);
          if (!ov) continue;
          if (!hasFilters) {
            pushApp(cid, ov, "curator");
          } else if (plusLib) {
            if (appPassesExcludeStoreFilters(ov, storeFilters)) {
              pushApp(cid, ov, "curator");
            }
          } else {
            if (appMatchesStoreFilters(ov, storeFilters)) {
              pushApp(cid, ov, "curator");
            }
          }
        } else if (!hasFilters) {
          pushApp(cid, null, "curator");
        }
      }
    }

    if (hasFilters && (!hasCuratorIds || plusLib)) {
      var libIds = getAllOwnedAppIdsFromAppStore();
      for (var j = 0; j < libIds.length; j++) {
        var lid = libIds[j];
        if (seen[lid]) continue;
        if (appStore && typeof appStore.GetAppOverviewByAppID === "function") {
          var lov = appStore.GetAppOverviewByAppID(lid);
          if (lov && appMatchesStoreFilters(lov, storeFilters)) {
            pushApp(lid, lov, "library");
          }
        }
      }
    }

    return {
      ownedIds: ownedIds,
      ownedOverviews: ownedOverviews,
      curatorIdSet: curatorIdSet,
      libraryExtraIdSet: libraryExtraIdSet
    };
  }


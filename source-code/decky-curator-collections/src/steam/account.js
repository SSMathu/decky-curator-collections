  function getActiveSteamRegion() {
    try {
      if (window.App && window.App.m_CurrentUser) {
        var cc = window.App.m_CurrentUser.strCountryCode || window.App.m_CurrentUser.country_code || "";
        if (typeof cc === "string" && /^[A-Za-z]{2}$/.test(cc.trim())) {
          return cc.trim().toUpperCase();
        }
      }
    } catch (_) {}
    try {
      if (window.App && typeof window.App.m_strCountryCode === "string" && /^[A-Za-z]{2}$/.test(window.App.m_strCountryCode.trim())) {
        return window.App.m_strCountryCode.trim().toUpperCase();
      }
    } catch (_) {}
    try {
      var navLang = (typeof navigator !== "undefined" && navigator.language) ? String(navigator.language) : "";
      var m = navLang.match(/[-_]([A-Za-z]{2})$/);
      if (m && m[1]) return m[1].toUpperCase();
    } catch (_) {}
    return "US";
  }

  function steamId64ToAccountId(raw) {
    try {
      var s = String(raw || "").trim();
      if (!s || !/^\d+$/.test(s)) return "";
      if (s.length >= 16 && typeof BigInt === "function") {
        var diff = BigInt(s) - BigInt("76561197960265728");
        return diff > BigInt(0) ? diff.toString() : "";
      }
      return s;
    } catch (_) {
      return "";
    }
  }

  function getActiveSteamAccountId() {
    try {
      if (window.App && window.App.m_CurrentUser) {
        if (window.App.m_CurrentUser.accountid) {
          return String(window.App.m_CurrentUser.accountid);
        }
        if (window.App.m_CurrentUser.strSteamID) {
          var aid = steamId64ToAccountId(window.App.m_CurrentUser.strSteamID);
          if (aid) return aid;
        }
      }
    } catch (_) {}
    try {
      if (window.g_steamID) {
        var aid2 = steamId64ToAccountId(window.g_steamID);
        if (aid2) return aid2;
      }
    } catch (_) {}
    return "";
  }


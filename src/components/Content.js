  function Content(props) {
    var serverApi = props.serverApi;
    var _aid = useState(uiDraftState.accountId), accountId = _aid[0], setAccountIdRaw = _aid[1];
    var _reg = useState(uiDraftState.regions), regions = _reg[0], setRegionsRaw = _reg[1];
    var _shr = useState(uiDraftState.showRegions), showRegions = _shr[0], setShowRegionsRaw = _shr[1];
    var _tab = useState(uiDraftState.activeTab), activeTab = _tab[0], setActiveTabRaw = _tab[1];
    var _ccid = useState(uiDraftState.colSelectedClanId), colSelectedClanId = _ccid[0], setColSelectedClanIdRaw = _ccid[1];
    var _ccin = useState(uiDraftState.colCuratorInput), colCuratorInput = _ccin[0], setColCuratorInputRaw = _ccin[1];
    var _ccsq = useState(uiDraftState.colSearchQuery), colSearchQuery = _ccsq[0], setColSearchQueryRaw = _ccsq[1];
    var _srnc = useState(uiDraftState.showRenameCol), showRenameCol = _srnc[0], setShowRenameColRaw = _srnc[1];
    var _rnci = useState(uiDraftState.renameColInput), renameColInput = _rnci[0], setRenameColInputRaw = _rnci[1];
    var _dct = useState(uiDraftState.deleteColTarget), deleteColTarget = _dct[0], setDeleteColTargetRaw = _dct[1];
    var _dcd = useState(uiDraftState.deleteCountdown), deleteCountdown = _dcd[0], setDeleteCountdownRaw = _dcd[1];
    var _csfm = useState(uiDraftState.createStoreFilterMode), createStoreFilterMode = _csfm[0], setCreateStoreFilterModeRaw = _csfm[1];
    var _csfl = useState(uiDraftState.createStoreFilters), createStoreFilters = _csfl[0], setCreateStoreFiltersRaw = _csfl[1];
    var _lsfm = useState(uiDraftState.colStoreFilterMode), colStoreFilterMode = _lsfm[0], setColStoreFilterModeRaw = _lsfm[1];
    var _lsfl = useState(uiDraftState.colStoreFilters), colStoreFilters = _lsfl[0], setColStoreFiltersRaw = _lsfl[1];
    var _csfs = useState(uiDraftState.createStoreFilterScope), createStoreFilterScope = _csfs[0], setCreateStoreFilterScopeRaw = _csfs[1];
    var _lsfs = useState(uiDraftState.colStoreFilterScope), colStoreFilterScope = _lsfs[0], setColStoreFilterScopeRaw = _lsfs[1];
    var _csfc = useState(uiDraftState.createStoreFilterCat), createStoreFilterCat = _csfc[0], setCreateStoreFilterCatRaw = _csfc[1];
    var _lsfc = useState(uiDraftState.colStoreFilterCat), colStoreFilterCat = _lsfc[0], setColStoreFilterCatRaw = _lsfc[1];
    var _smi = useState(uiDraftState.showManualInput), showManualInput = _smi[0], setShowManualInputRaw = _smi[1];
    var _acc = useState(uiDraftState.accumulateMode), accumulateMode = _acc[0], setAccumulateModeRaw = _acc[1];
    var _prv = useState(uiDraftState.strictPreview), strictPreview = _prv[0], setStrictPreviewRaw = _prv[1];
    var _prs = useState(uiDraftState.presets), presets = _prs[0], setPresetsRaw = _prs[1];
    var _prn = useState(uiDraftState.presetName), presetName = _prn[0], setPresetNameRaw = _prn[1];
    var _shp = useState(uiDraftState.showPresets), showPresets = _shp[0], setShowPresetsRaw = _shp[1];
    var _scm = useState(uiDraftState.showColManageLinks), showColManageLinks = _scm[0], setShowColManageLinksRaw = _scm[1];
    var _sma = useState(uiDraftState.showMissingAlerts), showMissingAlerts = _sma[0], setShowMissingAlertsRaw = _sma[1];
    var _cuk = useState(uiDraftState.confirmUnlinkKey), confirmUnlinkKey = _cuk[0], setConfirmUnlinkKeyRaw = _cuk[1];
    var _egk = useState(uiDraftState.expandedGroupKey), expandedGroupKey = _egk[0], setExpandedGroupKeyRaw = _egk[1];
    var _lss = useState(uiDraftState.lastSyncSnapshot), lastSyncSnapshot = _lss[0], setLastSyncSnapshotRaw = _lss[1];
    var _lang = useState(uiDraftState.language), language = _lang[0], setLanguageRaw = _lang[1];
    var _c = useState(uiDraftState.curators), curators = _c[0], setCuratorsRaw = _c[1];
    var _s = useState(uiDraftState.selectedClanId), selectedClanId = _s[0], setSelectedClanIdRaw = _s[1];
    var _sq = useState(""), searchQuery = _sq[0], setSearchQuery = _sq[1];
    var _m = useState(uiDraftState.manualInput), manualInput = _m[0], setManualInputRaw = _m[1];
    var _n = useState(uiDraftState.collectionName), collectionName = _n[0], setCollectionNameRaw = _n[1];
    var _f = useState(uiDraftState.reviewFilter), reviewFilter = _f[0], setReviewFilterRaw = _f[1];
    var _st = useState(uiDraftState.status), status = _st[0], setStatusRaw = _st[1];
    var _l = useState(false), loading = _l[0], setLoading = _l[1];

    var selectedClanIdRef = useRef(uiDraftState.selectedClanId);
    var advCuratorIdRef = useRef("");
    var manualInputRef = useRef(uiDraftState.manualInput);
    var curatorsRef = useRef(curators);
    curatorsRef.current = curators;

    var _as = useState(true), autoSync = _as[0], setAutoSync = _as[1];
    var _lk = useState([]), linkedCollections = _lk[0], setLinkedCollections = _lk[1];

    var _adv = useState(uiDraftState.showAdvanced), showAdvanced = _adv[0], setShowAdvancedRaw = _adv[1];
    var _lm = useState(uiDraftState.showLinkedMenu), showLinkedMenu = _lm[0], setShowLinkedMenuRaw = _lm[1];

    function setLanguage(v) {
      updateUiDraft({ language: v });
    }
    function setCurators(v) {
      updateUiDraft({ curators: Array.isArray(v) ? v : [] });
    }
    function setCollectionName(v) {
      var next = typeof v === "function" ? v(uiDraftState.collectionName) : String(v || "");
      updateUiDraft({ collectionName: next });
    }
    function setReviewFilter(v) {
      updateUiDraft({ reviewFilter: String(v || "all") });
    }
    function setStatus(v) {
      updateUiDraft({ status: String(v || "") });
    }
    function setShowAdvanced(v) {
      updateUiDraft({ showAdvanced: Boolean(v) });
    }
    function setShowLinkedMenu(v) {
      updateUiDraft({ showLinkedMenu: Boolean(v) });
    }
    function setManualInputSync(valOrFn) {
      var nextVal = typeof valOrFn === "function"
        ? String(valOrFn(uiDraftState.manualInput || manualInputRef.current || "") || "")
        : String(valOrFn || "");
      manualInputRef.current = nextVal;
      updateUiDraft({ manualInput: nextVal });
    }

    useEffect(function () {
      ensureFocusStylesInjected();
      function onDraftChange(st, patch) {
        var all = !patch;
        if (all || "selectedClanId" in patch) {
          selectedClanIdRef.current = st.selectedClanId;
          setSelectedClanIdRaw(st.selectedClanId);
        }
        if (all || "manualInput" in patch) {
          manualInputRef.current = st.manualInput;
          setManualInputRaw(st.manualInput);
        }
        if (all || "curators" in patch) {
          curatorsRef.current = st.curators;
          setCuratorsRaw(st.curators);
        }
        if (all || "language" in patch) setLanguageRaw(st.language);
        if (all || "collectionName" in patch) setCollectionNameRaw(st.collectionName);
        if (all || "reviewFilter" in patch) setReviewFilterRaw(st.reviewFilter);
        if (all || "status" in patch) setStatusRaw(st.status);
        if (all || "showAdvanced" in patch) setShowAdvancedRaw(st.showAdvanced);
        if (all || "showLinkedMenu" in patch) setShowLinkedMenuRaw(st.showLinkedMenu);
        if (all || "accountId" in patch) setAccountIdRaw(st.accountId || "");
        if (all || "regions" in patch) setRegionsRaw(Array.isArray(st.regions) && st.regions.length > 0 ? st.regions : ["US"]);
        if (all || "showRegions" in patch) setShowRegionsRaw(Boolean(st.showRegions));
        if (all || "activeTab" in patch) setActiveTabRaw(st.activeTab || "create");
        if (all || "accumulateMode" in patch) setAccumulateModeRaw(st.accumulateMode || "union");
        if (all || "strictPreview" in patch) setStrictPreviewRaw(st.strictPreview || null);
        if (all || "presets" in patch) setPresetsRaw(st.presets || []);
        if (all || "presetName" in patch) setPresetNameRaw(st.presetName || "");
        if (all || "showPresets" in patch) setShowPresetsRaw(Boolean(st.showPresets));
        if (all || "showColManageLinks" in patch) setShowColManageLinksRaw(Boolean(st.showColManageLinks));
        if (all || "showMissingAlerts" in patch) setShowMissingAlertsRaw(Boolean(st.showMissingAlerts));
        if (all || "confirmUnlinkKey" in patch) setConfirmUnlinkKeyRaw(st.confirmUnlinkKey || "");
        if (all || "expandedGroupKey" in patch) setExpandedGroupKeyRaw(st.expandedGroupKey || "");
        if (all || "lastSyncSnapshot" in patch) setLastSyncSnapshotRaw(st.lastSyncSnapshot || null);
        if (all || "existingCollections" in patch) setExistingCollectionsRaw(st.existingCollections || []);
        if (all || "selectedExistingCol" in patch) {
          selectedExistingColRef.current = st.selectedExistingCol || "";
          setSelectedExistingColRaw(st.selectedExistingCol || "");
        }
        if (all || "colSelectedClanId" in patch) setColSelectedClanIdRaw(st.colSelectedClanId || "");
        if (all || "colCuratorInput" in patch) setColCuratorInputRaw(st.colCuratorInput || "");
        if (all || "colSearchQuery" in patch) setColSearchQueryRaw(st.colSearchQuery || "");
        if (all || "showRenameCol" in patch) setShowRenameColRaw(Boolean(st.showRenameCol));
        if (all || "renameColInput" in patch) setRenameColInputRaw(st.renameColInput || "");
        if (all || "deleteColTarget" in patch) setDeleteColTargetRaw(st.deleteColTarget || "");
        if (all || "deleteCountdown" in patch) setDeleteCountdownRaw(Number(st.deleteCountdown || 0));
        if (all || "createStoreFilterMode" in patch) setCreateStoreFilterModeRaw(st.createStoreFilterMode === "exclude" ? "exclude" : "include");
        if (all || "createStoreFilters" in patch) setCreateStoreFiltersRaw(Array.isArray(st.createStoreFilters) ? st.createStoreFilters : []);
        if (all || "colStoreFilterMode" in patch) setColStoreFilterModeRaw(st.colStoreFilterMode === "exclude" ? "exclude" : "include");
        if (all || "colStoreFilters" in patch) setColStoreFiltersRaw(Array.isArray(st.colStoreFilters) ? st.colStoreFilters : []);
        if (all || "createStoreFilterScope" in patch) setCreateStoreFilterScopeRaw(st.createStoreFilterScope === "plus_library" ? "plus_library" : "curator_only");
        if (all || "colStoreFilterScope" in patch) setColStoreFilterScopeRaw(st.colStoreFilterScope === "plus_library" ? "plus_library" : "curator_only");
        if (all || "createStoreFilterCat" in patch) setCreateStoreFilterCatRaw(String(st.createStoreFilterCat || ""));
        if (all || "colStoreFilterCat" in patch) setColStoreFilterCatRaw(String(st.colStoreFilterCat || ""));
        if (all || "showManualInput" in patch) setShowManualInputRaw(Boolean(st.showManualInput));
      }
      uiListeners.push(onDraftChange);
      return function () {
        var idx = uiListeners.indexOf(onDraftChange);
        if (idx !== -1) uiListeners.splice(idx, 1);
      };
    }, []);
    var _ec = useState(uiDraftState.existingCollections), existingCollections = _ec[0], setExistingCollectionsRaw = _ec[1];
    var _selCol = useState(uiDraftState.selectedExistingCol), selectedExistingCol = _selCol[0], setSelectedExistingColRaw = _selCol[1];
    var selectedExistingColRef = useRef(uiDraftState.selectedExistingCol);
    selectedExistingColRef.current = selectedExistingCol;

    function setExistingCollections(cols) {
      var arr = Array.isArray(cols) ? cols : [];
      var curSel = uiDraftState.selectedExistingCol || selectedExistingColRef.current || "";
      var nextSel = curSel && arr.indexOf(curSel) !== -1 ? curSel : "";
      selectedExistingColRef.current = nextSel;
      updateUiDraft({ existingCollections: arr, selectedExistingCol: nextSel });
    }
    function setSelectedExistingCol(col) {
      var val = String(col || "");
      selectedExistingColRef.current = val;
      updateUiDraft({ selectedExistingCol: val });
    }
    var _advSq = useState(""), advSearchQuery = _advSq[0], setAdvSearchQuery = _advSq[1];
    var _advCur = useState(""), advCuratorId = _advCur[0], setAdvCuratorId = _advCur[1];
    var _advFlt = useState("all"), advFilter = _advFlt[0], setAdvFilter = _advFlt[1];

    var t = getStrings(language);
    var filterOptions = useMemo(function () {
      return getFilterOptions(t);
    }, [language]);
    var ddAccountColOptions = useMemo(function () {
      var out = [{
        data: "__NONE__",
        label: language === "en" ? "Select a collection..." : "Selecione uma coleção..."
      }];
      var seen = {};
      for (var i = 0; i < existingCollections.length; i++) {
        var name = String(existingCollections[i] || "").trim();
        if (!name || seen[name]) continue;
        seen[name] = true;
        out.push({ data: name, label: name });
      }
      return out;
    }, [existingCollections, language]);

    var ddCuratorOptions = useMemo(function () {
      var out = [{
        data: "__NONE__",
        label: language === "en" ? "Select a curator..." : "Selecione um curador..."
      }];
      var seen = {};
      for (var i = 0; i < curators.length; i++) {
        var c = curators[i];
        if (!c) continue;
        var d = String(c.clanId || "");
        if (!d || seen[d]) continue;
        seen[d] = true;
        out.push({ data: d, label: String(c.name || ("Curator " + d)).trim() });
      }
      return out;
    }, [curators, language]);

    var curatorOptions = useMemo(function () {
      var out = [];
      var seen = {};
      for (var i = 0; i < curators.length; i++) {
        var c = curators[i];
        if (!c) continue;
        var d = String(c.clanId || "");
        if (!d || seen[d]) continue;
        seen[d] = true;
        out.push({ data: d, label: String(c.name || ("Curator " + d)).trim() });
      }
      return out;
    }, [curators]);

    function setSelectedClanIdSync(id) {
      var val = String(id || "");
      selectedClanIdRef.current = val;
      updateUiDraft({ selectedClanId: val });
    }

    function setAdvCuratorIdSync(id) {
      var val = String(id || "");
      advCuratorIdRef.current = val;
      setAdvCuratorId(val);
    }

    function refreshExistingCollections() {
      var cols = getExistingUserCollections();
      setExistingCollections(cols);
    }

    useEffect(function () {
      refreshExistingCollections();
      (async function () {
        try {
          var currentAid = getActiveSteamAccountId();
          var detectedRegion = getActiveSteamRegion();
          var rpc = await serverApi.callPluginMethod("get_initial_state", {
            account_id: currentAid,
            initial_region: detectedRegion
          });
          if (rpc && rpc.success && rpc.result && rpc.result.ok) {
            var data = rpc.result;
            var resolvedAid = String(data.account_id || currentAid || "");
            var switchedUser = Boolean(uiDraftState.accountId && resolvedAid && uiDraftState.accountId !== resolvedAid);
            setAutoSync(Boolean(data.auto_sync_on_startup));
            setLinkedCollections(data.linked_collections || []);
            var nextLang = (data.language === "pt-BR" || data.language === "es") ? data.language : "en";
            var nextRegions = Array.isArray(data.regions) && data.regions.length > 0 ? data.regions : [detectedRegion || "US"];
            var patch = {
              accountId: resolvedAid,
              language: nextLang,
              regions: nextRegions,
              presets: Array.isArray(data.presets) ? data.presets : [],
              curators: Array.isArray(data.curators) ? data.curators : []
            };
            if (switchedUser) {
              patch.selectedClanId = "";
              patch.manualInput = "";
              patch.collectionName = "";
              patch.strictPreview = null;
              patch.lastSyncSnapshot = null;
              patch.selectedExistingCol = "";
              patch.colSelectedClanId = "";
              patch.colCuratorInput = "";
              patch.colSearchQuery = "";
              patch.showRenameCol = false;
              patch.renameColInput = "";
              patch.deleteColTarget = "";
              patch.deleteCountdown = 0;
              patch.createStoreFilterMode = "include";
              patch.createStoreFilters = [];
              patch.createStoreFilterScope = "curator_only";
              patch.colStoreFilterMode = "include";
              patch.colStoreFilters = [];
              patch.colStoreFilterScope = "curator_only";
              patch.createStoreFilterCat = "";
              patch.colStoreFilterCat = "";
              patch.showManualInput = false;
              patch.status = "";
            }
            updateUiDraft(patch);
          }
        } catch (_) {}
      })();
    }, []);

    async function handleLanguageChange(opt) {
      var nextLang = opt && (opt.data === "pt-BR" || opt.data === "es") ? opt.data : "en";
      setLanguage(nextLang);
      try {
        await serverApi.callPluginMethod("set_language", {
          language: nextLang,
          account_id: getActiveSteamAccountId()
        });
      } catch (_) {}
    }

    async function handleToggleRegion(code, enabled) {
      var cur = Array.isArray(uiDraftState.regions) ? uiDraftState.regions.slice() : ["US", "BR", "DE", "JP"];
      var idx = cur.indexOf(code);
      if (enabled) {
        if (idx === -1) cur.push(code);
      } else {
        if (cur.length <= 1 && idx !== -1) {
          setStatus(
            language === "en"
              ? "At least one region must remain enabled."
              : "Pelo menos uma região deve permanecer ativa."
          );
          return;
        }
        if (idx !== -1) cur.splice(idx, 1);
      }
      updateUiDraft({ regions: cur });
      try {
        var rpc = await serverApi.callPluginMethod("set_regions", {
          regions: cur,
          account_id: getActiveSteamAccountId()
        });
        if (rpc && rpc.success && rpc.result && rpc.result.ok && Array.isArray(rpc.result.regions)) {
          updateUiDraft({
            regions: rpc.result.regions,
            status: (language === "en" ? "Active regions: " : "Regiões ativas: ") + rpc.result.regions.join(", ")
          });
        }
      } catch (_) {}
    }

    function handleCuratorDropdownChange(opt) {
      var id = "";
      if (opt && typeof opt === "object") {
        if (opt.data !== undefined && opt.data !== null) id = String(opt.data);
        else if (opt.value !== undefined && opt.value !== null) id = String(opt.value);
        else if (opt.selectedOption !== undefined && opt.selectedOption !== null) id = String(opt.selectedOption);
      } else if (opt !== undefined && opt !== null) {
        id = String(opt);
      }
      if (!id || id === "__NONE__") {
        updateUiDraft({ selectedClanId: "" });
        return;
      }
      var list = uiDraftState.curators || curatorsRef.current || [];
      var curStrings = getStrings(uiDraftState.language);
      var nextName = uiDraftState.collectionName;
      var nextStatus = uiDraftState.status;
      for (var i = 0; i < list.length; i++) {
        if (String(list[i].clanId) === id) {
          nextName = curStrings.curatorPrefix + list[i].name;
          nextStatus = curStrings.selectedCurator(list[i].name, id);
          break;
        }
      }
      var accumulated = appendCuratorId(uiDraftState.manualInput || manualInputRef.current || "", id);
      var finalColName = uiDraftState.collectionName && uiDraftState.collectionName.trim()
        ? uiDraftState.collectionName
        : nextName;
      updateUiDraft({
        selectedClanId: id,
        manualInput: accumulated,
        collectionName: finalColName,
        status: nextStatus + " [" + accumulated + "]"
      });
    }

    function handleExistingColDropdownChange(opt) {
      var chosen = "";
      if (opt && typeof opt === "object") {
        if (opt.data !== undefined && opt.data !== null) chosen = String(opt.data);
        else if (opt.value !== undefined && opt.value !== null) chosen = String(opt.value);
        else if (opt.selectedOption !== undefined && opt.selectedOption !== null) chosen = String(opt.selectedOption);
      } else if (opt !== undefined && opt !== null) {
        chosen = String(opt);
      }
      if (!chosen || chosen === "__NONE__") {
        selectedExistingColRef.current = "";
        updateUiDraft({
          selectedExistingCol: "",
          colStoreFilters: [],
          colStoreFilterScope: "curator_only"
        });
        return;
      }
      selectedExistingColRef.current = chosen;
      var savedFilters = [];
      var savedScope = "curator_only";
      for (var li = 0; li < linkedCollections.length; li++) {
        var lk = linkedCollections[li];
        if (!lk || lk.collectionName !== chosen) continue;
        if (lk.storeFilterScope === "plus_library") savedScope = "plus_library";
        if (Array.isArray(lk.storeFilters)) {
          for (var sfi = 0; sfi < lk.storeFilters.length; sfi++) {
            savedFilters = upsertStoreFilterEntry(savedFilters, lk.storeFilters[sfi].id, lk.storeFilters[sfi].mode);
          }
        }
      }
      var curLang = uiDraftState.language || "pt-BR";
      var selPrefix = curLang === "en"
        ? "Collection selected: "
        : (curLang === "es" ? "Colección seleccionada: " : "Coleção selecionada: ");
      updateUiDraft({
        selectedExistingCol: chosen,
        colStoreFilters: savedFilters,
        colStoreFilterScope: savedScope,
        status: selPrefix + chosen
      });
    }

    async function loadFollowedCurators() {
      setLoading(true);
      setStatus(t.loadingSession);
      try {
        var rpc = await serverApi.callPluginMethod("fetch_followed_curators", {});
        if (!rpc || !rpc.success) {
          throw new Error((rpc && rpc.result) || t.backendError);
        }

        var res = rpc.result;
        if (!res || !res.ok) {
          throw new Error((res && res.error) || t.fetchCuratorsError);
        }

        var parsed = res.curators || [];
        if (parsed.length === 0) {
          var dbg = res.debug ? " [Info: " + res.debug + "]" : "";
          if (res.logged_in === false) {
            setStatus(t.storeLoggedOut + dbg);
          } else {
            setStatus(t.noFollowedCurators + dbg);
          }
        } else {
          setCurators(parsed);
          var keepMain = selectedClanIdRef.current;
          var mainExists = false;
          for (var i = 0; i < parsed.length; i++) {
            if (parsed[i].clanId === keepMain) {
              mainExists = true;
              break;
            }
          }
          if (!mainExists) {
            setSelectedClanIdSync("");
          }
          var keepAdv = advCuratorIdRef.current;
          var advExists = false;
          for (var j = 0; j < parsed.length; j++) {
            if (parsed[j].clanId === keepAdv) {
              advExists = true;
              break;
            }
          }
          if (!advExists) {
            setAdvCuratorIdSync("");
          }
          setStatus(t.curatorsLoaded(parsed.length));
        }
      } catch (err) {
        var detail = err && err.message ? err.message : String(err);
        setStatus(t.loadAutoFailed(detail));
      } finally {
        setLoading(false);
      }
    }

    function selectMainCurator(c) {
      var id = String(c.clanId);
      var accumulated = appendCuratorId(uiDraftState.manualInput || manualInputRef.current || "", id);
      var finalColName = uiDraftState.collectionName && uiDraftState.collectionName.trim()
        ? uiDraftState.collectionName
        : t.curatorPrefix + c.name;
      setSearchQuery("");
      updateUiDraft({
        selectedClanId: id,
        manualInput: accumulated,
        collectionName: finalColName,
        strictPreview: null,
        status: t.selectedCurator(c.name, id) + " [" + accumulated + "]"
      });
    }

    function selectAdvCurator(c) {
      setAdvCuratorIdSync(c.clanId);
      setAdvSearchQuery("");
    }

    async function fetchCuratorsBatches(targets, filterToUse) {
      var batches = [];
      var metaList = [];
      var totalReportedSum = 0;
      for (var ti = 0; ti < targets.length; ti++) {
        var targetInput = targets[ti];
        if (targets.length > 1) {
          setStatus(t.fetchingGames + " (" + (ti + 1) + "/" + targets.length + ": " + targetInput + ")");
        }
        var rpc = await serverApi.callPluginMethod("fetch_curator_appids", {
          curator_input: targetInput,
          review_filter: filterToUse
        });
        if (!rpc || !rpc.success) {
          throw new Error((rpc && rpc.result) || t.backendError);
        }
        var res = rpc.result;
        if (!res || !res.ok) {
          throw new Error((res && res.error) || t.fetchGamesError);
        }
        totalReportedSum += Number(res.total_reported || 0);
        batches.push(res.appids || []);
        metaList.push({
          curatorInput: targetInput,
          clanId: res.clan_id || targetInput,
          curatorName: res.curator_name || "",
          appids: res.appids || []
        });
      }
      return {
        batches: batches,
        metaList: metaList,
        totalReportedSum: totalReportedSum
      };
    }

    async function handlePreviewIncremental() {
      var targets = parseCuratorInputs(uiDraftState.manualInput || manualInputRef.current || manualInput);
      if (targets.length === 0) {
        var fallback = uiDraftState.selectedClanId || selectedClanIdRef.current || selectedClanId;
        if (fallback) targets = [String(fallback)];
      }
      var activeStoreFilters = Array.isArray(uiDraftState.createStoreFilters) ? uiDraftState.createStoreFilters : [];
      if (targets.length === 0 && activeStoreFilters.length === 0) {
        setStatus(t.selectOrPasteFirst);
        return;
      }
      var finalName = (uiDraftState.collectionName || collectionName || "").trim() || (targets.length > 0 ? targets[0] : getStoreFilterLabel(activeStoreFilters[0].id, language));
      var mode = uiDraftState.accumulateMode || "union";
      setLoading(true);
      setStatus(language === "en" ? "Calculating incremental preview..." : "Calculando prévia incremental...");
      try {
        var mergedAppIds = [];
        var metaList = [];
        var activeScope = uiDraftState.createStoreFilterScope === "plus_library" ? "plus_library" : "curator_only";
        if (targets.length > 0) {
          var fetched = await fetchCuratorsBatches(targets, uiDraftState.reviewFilter || reviewFilter);
          mergedAppIds = mergeCuratorAppIdBatches(fetched.batches, mode);
          metaList = fetched.metaList;
        }
        if (mergedAppIds.length === 0 && activeStoreFilters.length === 0) {
          updateUiDraft({ strictPreview: null });
          setStatus(
            mode === "intersection"
              ? (language === "en" ? "No games found in common across all selected curators." : "Nenhum jogo em comum entre todos os curadores selecionados.")
              : t.noGamesForFilter
          );
          return;
        }
        var prv = previewIncrementalCollection(finalName, mergedAppIds, t, activeStoreFilters, activeScope);
        prv.targets = targets;
        prv.metaList = metaList;
        prv.mode = mode;
        prv.reviewFilter = uiDraftState.reviewFilter || reviewFilter;
        prv.storeFilters = activeStoreFilters;
        prv.storeFilterScope = activeScope;
        updateUiDraft({
          strictPreview: prv,
          status: language === "en"
            ? "Preview for " + finalName + ": +" + prv.newCount + " new, 0 removed, " + prv.alreadyCount + " already present."
            : "Prévia para " + finalName + ": +" + prv.newCount + " novos, 0 removidos, " + prv.alreadyCount + " já presentes."
        });
      } catch (err) {
        setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
      } finally {
        setLoading(false);
      }
    }

    async function handleConfirmStrictPreview() {
      var prv = uiDraftState.strictPreview;
      if (!prv || !prv.collectionName) return;
      setLoading(true);
      try {
        var metaList = prv.metaList || [];
        var cfmAid = getActiveSteamAccountId();
        var cfmTouchEntries = [];
        for (var i = 0; i < metaList.length; i++) {
          var m = metaList[i];
          try {
            var linkRpc = await serverApi.callPluginMethod("link_collection", {
              collection_name: prv.collectionName,
              curator_input: m.curatorInput,
              curator_name: m.curatorName || "",
              review_filter: prv.reviewFilter || "all",
              auto_sync: true,
              store_filters: prv.storeFilters || [],
              store_filter_scope: prv.storeFilterScope || "curator_only",
              account_id: cfmAid
            });
            if (linkRpc && linkRpc.success && linkRpc.result && linkRpc.result.ok) {
              setLinkedCollections(linkRpc.result.linked_collections || []);
            }
            cfmTouchEntries.push({
              clan_id: m.clanId || "",
              current_appids: m.appids || []
            });
          } catch (_) {}
        }
        if (cfmTouchEntries.length > 0) {
          try {
            var touchRpc = await serverApi.callPluginMethod("touch_linked_sync_batch", {
              collection_name: prv.collectionName,
              entries: cfmTouchEntries,
              account_id: cfmAid
            });
            if (touchRpc && touchRpc.success && touchRpc.result && touchRpc.result.ok && touchRpc.result.linked_collections) {
              setLinkedCollections(touchRpc.result.linked_collections);
            }
          } catch (_) {}
        }
        var outcome = await createOrUpdateCollection(prv.collectionName, prv.allOwnedAppIds || [], t, [], "curator_only");
        refreshExistingCollections();
        if (outcome.addedAppIds && outcome.addedAppIds.length > 0) {
          updateUiDraft({
            lastSyncSnapshot: {
              collectionName: prv.collectionName,
              addedAppIds: outcome.addedAppIds,
              timestamp: Math.floor(Date.now() / 1000)
            }
          });
        }
        var doneMsg = language === "en"
          ? "Confirmed: " + prv.collectionName + " (+" + outcome.addedCount + " new, 0 removed)."
          : "Confirmado: " + prv.collectionName + " (+" + outcome.addedCount + " novos, 0 removidos).";
        updateUiDraft({ strictPreview: null, status: doneMsg });
        showToast(serverApi, doneMsg);
      } catch (err) {
        setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
      } finally {
        setLoading(false);
      }
    }

    async function handleImport() {
      var targets = parseCuratorInputs(uiDraftState.manualInput || manualInputRef.current || manualInput);
      if (targets.length === 0) {
        var fallback = uiDraftState.selectedClanId || selectedClanIdRef.current || selectedClanId;
        if (fallback) targets = [String(fallback)];
      }
      var activeStoreFilters = Array.isArray(uiDraftState.createStoreFilters) ? uiDraftState.createStoreFilters : [];
      if (targets.length === 0 && activeStoreFilters.length === 0) {
        setStatus(t.selectOrPasteFirst);
        return;
      }

      var finalName = (uiDraftState.collectionName || collectionName || "").trim() || (targets.length > 0 ? t.curatorPrefix + targets[0] : getStoreFilterLabel(activeStoreFilters[0].id, language));
      var mode = uiDraftState.accumulateMode || "union";
      var activeFilter = uiDraftState.reviewFilter || reviewFilter || "all";
      setLoading(true);
      updateUiDraft({ strictPreview: null });
      setStatus(t.fetchingGames);

      var activeScope = uiDraftState.createStoreFilterScope === "plus_library" ? "plus_library" : "curator_only";
      var impAid = getActiveSteamAccountId();
      try {
        var fetched = targets.length > 0
          ? await fetchCuratorsBatches(targets, activeFilter)
          : { batches: [], metaList: [], totalReported: 0 };
        var mergedAppIds = targets.length > 0
          ? mergeCuratorAppIdBatches(fetched.batches, mode)
          : [];

        var impTouchEntries = [];
        for (var mi = 0; mi < fetched.metaList.length; mi++) {
          var meta = fetched.metaList[mi];
          try {
            var linkRpc = await serverApi.callPluginMethod("link_collection", {
              collection_name: finalName,
              curator_input: meta.curatorInput,
              curator_name: meta.curatorName || "",
              review_filter: activeFilter,
              auto_sync: true,
              store_filters: activeStoreFilters,
              store_filter_scope: activeScope,
              account_id: impAid
            });
            if (linkRpc && linkRpc.success && linkRpc.result && linkRpc.result.ok) {
              setLinkedCollections(linkRpc.result.linked_collections || []);
            }
            impTouchEntries.push({
              clan_id: meta.clanId || "",
              current_appids: meta.appids || []
            });
          } catch (_) {}
        }
        if (impTouchEntries.length > 0) {
          try {
            var touchRpc = await serverApi.callPluginMethod("touch_linked_sync_batch", {
              collection_name: finalName,
              entries: impTouchEntries,
              account_id: impAid
            });
            if (touchRpc && touchRpc.success && touchRpc.result && touchRpc.result.ok && touchRpc.result.linked_collections) {
              setLinkedCollections(touchRpc.result.linked_collections);
            }
          } catch (_) {}
        }

        if (mergedAppIds.length === 0) {
          setStatus(
            mode === "intersection"
              ? (language === "en" ? "No games found in common across all selected curators." : "Nenhum jogo em comum entre todos os curadores selecionados.")
              : t.noGamesForFilter
          );
          return;
        }

        setStatus(t.updatingCollection(mergedAppIds.length));

        var lastOutcome = await createOrUpdateCollection(finalName, mergedAppIds, t, activeStoreFilters, activeScope);
        if (lastOutcome.addedAppIds && lastOutcome.addedAppIds.length > 0) {
          updateUiDraft({
            lastSyncSnapshot: {
              collectionName: finalName,
              addedAppIds: lastOutcome.addedAppIds,
              timestamp: Math.floor(Date.now() / 1000)
            }
          });
        }

        var actionText =
          lastOutcome.actionKey === "created"
            ? t.actionCreated
            : lastOutcome.actionKey === "updated"
            ? t.actionUpdated
            : lastOutcome.actionKey === "uptodate"
            ? t.actionUpToDate
            : t.actionNoneOwned;

        var extraAdded =
          lastOutcome.actionKey === "updated" ? t.extraAdded(lastOutcome.addedCount) : "";

        var msg = t.importDone(
          finalName,
          actionText,
          extraAdded,
          lastOutcome.ownedCount,
          mergedAppIds.length
        );
        setStatus(msg);
        showToast(serverApi, msg);

        refreshExistingCollections();
        try {
          var savedRpc = await serverApi.callPluginMethod("get_saved_curators", {});
          if (savedRpc && savedRpc.success && savedRpc.result && savedRpc.result.ok) {
            if (savedRpc.result.curators && savedRpc.result.curators.length > 0) {
              setCurators(savedRpc.result.curators);
            }
          }
        } catch (_) {}
      } catch (err) {
        setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
      } finally {
        setLoading(false);
      }
    }

    async function handleUndoLastSync() {
      var snap = uiDraftState.lastSyncSnapshot;
      if (!snap || !snap.collectionName || !Array.isArray(snap.addedAppIds) || snap.addedAppIds.length === 0) {
        return;
      }
      setLoading(true);
      try {
        var count = await removeAppsFromCollection(snap.collectionName, snap.addedAppIds, t);
        refreshExistingCollections();
        var msg = language === "en"
          ? "Undid last sync on " + snap.collectionName + " (reverted " + count + " recently added games; pre-existing kept)."
          : "Última sincronização desfeita em " + snap.collectionName + " (" + count + " jogo(s) recém-adicionado(s) revertido(s); pré-existentes mantidos).";
        updateUiDraft({ lastSyncSnapshot: null, status: msg });
        showToast(serverApi, msg);
      } catch (err) {
        setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
      } finally {
        setLoading(false);
      }
    }

    async function handleSavePreset() {
      var ids = parseCuratorInputs(uiDraftState.manualInput || manualInputRef.current || manualInput);
      var pName = (uiDraftState.presetName || "").trim();
      if (!pName) {
        setStatus(language === "en" ? "Enter a name for the preset." : "Digite um nome para salvar o rascunho.");
        return;
      }
      if (ids.length === 0) {
        setStatus(language === "en" ? "Select at least one curator first." : "Selecione ao menos um curador antes de salvar.");
        return;
      }
      try {
        var rpc = await serverApi.callPluginMethod("save_preset", { name: pName, ids: ids });
        if (rpc && rpc.success && rpc.result && rpc.result.ok) {
          updateUiDraft({
            presets: rpc.result.presets || [],
            presetName: "",
            status: (language === "en" ? "Preset saved: " : "Rascunho salvo: ") + pName + " (" + ids.length + ")"
          });
        }
      } catch (err) {
        setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
      }
    }

    async function handleDeletePreset(name) {
      try {
        var rpc = await serverApi.callPluginMethod("delete_preset", { name: name });
        if (rpc && rpc.success && rpc.result && rpc.result.ok) {
          updateUiDraft({
            presets: rpc.result.presets || [],
            status: (language === "en" ? "Preset deleted: " : "Rascunho removido: ") + name
          });
        }
      } catch (_) {}
    }

    function handleLoadPreset(preset) {
      if (!preset || !Array.isArray(preset.ids) || preset.ids.length === 0) return;
      var joined = preset.ids.join(", ");
      updateUiDraft({
        manualInput: joined,
        selectedClanId: String(preset.ids[0]),
        collectionName: preset.name,
        strictPreview: null,
        status: (language === "en" ? "Loaded preset: " : "Rascunho carregado: ") + preset.name + " [" + joined + "]"
      });
    }

    async function handleChangeLinkFilter(link, nextFilter) {
      try {
        var rpc = await serverApi.callPluginMethod("set_link_review_filter", {
          collection_name: link.collectionName,
          clan_id: link.clanId || "",
          review_filter: String(nextFilter || "all")
        });
        if (rpc && rpc.success && rpc.result && rpc.result.ok) {
          setLinkedCollections(rpc.result.linked_collections || []);
          setStatus(
            (language === "en" ? "Updated filter for " : "Filtro atualizado para ") +
            link.curatorName + " (" + getFilterShortLabel(t, nextFilter) + ")"
          );
        }
      } catch (_) {}
    }

    async function handleExportDiagnostics() {
      setLoading(true);
      try {
        var rpc = await serverApi.callPluginMethod("export_diagnostics", {});
        if (rpc && rpc.success && rpc.result && rpc.result.ok) {
          var r = rpc.result;
          var msg = language === "en"
            ? "Diagnostics exported (" + r.linked_count + " links, " + r.total_missing_tracked + " missing tracked): " + r.path
            : "Diagnóstico exportado (" + r.linked_count + " vínculos, " + r.total_missing_tracked + " removidos rastreados): " + r.path;
          setStatus(msg);
          showToast(serverApi, msg);
        } else {
          setStatus(t.errorPrefix + ((rpc && rpc.result && rpc.result.error) || "Erro ao exportar."));
        }
      } catch (err) {
        setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
      } finally {
        setLoading(false);
      }
    }

    useEffect(function () {
      if (!deleteColTarget || deleteCountdown <= 0) return;
      var timer = setTimeout(function () {
        updateUiDraft({ deleteCountdown: Math.max(0, uiDraftState.deleteCountdown - 1) });
      }, 1000);
      return function () {
        clearTimeout(timer);
      };
    }, [deleteColTarget, deleteCountdown]);

    function handleColCuratorDropdownChange(opt) {
      var val = opt && typeof opt === "object" && opt.data !== undefined ? String(opt.data) : String(opt || "");
      if (!val || val === "__NONE__") {
        updateUiDraft({ colSelectedClanId: "" });
        return;
      }
      var accumulated = appendCuratorId(uiDraftState.colCuratorInput || "", val);
      updateUiDraft({
        colSelectedClanId: val,
        colCuratorInput: accumulated,
        colSearchQuery: ""
      });
    }

    function selectColTabCurator(c) {
      var id = String(c.clanId);
      var accumulated = appendCuratorId(uiDraftState.colCuratorInput || "", id);
      updateUiDraft({
        colSelectedClanId: id,
        colCuratorInput: accumulated,
        colSearchQuery: ""
      });
    }

    async function handleRenameCollection(oldName) {
      var newName = (uiDraftState.renameColInput || "").trim();
      if (!oldName || !newName) {
        setStatus(language === "en" ? "Enter a new collection name." : "Digite o novo nome da coleção.");
        return;
      }
      if (newName === oldName) {
        updateUiDraft({ showRenameCol: false, renameColInput: "" });
        return;
      }
      setLoading(true);
      try {
        try {
          await serverApi.callPluginMethod("backup_cloud_storage_json", {
            account_id: getActiveSteamAccountId()
          });
        } catch (_) {}
        await renameUserCollection(oldName, newName, t);
        var rpc = await serverApi.callPluginMethod("rename_linked_collection", {
          old_name: oldName,
          new_name: newName,
          account_id: getActiveSteamAccountId()
        });
        if (rpc && rpc.success && rpc.result && rpc.result.ok) {
          setLinkedCollections(rpc.result.linked_collections || []);
        }
        var updatedCols = getExistingUserCollections();
        var msg = language === "en"
          ? "Collection renamed to: " + newName
          : "Coleção renomeada para: " + newName;
        updateUiDraft({
          existingCollections: updatedCols,
          selectedExistingCol: newName,
          showRenameCol: false,
          renameColInput: "",
          status: msg
        });
        showToast(serverApi, msg);
      } catch (err) {
        setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
      } finally {
        setLoading(false);
      }
    }

    async function handleConfirmDeleteCollection(colName) {
      if (!colName || uiDraftState.deleteCountdown > 0) return;
      setLoading(true);
      try {
        var bkpRpc = await serverApi.callPluginMethod("backup_cloud_storage_json", {
          account_id: getActiveSteamAccountId()
        });
        var bkpOk = Boolean(bkpRpc && bkpRpc.success && bkpRpc.result && bkpRpc.result.ok);

        await deleteUserCollection(colName, t);
        try {
          var unlinkRpc = await serverApi.callPluginMethod("unlink_collection", {
            collection_name: colName,
            clan_id: "",
            account_id: getActiveSteamAccountId()
          });
          if (unlinkRpc && unlinkRpc.success && unlinkRpc.result && unlinkRpc.result.ok) {
            setLinkedCollections(unlinkRpc.result.linked_collections || []);
          }
        } catch (_) {}

        var updatedCols = getExistingUserCollections();
        var msg = language === "en"
          ? (bkpOk ? "Collection deleted and backup created." : "Collection deleted.")
          : (bkpOk ? "Coleção excluída e backup realizado." : "Coleção excluída.");
        updateUiDraft({
          existingCollections: updatedCols,
          selectedExistingCol: "",
          showColManageLinks: false,
          showRenameCol: false,
          renameColInput: "",
          deleteColTarget: "",
          deleteCountdown: 0,
          status: msg
        });
        showToast(serverApi, msg);
      } catch (err) {
        setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
      } finally {
        setLoading(false);
      }
    }

    async function handleBackupCloudStorage() {
      setLoading(true);
      setStatus(language === "en" ? "Creating backup..." : "Criando backup...");
      try {
        var rpc = await serverApi.callPluginMethod("backup_cloud_storage_json", { account_id: getActiveSteamAccountId() });
        if (rpc && rpc.success && rpc.result && rpc.result.ok) {
          var msg = language === "en"
            ? "Backup created successfully."
            : "Backup realizado com sucesso.";
          setStatus(msg);
          showToast(serverApi, msg);
        } else {
          setStatus(language === "en" ? "Error: could not create backup." : "Erro: não foi possível criar o backup.");
        }
      } catch (err) {
        setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
      } finally {
        setLoading(false);
      }
    }

    async function handleToggleAutoSync(val) {
      setAutoSync(val);
      try {
        await serverApi.callPluginMethod("set_auto_sync", { enabled: val });
        setStatus(val ? t.autoSyncEnabledMsg : t.autoSyncDisabledMsg);
      } catch (_) {}
    }

    async function handleToggleLinkAutoSync(link, enabled) {
      try {
        var rpc = await serverApi.callPluginMethod("set_link_auto_sync", {
          collection_name: link.collectionName,
          clan_id: link.clanId || "",
          enabled: enabled
        });
        if (rpc && rpc.success && rpc.result && rpc.result.ok) {
          setLinkedCollections(rpc.result.linked_collections || []);
          setStatus(
            enabled
              ? t.itemAutoSyncToggledOn(link.curatorName, link.collectionName)
              : t.itemAutoSyncToggledOff(link.curatorName, link.collectionName)
          );
        }
      } catch (_) {}
    }

    async function handleSyncSingleLink(link) {
      setLoading(true);
      setStatus(t.syncingItem(1, 1, link.curatorName, link.collectionName));
      try {
        var rpc = await serverApi.callPluginMethod("fetch_curator_appids", {
          curator_input: link.curatorInput,
          review_filter: link.reviewFilter || "all"
        });
        if (!rpc || !rpc.success || !rpc.result || !rpc.result.ok) {
          throw new Error(
            (rpc && rpc.result && rpc.result.error) || t.fetchGamesError
          );
        }
        var outcome = await createOrUpdateCollection(
          link.collectionName,
          rpc.result.appids || [],
          t
        );
        if (outcome.addedAppIds && outcome.addedAppIds.length > 0) {
          updateUiDraft({
            lastSyncSnapshot: {
              collectionName: link.collectionName,
              addedAppIds: outcome.addedAppIds,
              timestamp: Math.floor(Date.now() / 1000)
            }
          });
        }
        var tRpc = await serverApi.callPluginMethod("touch_linked_sync", {
          collection_name: link.collectionName,
          clan_id: link.clanId || "",
          current_appids: rpc.result.appids || []
        });
        if (tRpc && tRpc.success && tRpc.result && tRpc.result.ok && tRpc.result.linked_collections) {
          setLinkedCollections(tRpc.result.linked_collections);
        }
        var msg = t.syncOneDone(
          link.curatorName,
          link.collectionName,
          outcome.addedCount,
          outcome.ownedCount
        );
        setStatus(msg);
        showToast(serverApi, msg);
      } catch (err) {
        setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
      } finally {
        setLoading(false);
      }
    }

    async function handleSyncAllNow() {
      var activeCount = linkedCollections.filter(function (l) {
        return l && l.autoSync !== false;
      }).length;
      if (!activeCount) {
        setStatus(t.noLinkedCols);
        return;
      }
      setLoading(true);
      try {
        var summary = await syncLinkedCollectionsBatch(
          serverApi,
          linkedCollections,
          t,
          function (msg) {
            setStatus(msg);
          }
        );
        if (summary.linkedCollections) {
          setLinkedCollections(summary.linkedCollections);
        }
        var doneMsg =
          summary.totalAdded > 0
            ? t.syncAllUpdated(summary.totalAdded, summary.updatedLinks)
            : t.syncAllUpToDate(summary.activeCount);
        setStatus(doneMsg);
        showToast(serverApi, doneMsg);
      } finally {
        setLoading(false);
      }
    }

    async function handleLinkExisting(syncNow) {
      var targetAdvCurator = advCuratorIdRef.current || advCuratorId;
      if (!selectedExistingCol) {
        setStatus(t.selectExistingFirst);
        return;
      }
      if (!targetAdvCurator) {
        setStatus(t.selectCuratorToLink);
        return;
      }

      var curName = "";
      for (var i = 0; i < curators.length; i++) {
        if (curators[i].clanId === targetAdvCurator) {
          curName = curators[i].name;
          break;
        }
      }

      setLoading(true);
      try {
        var linkRpc = await serverApi.callPluginMethod("link_collection", {
          collection_name: selectedExistingCol,
          curator_input: targetAdvCurator,
          curator_name: curName,
          review_filter: advFilter,
          auto_sync: true
        });
        if (!linkRpc || !linkRpc.success || !linkRpc.result || !linkRpc.result.ok) {
          throw new Error(
            (linkRpc && linkRpc.result && linkRpc.result.error) || t.linkFailed
          );
        }
        setLinkedCollections(linkRpc.result.linked_collections || []);

        if (syncNow) {
          setStatus(t.linkingSyncing(selectedExistingCol));
          var rpc = await serverApi.callPluginMethod("fetch_curator_appids", {
            curator_input: targetAdvCurator,
            review_filter: advFilter
          });
          if (rpc && rpc.success && rpc.result && rpc.result.ok && rpc.result.appids) {
            var outcome = await createOrUpdateCollection(
              selectedExistingCol,
              rpc.result.appids,
              t
            );
            var msg = t.linkedAndSynced(
              selectedExistingCol,
              curName || targetAdvCurator,
              outcome.addedCount,
              outcome.ownedCount
            );
            setStatus(msg);
            showToast(serverApi, msg);
          }
        } else {
          var okMsg = t.linkedOnlyMsg(selectedExistingCol, curName || targetAdvCurator);
          setStatus(okMsg);
          showToast(serverApi, okMsg);
        }
      } catch (err) {
        setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
      } finally {
        setLoading(false);
      }
    }

    async function handleUnlink(link) {
      try {
        var rpc = await serverApi.callPluginMethod("unlink_collection", {
          collection_name: link.collectionName,
          clan_id: link.clanId || ""
        });
        if (rpc && rpc.success && rpc.result && rpc.result.ok) {
          setLinkedCollections(rpc.result.linked_collections || []);
          setStatus(t.unlinkedMsg(link.curatorName, link.collectionName));
        }
      } catch (_) {}
    }

    function groupLinksByCollection(links) {
      var groups = [];
      var map = {};
      if (!Array.isArray(links)) return groups;
      for (var i = 0; i < links.length; i++) {
        var lk = links[i];
        if (!lk || !lk.collectionName) continue;
        var col = String(lk.collectionName);
        if (!map[col]) {
          map[col] = {
            collectionName: col,
            links: [],
            autoSync: false,
            reviewFilter: lk.reviewFilter || "all",
            lastSync: 0,
            missingCount: 0,
            storeFilters: [],
            storeFilterScope: "curator_only"
          };
          groups.push(map[col]);
        }
        var grp = map[col];
        grp.links.push(lk);
        if (lk.autoSync !== false) grp.autoSync = true;
        if (lk.lastSync && Number(lk.lastSync) > grp.lastSync) {
          grp.lastSync = Number(lk.lastSync);
        }
        if (Array.isArray(lk.missingAppIds)) {
          grp.missingCount += lk.missingAppIds.length;
        }
        if (lk.storeFilterScope === "plus_library") {
          grp.storeFilterScope = "plus_library";
        }
        if (Array.isArray(lk.storeFilters) && lk.storeFilters.length > 0) {
          for (var sfx = 0; sfx < lk.storeFilters.length; sfx++) {
            grp.storeFilters = upsertStoreFilterEntry(grp.storeFilters, lk.storeFilters[sfx].id, lk.storeFilters[sfx].mode);
          }
        }
      }
      return groups;
    }

    async function handleChangeCollectionFilter(collectionName, nextFilter) {
      try {
        var rpc = await serverApi.callPluginMethod("set_link_review_filter", {
          collection_name: collectionName,
          clan_id: "",
          review_filter: String(nextFilter || "all"),
          account_id: getActiveSteamAccountId()
        });
        if (rpc && rpc.success && rpc.result && rpc.result.ok) {
          setLinkedCollections(rpc.result.linked_collections || []);
          setStatus(
            tr("Filter updated for ", "Filtro atualizado para ", "Filtro actualizado para ") +
            collectionName + " (" + getFilterShortLabel(t, nextFilter) + ")"
          );
        }
      } catch (_) {}
    }

    async function handleToggleCollectionAutoSync(collectionName, enabled) {
      try {
        var rpc = await serverApi.callPluginMethod("set_link_auto_sync", {
          collection_name: collectionName,
          clan_id: "",
          enabled: Boolean(enabled),
          account_id: getActiveSteamAccountId()
        });
        if (rpc && rpc.success && rpc.result && rpc.result.ok) {
          setLinkedCollections(rpc.result.linked_collections || []);
          setStatus(
            (enabled
              ? tr("Auto-sync ON for: ", "Auto-sync ATIVADO para: ", "Auto-sync ACTIVADO para: ")
              : tr("Auto-sync OFF for: ", "Auto-sync DESATIVADO para: ", "Auto-sync DESACTIVADO para: ")) +
            collectionName
          );
        }
      } catch (_) {}
    }

    async function handleUnlinkCollectionGroup(collectionName) {
      try {
        var rpc = await serverApi.callPluginMethod("unlink_collection", {
          collection_name: collectionName,
          clan_id: "",
          account_id: getActiveSteamAccountId()
        });
        if (rpc && rpc.success && rpc.result && rpc.result.ok) {
          setLinkedCollections(rpc.result.linked_collections || []);
          setStatus(
            tr("Unlinked all curators from: ", "Todos os vínculos removidos de: ", "Vínculos eliminados de: ") +
            collectionName
          );
        }
      } catch (_) {}
    }

    async function handleSyncCollectionGroup(group) {
      if (!group || !Array.isArray(group.links) || group.links.length === 0) return;
      setLoading(true);
      setStatus(
        tr("Syncing ", "Sincronizando ", "Sincronizando ") +
        group.collectionName + " (" + group.links.length + ")..."
      );
      try {
        var mergedAppIds = [];
        var seen = {};
        var touchEntries = [];
        var aid = getActiveSteamAccountId();
        for (var i = 0; i < group.links.length; i++) {
          var lk = group.links[i];
          var rpc = await serverApi.callPluginMethod("fetch_curator_appids", {
            curator_input: lk.curatorInput,
            review_filter: group.reviewFilter || lk.reviewFilter || "all",
            account_id: aid,
            skip_name_lookup: true
          });
          if (rpc && rpc.success && rpc.result && rpc.result.ok) {
            var ids = rpc.result.appids || [];
            for (var j = 0; j < ids.length; j++) {
              var id = Number(ids[j]);
              if (id > 0 && !seen[id]) {
                seen[id] = true;
                mergedAppIds.push(id);
              }
            }
            touchEntries.push({
              clan_id: lk.clanId || "",
              current_appids: ids
            });
          }
          if (i + 1 < group.links.length) {
            await sleep(200);
          }
        }
        if (touchEntries.length > 0) {
          var tRpc = await serverApi.callPluginMethod("touch_linked_sync_batch", {
            collection_name: group.collectionName,
            entries: touchEntries,
            account_id: aid
          });
          if (tRpc && tRpc.success && tRpc.result && tRpc.result.ok && tRpc.result.linked_collections) {
            setLinkedCollections(tRpc.result.linked_collections);
          }
        }
        var outcome = await createOrUpdateCollection(group.collectionName, mergedAppIds, t, group.storeFilters || [], group.storeFilterScope || "curator_only");
        if (outcome.addedAppIds && outcome.addedAppIds.length > 0) {
          updateUiDraft({
            lastSyncSnapshot: {
              collectionName: group.collectionName,
              addedAppIds: outcome.addedAppIds,
              timestamp: Math.floor(Date.now() / 1000)
            }
          });
        }
        refreshExistingCollections();
        var msg = group.collectionName + ": +" + (outcome.addedCount || 0) +
          tr(" new (", " novo(s) (", " nuevo(s) (") + (outcome.ownedCount || 0) +
          tr(" in library).", " na biblioteca).", " en biblioteca).");
        setStatus(msg);
        showToast(serverApi, msg);
      } catch (err) {
        setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
      } finally {
        setLoading(false);
      }
    }

    var groupedLinkedCollections = groupLinksByCollection(linkedCollections);
    var activeLinkedCount = groupedLinkedCollections.filter(function (g) {
      return g && g.autoSync;
    }).length;
    var mainSuggestions = filterCuratorsByPrefix(curators, searchQuery);
    var advSuggestions = filterCuratorsByPrefix(curators, advSearchQuery);

    var modeOptions = [
      {
        data: "union",
        label: tr("Union (all selected)", "União (todos os curadores)", "Unión (todos los mentores)")
      },
      {
        data: "intersection",
        label: tr("Intersection (in ALL)", "Interseção (em todos)", "Intersección (en todos)")
      }
    ];

    var selectedIdsQueue = parseCuratorInputs(manualInput);
    var colSelectedIdsQueue = parseCuratorInputs(colCuratorInput);
    var colSuggestions = filterCuratorsByPrefix(curators, colSearchQuery);

    function resolveCuratorLabel(cid) {
      var s = String(cid || "").trim();
      for (var ci = 0; ci < curators.length; ci++) {
        if (String(curators[ci].clanId) === s) {
          return curators[ci].name;
        }
      }
      return s;
    }

    // Helper para botões compactos inline com suporte a controle (Focusable + DialogButton)
    function tr(en, pt, es) {
      if (language === "pt-BR") return pt;
      if (language === "es") return es;
      return en;
    }

    function makeCompactBtn(props, label) {
      if (DialogButton) {
        var cleanStyle = Object.assign(
          {
            minWidth: 0,
            padding: "6px 8px",
            fontSize: "12px",
            lineHeight: "1.2",
            textAlign: "center",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            boxSizing: "border-box"
          },
          props.style || {}
        );
        var variantCls = "";
        if (cleanStyle.background) {
          var bgStr = String(cleanStyle.background);
          if (bgStr.indexOf("231,76,60") !== -1) variantCls = " cc-gp-danger";
          else if (bgStr.indexOf("46,204,113") !== -1) variantCls = " cc-gp-success";
          else if (bgStr.indexOf("26,159,255") !== -1) variantCls = " cc-gp-primary";
          delete cleanStyle.background;
        }
        delete cleanStyle.color;
        return e(
          DialogButton,
          {
            className: "cc-gp-btn" + variantCls + (props.className ? " " + props.className : ""),
            disabled: Boolean(props.disabled),
            onClick: props.onClick,
            style: cleanStyle
          },
          label
        );
      }
      return e(
        ButtonItem,
        {
          layout: "below",
          disabled: Boolean(props.disabled),
          onClick: props.onClick
        },
        label
      );
    }

    var createStoreFilterOptions = useMemo(function () {
      return getStoreFilterDropdownOptions(language, createStoreFilterCat);
    }, [language, createStoreFilterCat]);

    var colStoreFilterOptions = useMemo(function () {
      return getStoreFilterDropdownOptions(language, colStoreFilterCat);
    }, [language, colStoreFilterCat]);

    var storeFilterCatDefs = [
      { id: "Deck", label: "Deck" },
      { id: "Players", label: tr("Players", "Jogad.", "Jugad.") },
      { id: "Feature", label: tr("Feat.", "Rec.", "Func.") },
      { id: "Tag", label: tr("Tags", "Tags", "Tags") }
    ];

    function pushStoreFilterSection(targetArr, cfg) {
      var prefix = cfg.prefix;
      var currentMode = cfg.mode === "exclude" ? "exclude" : "include";
      var selectedList = Array.isArray(cfg.filters) ? cfg.filters : [];
      var currentCat = String(cfg.category || "");
      var onSelectCategory = cfg.onSelectCategory;
      var ddOptions = cfg.options || createStoreFilterOptions;
      var onToggleMode = cfg.onToggleMode;
      var onSelectFilter = cfg.onSelectFilter;
      var onFlipItem = cfg.onFlipItem;
      var onRemoveItem = cfg.onRemoveItem;
      var onClearAll = cfg.onClearAll;
      var hasCurators = Boolean(cfg.hasCurators);
      var currentScope = cfg.scope === "plus_library" ? "plus_library" : "curator_only";
      var onToggleScope = cfg.onToggleScope;

      var sectionLabel = tr(
        "Select a Steam Store Filter",
        "Selecione um Filtro da Loja Steam",
        "Seleccionar un Filtro de la Tienda Steam"
      );
      var modeBtnText = currentMode === "exclude"
        ? "− " + tr("Excl.", "Excl.", "Excl.")
        : "+ " + tr("Incl.", "Incl.", "Incl.");
      var modeHint = currentMode === "exclude"
        ? tr("Mode: exclude matching titles", "Modo: não adicionar títulos com o filtro", "Modo: no añadir títulos con el filtro")
        : tr("Mode: include matching titles", "Modo: adicionar títulos com o filtro", "Modo: añadir títulos con el filtro");

      if (Dropdown && Focusable && DialogButton) {
        targetArr.push(
          e(
            PanelSectionRow,
            { key: prefix + "-sf-row" },
            e(
              "div",
              { style: { width: "100%", boxSizing: "border-box" } },
              e(
                "div",
                { style: { fontSize: "12px", opacity: 0.84, marginBottom: "4px" } },
                sectionLabel
              ),
              onSelectCategory
                ? e(
                    Focusable,
                    {
                      "flow-children": "row",
                      style: {
                        display: "flex",
                        gap: "4px",
                        width: "100%",
                        boxSizing: "border-box",
                        marginBottom: "5px"
                      }
                    },
                    storeFilterCatDefs.map(function (cd) {
                      var isCatActive = currentCat === cd.id;
                      return makeCompactBtn(
                        {
                          disabled: loading,
                          className: isCatActive ? "cc-gp-tab-active" : "",
                          style: {
                            flex: "1 1 0",
                            padding: "4px 2px",
                            fontSize: "10px",
                            fontWeight: isCatActive ? "bold" : "normal"
                          },
                          onClick: function () {
                            onSelectCategory(isCatActive ? "" : cd.id);
                          }
                        },
                        cd.label
                      );
                    })
                  )
                : null,
              e(
                Focusable,
                {
                  "flow-children": "row",
                  style: { display: "flex", alignItems: "center", gap: "6px", width: "100%", boxSizing: "border-box" }
                },
                e(
                  "div",
                  { style: { flex: "1 1 0", minWidth: 0 } },
                  e(Dropdown, {
                    rgOptions: ddOptions,
                    selectedOption: "__NONE__",
                    onChange: function (opt) {
                      var val = opt && typeof opt === "object" && opt.data !== undefined ? String(opt.data) : String(opt || "");
                      if (val && val !== "__NONE__") onSelectFilter(val);
                    }
                  })
                ),
                makeCompactBtn(
                  {
                    disabled: loading,
                    style: {
                      width: "64px",
                      flex: "0 0 64px",
                      padding: "8px 4px",
                      background: currentMode === "exclude" ? "rgba(231,76,60,0.26)" : "rgba(46,204,113,0.28)"
                    },
                    onClick: onToggleMode
                  },
                  modeBtnText
                )
              ),
              e(
                "div",
                { style: { fontSize: "10px", opacity: 0.68, marginTop: "3px" } },
                modeHint
              )
            )
          )
        );
      } else {
        targetArr.push(
          e(
            PanelSectionRow,
            { key: prefix + "-sf-dd-fb" },
            e(DropdownItem, {
              label: sectionLabel,
              rgOptions: ddOptions,
              selectedOption: "__NONE__",
              onChange: function (opt) {
                var val = opt && typeof opt === "object" && opt.data !== undefined ? String(opt.data) : String(opt || "");
                if (val && val !== "__NONE__") onSelectFilter(val);
              }
            })
          ),
          e(
            PanelSectionRow,
            { key: prefix + "-sf-mode-fb" },
            e(ButtonItem, { layout: "below", disabled: loading, onClick: onToggleMode }, modeHint)
          )
        );
      }

      if (selectedList.length > 0) {
        targetArr.push(
          e(
            PanelSectionRow,
            { key: prefix + "-sf-q-hdr" },
            Focusable && DialogButton
              ? e(
                  Focusable,
                  {
                    "flow-children": "row",
                    style: { display: "flex", alignItems: "center", gap: "6px", width: "100%", boxSizing: "border-box" }
                  },
                  e(
                    "div",
                    {
                      style: {
                        flex: "1 1 0",
                        minWidth: 0,
                        fontSize: "12px",
                        fontWeight: "bold",
                        padding: "5px 8px",
                        background: "rgba(255,255,255,0.08)",
                        borderLeft: "3px solid #1a9fff",
                        borderRadius: "4px",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis"
                      }
                    },
                    tr("Store filters", "Filtros da loja", "Filtros de tienda") + " (" + selectedList.length + ")"
                  ),
                  makeCompactBtn(
                    {
                      disabled: loading,
                      style: { width: "36px", flex: "0 0 36px", padding: "5px 0" },
                      onClick: onClearAll
                    },
                    "🗑"
                  )
                )
              : e("div", { style: { fontSize: "12px", fontWeight: "bold" } }, tr("Store filters", "Filtros da loja", "Filtros de tienda") + " (" + selectedList.length + ")")
          )
        );

        if (hasCurators && onToggleScope) {
          var scopeLabel = currentScope === "plus_library"
            ? tr("Curator + store filters", "Curador + filtros da loja", "Mentor + filtros de tienda")
            : tr("Curator only", "Somente Curador", "Solo Mentor");
          targetArr.push(
            e(
              PanelSectionRow,
              { key: prefix + "-sf-scope-row" },
              DialogButton
                ? makeCompactBtn(
                    {
                      disabled: loading,
                      style: {
                        width: "100%",
                        maxWidth: "100%",
                        padding: "7px 8px",
                        fontSize: "12px",
                        background: currentScope === "plus_library"
                          ? "rgba(46,204,113,0.28)"
                          : "rgba(26,159,255,0.28)"
                      },
                      onClick: onToggleScope
                    },
                    scopeLabel
                  )
                : e(
                    ButtonItem,
                    {
                      layout: "below",
                      disabled: loading,
                      onClick: onToggleScope
                    },
                    scopeLabel
                  )
            )
          );
        }

        for (var fi = 0; fi < selectedList.length; fi++) {
          (function (sfObj, idx) {
            var isExcl = sfObj.mode === "exclude";
            var sfLabel = getStoreFilterLabel(sfObj.id, language);
            targetArr.push(
              e(
                PanelSectionRow,
                { key: prefix + "-sf-item-" + idx + "-" + sfObj.id },
                Focusable && DialogButton
                  ? e(
                      Focusable,
                      {
                        "flow-children": "row",
                        style: { display: "flex", alignItems: "center", gap: "4px", width: "100%", boxSizing: "border-box" }
                      },
                      makeCompactBtn(
                        {
                          disabled: loading,
                          style: {
                            width: "32px",
                            flex: "0 0 32px",
                            padding: "5px 0",
                            background: isExcl ? "rgba(231,76,60,0.26)" : "rgba(46,204,113,0.28)"
                          },
                          onClick: function () {
                            onFlipItem(sfObj.id);
                          }
                        },
                        isExcl ? "−" : "+"
                      ),
                      e(
                        "div",
                        {
                          style: {
                            flex: "1 1 0",
                            minWidth: 0,
                            fontSize: "12px",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                          }
                        },
                        sfLabel
                      ),
                      makeCompactBtn(
                        {
                          disabled: loading,
                          style: { width: "30px", flex: "0 0 30px", padding: "5px 0" },
                          onClick: function () {
                            onRemoveItem(sfObj.id);
                          }
                        },
                        "✕"
                      )
                    )
                  : e(
                      ButtonItem,
                      {
                        layout: "below",
                        disabled: loading,
                        onClick: function () {
                          onRemoveItem(sfObj.id);
                        }
                      },
                      (isExcl ? "[−] " : "[+] ") + sfLabel + " ✕"
                    )
              )
            );
          })(selectedList[fi], fi);
        }
      }
    }

    function pushCollectionGroupRows(targetArr, group, prefixKey) {
      var colName = group.collectionName;
      var links = group.links || [];
      var curCount = links.length;
      var fltLabel = getFilterShortLabel(t, group.reviewFilter);
      var fullKey = prefixKey + "-grp-" + colName;
      var syncTimeText = formatSyncTime(group.lastSync, language);
      var isConfirming = confirmUnlinkKey === fullKey;
      var isExpanded = expandedGroupKey === fullKey;

      var curNames = [];
      for (var ci = 0; ci < links.length; ci++) {
        curNames.push(links[ci].curatorName || links[ci].clanId || "?");
      }
      var curSummary = curNames.length <= 3
        ? curNames.join(", ")
        : curNames.slice(0, 3).join(", ") + " +" + (curNames.length - 3);

      var curUnit = curCount === 1
        ? tr("curator", "curador", "mentor")
        : tr("curators", "curadores", "mentores");

      targetArr.push(
        e(
          PanelSectionRow,
          { key: "hdr-" + fullKey },
          e(
            "div",
            {
              style: {
                fontSize: "12px",
                fontWeight: "bold",
                paddingTop: "8px",
                borderTop: "1px solid rgba(255,255,255,0.14)",
                width: "100%"
              }
            },
            colName + " (" + curCount + " " + curUnit + ")",
            e(
              "div",
              { style: { fontSize: "11px", fontWeight: "normal", opacity: 0.78, marginTop: "2px" } },
              curSummary
            ),
            e(
              "div",
              { style: { fontSize: "11px", fontWeight: "normal", opacity: 0.68, marginTop: "2px" } },
              t.itemFilterDesc(fltLabel) + " • " + syncTimeText + (Array.isArray(group.storeFilters) && group.storeFilters.length > 0 ? " • " + tr("Store filters: ", "Filtros loja: ", "Filtros tienda: ") + group.storeFilters.length : "")
            ),
            group.missingCount > 0
              ? e(
                  "div",
                  { style: { fontSize: "11px", fontWeight: "normal", color: "#f5b041", marginTop: "2px" } },
                  tr(
                    "⚠ " + group.missingCount + " removed by curator (kept)",
                    "⚠ " + group.missingCount + " removido(s) por curador (mantidos)",
                    "⚠ " + group.missingCount + " eliminado(s) por mentor (mantenidos)"
                  )
                )
              : null
          )
        )
      );

      targetArr.push(
        e(
          PanelSectionRow,
          { key: "flt-" + fullKey },
          e(DropdownItem, {
            label: tr("Filter", "Filtro", "Filtro"),
            rgOptions: filterOptions,
            selectedOption: group.reviewFilter || "all",
            onChange: function (opt) {
              var nextF = opt && typeof opt === "object" && opt.data !== undefined ? String(opt.data) : String(opt || "all");
              handleChangeCollectionFilter(colName, nextF);
            }
          })
        )
      );

      if (ToggleField) {
        targetArr.push(
          e(
            PanelSectionRow,
            { key: "tgl-" + fullKey },
            e(ToggleField, {
              label: t.itemAutoSyncLabel,
              checked: Boolean(group.autoSync),
              onChange: function (val) {
                handleToggleCollectionAutoSync(colName, val);
              }
            })
          )
        );
      }

      if (isConfirming) {
        var confirmRowContent = Focusable && DialogButton
          ? e(
              Focusable,
              {
                "flow-children": "row",
                style: { display: "flex", gap: "6px", width: "100%", boxSizing: "border-box" }
              },
              makeCompactBtn(
                {
                  disabled: loading,
                  style: { flex: 1, background: "rgba(231,76,60,0.28)" },
                  onClick: function () {
                    updateUiDraft({ confirmUnlinkKey: "", expandedGroupKey: "" });
                    handleUnlinkCollectionGroup(colName);
                  }
                },
                "✓ " + tr("Unlink all", "Desvincular todos", "Desvincular todos")
              ),
              makeCompactBtn(
                {
                  disabled: loading,
                  style: { width: "44px", flex: "0 0 44px" },
                  onClick: function () {
                    updateUiDraft({ confirmUnlinkKey: "" });
                  }
                },
                "✕"
              )
            )
          : e(
              ButtonItem,
              {
                layout: "below",
                disabled: loading,
                onClick: function () {
                  updateUiDraft({ confirmUnlinkKey: "", expandedGroupKey: "" });
                  handleUnlinkCollectionGroup(colName);
                }
              },
              "✓ " + tr("Confirm unlink", "Confirmar desvincular", "Confirmar desvincular")
            );
        targetArr.push(e(PanelSectionRow, { key: "act-cfm-" + fullKey }, confirmRowContent));
      } else {
        var actionRowContent = Focusable && DialogButton
          ? e(
              Focusable,
              {
                "flow-children": "row",
                style: { display: "flex", gap: "6px", width: "100%", boxSizing: "border-box" }
              },
              makeCompactBtn(
                {
                  disabled: loading,
                  style: { flex: 1 },
                  onClick: function () {
                    handleSyncCollectionGroup(group);
                  }
                },
                "↻ " + tr("Sync", "Sincronizar", "Sincronizar")
              ),
              curCount > 1
                ? makeCompactBtn(
                    {
                      disabled: loading,
                      style: { width: "52px", flex: "0 0 52px" },
                      onClick: function () {
                        updateUiDraft({ expandedGroupKey: isExpanded ? "" : fullKey });
                      }
                    },
                    (isExpanded ? "▲ " : "▼ ") + curCount
                  )
                : null,
              makeCompactBtn(
                {
                  disabled: loading,
                  style: { width: "44px", flex: "0 0 44px" },
                  onClick: function () {
                    updateUiDraft({ confirmUnlinkKey: fullKey });
                  }
                },
                "✕"
              )
            )
          : e(
              ButtonItem,
              {
                layout: "below",
                disabled: loading,
                onClick: function () {
                  handleSyncCollectionGroup(group);
                }
              },
              "↻ " + tr("Sync", "Sincronizar", "Sincronizar")
            );
        targetArr.push(e(PanelSectionRow, { key: "act-" + fullKey }, actionRowContent));
      }

      if (isExpanded && curCount > 1) {
        for (var ki = 0; ki < links.length; ki++) {
          (function (singleLink, idx) {
            targetArr.push(
              e(
                PanelSectionRow,
                { key: "sub-" + fullKey + "-" + idx + "-" + (singleLink.clanId || idx) },
                Focusable && DialogButton
                  ? e(
                      Focusable,
                      {
                        "flow-children": "row",
                        style: { display: "flex", alignItems: "center", gap: "6px", width: "100%", boxSizing: "border-box", paddingLeft: "8px" }
                      },
                      e(
                        "div",
                        {
                          style: {
                            flex: "1 1 0",
                            minWidth: 0,
                            fontSize: "11px",
                            opacity: 0.88,
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                          }
                        },
                        "• " + (singleLink.curatorName || singleLink.clanId || "?")
                      ),
                      makeCompactBtn(
                        {
                          disabled: loading,
                          style: { width: "32px", flex: "0 0 32px", padding: "4px 0" },
                          onClick: function () {
                            handleUnlink(singleLink);
                          }
                        },
                        "✕"
                      )
                    )
                  : e(
                      ButtonItem,
                      {
                        layout: "below",
                        disabled: loading,
                        onClick: function () {
                          handleUnlink(singleLink);
                        }
                      },
                      "✕ " + (singleLink.curatorName || singleLink.clanId || "?")
                    )
              )
            );
          })(links[ki], ki);
        }
      }
    }

    // --- BARRA DE 3 ABAS SEPARADA (navegação horizontal Esquerda/Direita + Baixo para entrar no conteúdo) ---
    var tabDefs = [
      { id: "create", label: tr("Create", "Criar", "Crear") },
      { id: "collections", label: tr("Collections", "Coleções", "Colecciones") },
      { id: "sync", label: tr("Sync", "Sincronizar", "Sincronizar") }
    ];

    var topTabBar;
    if (Focusable && DialogButton) {
      topTabBar = e(
        Focusable,
        {
          "flow-children": "row",
          style: {
            display: "flex",
            flexDirection: "row",
            gap: "4px",
            width: "100%",
            padding: "4px 12px 6px 12px",
            boxSizing: "border-box",
            borderBottom: "1px solid rgba(255,255,255,0.14)",
            marginBottom: "4px"
          }
        },
        tabDefs.map(function (tb) {
          var isActive = activeTab === tb.id;
          return e(
            DialogButton,
            {
              key: "top-tab-" + tb.id,
              onClick: function () {
                if (tb.id === "collections") refreshExistingCollections();
                updateUiDraft({
                  activeTab: tb.id,
                  confirmUnlinkKey: "",
                  deleteColTarget: "",
                  deleteCountdown: 0,
                  showRenameCol: false
                });
              },
              className: "cc-gp-btn cc-gp-tab" + (isActive ? " cc-gp-tab-active" : ""),
              style: {
                flex: "1 1 0",
                minWidth: 0,
                padding: "6px 4px",
                fontSize: "11px",
                fontWeight: isActive ? "bold" : "normal",
                textAlign: "center",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                boxSizing: "border-box",
                borderRadius: "4px"
              }
            },
            (isActive ? "● " : "") + tb.label
          );
        })
      );
    } else {
      // Fallback empilhado se Focusable/DialogButton não existirem
      topTabBar = e(
        PanelSection,
        null,
        tabDefs.map(function (tb) {
          var isActive = activeTab === tb.id;
          return e(
            PanelSectionRow,
            { key: "fb-tab-" + tb.id },
            e(
              ButtonItem,
              {
                layout: "below",
                onClick: function () {
                  if (tb.id === "collections") refreshExistingCollections();
                  updateUiDraft({ activeTab: tb.id, confirmUnlinkKey: "" });
                }
              },
              (isActive ? "● " : "") + tb.label
            )
          );
        })
      );
    }

    // --- ABA 1: CRIAR ---
    var createRows = [];
    if (activeTab === "create") {
      if (curators.length > 0 && Dropdown && Focusable && DialogButton) {
        createRows.push(
          e(
            PanelSectionRow,
            { key: "dd-cur-row" },
            e(
              "div",
              { style: { width: "100%", boxSizing: "border-box" } },
              e(
                "div",
                { style: { fontSize: "12px", opacity: 0.82, marginBottom: "4px" } },
                t.curatorDropdownLabel(curators.length)
              ),
              e(
                Focusable,
                {
                  "flow-children": "row",
                  style: { display: "flex", alignItems: "center", gap: "6px", width: "100%", boxSizing: "border-box" }
                },
                e(
                  "div",
                  { style: { flex: "1 1 0", minWidth: 0 } },
                  e(Dropdown, {
                    rgOptions: ddCuratorOptions,
                    selectedOption: selectedClanId ? String(selectedClanId) : "__NONE__",
                    onChange: handleCuratorDropdownChange
                  })
                ),
                makeCompactBtn(
                  {
                    disabled: loading,
                    style: { width: "40px", flex: "0 0 40px", padding: "8px 0" },
                    onClick: loadFollowedCurators
                  },
                  "↻"
                )
              )
            )
          )
        );
      } else {
        createRows.push(
          e(
            PanelSectionRow,
            { key: "btn-load" },
            e(
              ButtonItem,
              {
                layout: "below",
                disabled: loading,
                onClick: loadFollowedCurators
              },
              "↻ " + (language === "en" ? "Load curators" : "Carregar curadores")
            )
          )
        );
        if (curators.length > 0) {
          createRows.push(
            e(
              PanelSectionRow,
              { key: "dd-curators" },
              e(DropdownItem, {
                label: t.curatorDropdownLabel(curators.length),
                rgOptions: ddCuratorOptions,
                selectedOption: selectedClanId ? String(selectedClanId) : "__NONE__",
                onChange: handleCuratorDropdownChange
              })
            )
          );
        }
      }

      pushStoreFilterSection(createRows, {
        prefix: "create",
        mode: createStoreFilterMode,
        filters: createStoreFilters,
        category: createStoreFilterCat,
        options: createStoreFilterOptions,
        onSelectCategory: function (cat) {
          updateUiDraft({ createStoreFilterCat: cat });
        },
        hasCurators: selectedIdsQueue.length > 0 || Boolean(selectedClanId),
        scope: createStoreFilterScope,
        onToggleScope: function () {
          updateUiDraft({
            createStoreFilterScope: createStoreFilterScope === "plus_library" ? "curator_only" : "plus_library",
            strictPreview: null
          });
        },
        onToggleMode: function () {
          updateUiDraft({
            createStoreFilterMode: createStoreFilterMode === "exclude" ? "include" : "exclude"
          });
        },
        onSelectFilter: function (fid) {
          var nextList = upsertStoreFilterEntry(uiDraftState.createStoreFilters, fid, uiDraftState.createStoreFilterMode);
          updateUiDraft({ createStoreFilters: nextList, strictPreview: null });
        },
        onFlipItem: function (fid) {
          var nextList = toggleStoreFilterEntryMode(uiDraftState.createStoreFilters, fid);
          updateUiDraft({ createStoreFilters: nextList, strictPreview: null });
        },
        onRemoveItem: function (fid) {
          var nextList = removeStoreFilterEntry(uiDraftState.createStoreFilters, fid);
          updateUiDraft({ createStoreFilters: nextList, strictPreview: null });
        },
        onClearAll: function () {
          updateUiDraft({ createStoreFilters: [], strictPreview: null });
        }
      });

      if (curators.length > 0) {
        createRows.push(
          e(
            PanelSectionRow,
            { key: "tf-search-cur" },
            e(TextField, {
              label: t.searchCuratorLabel,
              value: searchQuery,
              onChange: function (ev) {
                var val = ev && ev.target ? ev.target.value : String(ev || "");
                setSearchQuery(val);
              }
            })
          )
        );

        if (searchQuery.trim().length > 0) {
          if (mainSuggestions.length > 0) {
            for (var ms = 0; ms < mainSuggestions.length; ms++) {
              (function (cur) {
                createRows.push(
                  e(
                    PanelSectionRow,
                    { key: "sug-" + cur.clanId },
                    e(
                      ButtonItem,
                      {
                        layout: "below",
                        disabled: loading,
                        onClick: function () {
                          selectMainCurator(cur);
                        }
                      },
                      "+ " + cur.name
                    )
                  )
                );
              })(mainSuggestions[ms]);
            }
          } else {
            createRows.push(
              e(
                PanelSectionRow,
                { key: "sug-empty" },
                e(
                  "div",
                  { style: { fontSize: "12px", opacity: 0.7 } },
                  t.noCuratorMatch(searchQuery)
                )
              )
            );
          }
        }
      }

      // Fila de curadores com botões compactos inline (↑ ↓ ✕) + botão compacto ✕ limpar no cabeçalho
      if (selectedIdsQueue.length > 0) {
        createRows.push(
          e(
            PanelSectionRow,
            { key: "queue-hdr" },
            Focusable && DialogButton
              ? e(
                  Focusable,
                  {
                    "flow-children": "row",
                    style: {
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: "6px",
                      width: "100%",
                      boxSizing: "border-box"
                    }
                  },
                  e(
                    "div",
                    {
                      style: {
                        flex: "1 1 0",
                        minWidth: 0,
                        fontSize: "12px",
                        fontWeight: "bold",
                        padding: "5px 8px",
                        background: "rgba(26,159,255,0.12)",
                        borderLeft: "3px solid #1a9fff",
                        borderRadius: "4px"
                      }
                    },
                    (language === "en" ? "Curators (" : "Curadores (") + selectedIdsQueue.length + ")"
                  ),
                  makeCompactBtn(
                    {
                      disabled: loading,
                      style: { width: "40px", flex: "0 0 40px" },
                      onClick: function () {
                        updateUiDraft({
                          manualInput: "",
                          selectedClanId: "",
                          strictPreview: null,
                          status: language === "en" ? "Cleared." : "Lista limpa."
                        });
                      }
                    },
                    "🗑"
                  )
                )
              : e(
                  "div",
                  { style: { fontSize: "12px", fontWeight: "bold" } },
                  (language === "en" ? "Curators (" : "Curadores (") + selectedIdsQueue.length + ")"
                )
          )
        );

        for (var qi = 0; qi < selectedIdsQueue.length; qi++) {
          (function (cid, idx, total) {
            if (Focusable && DialogButton) {
              createRows.push(
                e(
                  PanelSectionRow,
                  { key: "q-row-" + idx + "-" + cid },
                  e(
                    Focusable,
                    {
                      "flow-children": "row",
                      style: { display: "flex", alignItems: "center", gap: "4px", width: "100%", boxSizing: "border-box" }
                    },
                    e(
                      "div",
                      {
                        style: {
                          flex: "1 1 0",
                          minWidth: 0,
                          fontSize: "12px",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis"
                        }
                      },
                      resolveCuratorLabel(cid)
                    ),
                    total > 1 && idx > 0
                      ? makeCompactBtn(
                          {
                            disabled: loading,
                            style: { width: "30px", flex: "0 0 30px", padding: "5px 0" },
                            onClick: function () {
                              var nextManual = moveCuratorIdInInput(uiDraftState.manualInput || manualInput, idx, -1);
                              updateUiDraft({ manualInput: nextManual, strictPreview: null });
                            }
                          },
                          "↑"
                        )
                      : null,
                    total > 1 && idx < total - 1
                      ? makeCompactBtn(
                          {
                            disabled: loading,
                            style: { width: "30px", flex: "0 0 30px", padding: "5px 0" },
                            onClick: function () {
                              var nextManual = moveCuratorIdInInput(uiDraftState.manualInput || manualInput, idx, 1);
                              updateUiDraft({ manualInput: nextManual, strictPreview: null });
                            }
                          },
                          "↓"
                        )
                      : null,
                    makeCompactBtn(
                      {
                        disabled: loading,
                        style: { width: "30px", flex: "0 0 30px", padding: "5px 0" },
                        onClick: function () {
                          var nextManual = removeCuratorIdFromInput(uiDraftState.manualInput || manualInput, cid);
                          var remList = parseCuratorInputs(nextManual);
                          updateUiDraft({
                            manualInput: nextManual,
                            selectedClanId: remList.length > 0 ? remList[remList.length - 1] : "",
                            strictPreview: null
                          });
                        }
                      },
                      "✕"
                    )
                  )
                )
              );
            } else {
              createRows.push(
                e(
                  PanelSectionRow,
                  { key: "q-rem-" + idx + "-" + cid },
                  e(
                    ButtonItem,
                    {
                      layout: "below",
                      disabled: loading,
                      onClick: function () {
                        var nextManual = removeCuratorIdFromInput(uiDraftState.manualInput || manualInput, cid);
                        var remList = parseCuratorInputs(nextManual);
                        updateUiDraft({
                          manualInput: nextManual,
                          selectedClanId: remList.length > 0 ? remList[remList.length - 1] : "",
                          strictPreview: null
                        });
                      }
                    },
                    "✕ " + resolveCuratorLabel(cid)
                  )
                )
              );
            }
          })(selectedIdsQueue[qi], qi, selectedIdsQueue.length);
        }
      }

      createRows.push(
        e(
          PanelSectionRow,
          { key: "btn-toggle-manual" },
          DialogButton
            ? makeCompactBtn(
                {
                  disabled: loading,
                  style: { width: "100%", maxWidth: "100%", padding: "6px 8px", fontSize: "11px" },
                  onClick: function () {
                    updateUiDraft({ showManualInput: !showManualInput });
                  }
                },
                (showManualInput ? "▲ " : "+ ") + tr("Paste URL / ID", "Colar URL / ID", "Pegar URL / ID")
              )
            : e(
                ButtonItem,
                {
                  layout: "below",
                  disabled: loading,
                  onClick: function () {
                    updateUiDraft({ showManualInput: !showManualInput });
                  }
                },
                (showManualInput ? "▲ " : "+ ") + tr("Paste URL / ID", "Colar URL / ID", "Pegar URL / ID")
              )
        )
      );

      if (showManualInput) {
        createRows.push(
          e(
            PanelSectionRow,
            { key: "tf-manual" },
            e(TextField, {
              label: t.manualInputLabel,
              value: manualInput,
              onChange: function (ev) {
                var v = ev && ev.target ? ev.target.value : String(ev || "");
                setManualInputSync(v);
                updateUiDraft({ strictPreview: null });
              }
            })
          )
        );
      }

      createRows.push(
        e(
          PanelSectionRow,
          { key: "tf-name" },
          e(TextField, {
            label: t.collectionNameLabel,
            value: collectionName,
            onChange: function (ev) {
              setCollectionName(ev.target.value);
              updateUiDraft({ strictPreview: null });
            }
          })
        )
      );

      if (selectedIdsQueue.length >= 2) {
        createRows.push(
          e(
            PanelSectionRow,
            { key: "dd-acc-mode" },
            e(DropdownItem, {
              label: tr("Merge mode", "Mesclagem", "Combinación"),
              rgOptions: modeOptions,
              selectedOption: accumulateMode || "union",
              onChange: function (opt) {
                var val = opt && typeof opt === "object" && opt.data !== undefined ? String(opt.data) : String(opt || "union");
                updateUiDraft({ accumulateMode: val === "intersection" ? "intersection" : "union", strictPreview: null });
              }
            })
          )
        );
      }

      createRows.push(
        e(
          PanelSectionRow,
          { key: "dd-filter" },
          e(DropdownItem, {
            label: t.filterLabel,
            rgOptions: filterOptions,
            selectedOption: reviewFilter,
            onChange: function (opt) {
              var val = opt && typeof opt === "object" && opt.data !== undefined ? String(opt.data) : String(opt || "all");
              updateUiDraft({ reviewFilter: val, strictPreview: null });
            }
          })
        )
      );

      // Ação principal única: Vincular (abre prévia + confirmação)
      createRows.push(
        e(
          PanelSectionRow,
          { key: "btn-preview-inc" },
          e(
            ButtonItem,
            {
              layout: "below",
              disabled: loading,
              onClick: handlePreviewIncremental
            },
            loading ? t.processingBtn : ("🔗 " + tr("Link", "Vincular", "Vincular"))
          )
        )
      );

      if (strictPreview) {
        createRows.push(
          e(
            PanelSectionRow,
            { key: "strict-preview-box" },
            e(
              "div",
              {
                style: {
                  fontSize: "12px",
                  padding: "8px 10px",
                  background: "rgba(46, 204, 113, 0.14)",
                  borderLeft: "3px solid #2ecc71",
                  borderRadius: "4px",
                  lineHeight: 1.4,
                  width: "100%"
                }
              },
              e("strong", null, strictPreview.collectionName),
              e(
                "div",
                null,
                "+" + strictPreview.newCount + " " + tr("new", "novos", "nuevos") +
                (strictPreview.fromLibraryNew > 0 && strictPreview.fromCuratorNew > 0
                  ? " (" + strictPreview.fromCuratorNew + " " + tr("curators", "curadores", "mentores") + " + " + strictPreview.fromLibraryNew + " " + tr("library", "biblioteca", "biblioteca") + ")"
                  : "") +
                " • 0 " + tr("removed", "removidos", "eliminados") +
                " • " + strictPreview.alreadyCount + " " + tr("present", "já na coleção", "en la colección")
              )
            )
          ),
          e(
            PanelSectionRow,
            { key: "strict-preview-btns" },
            Focusable && DialogButton
              ? e(
                  Focusable,
                  {
                    "flow-children": "row",
                    style: { display: "flex", gap: "6px", width: "100%", boxSizing: "border-box" }
                  },
                  makeCompactBtn(
                    {
                      disabled: loading,
                      style: { flex: 1, background: "rgba(46,204,113,0.28)" },
                      onClick: handleConfirmStrictPreview
                    },
                    "✓ " + (language === "en" ? "Confirm (+" + strictPreview.newCount + ")" : "Confirmar (+" + strictPreview.newCount + ")")
                  ),
                  makeCompactBtn(
                    {
                      disabled: loading,
                      style: { width: "44px", flex: "0 0 44px" },
                      onClick: function () {
                        updateUiDraft({ strictPreview: null });
                      }
                    },
                    "✕"
                  )
                )
              : e(
                  ButtonItem,
                  { layout: "below", disabled: loading, onClick: handleConfirmStrictPreview },
                  "✓ +" + strictPreview.newCount
                )
          )
        );
      }
      // Predefinições (Presets) no final da aba Criar
      createRows.push(
        e(
          PanelSectionRow,
          { key: "btn-toggle-presets" },
          e(
            ButtonItem,
            {
              layout: "below",
              onClick: function () {
                updateUiDraft({ showPresets: !showPresets });
              }
            },
            (showPresets ? "▲ " : "▼ ") + tr("Presets", "Predefinições", "Preajustes") + " (" + presets.length + ")"
          )
        )
      );

      if (showPresets) {
        createRows.push(
          e(
            PanelSectionRow,
            { key: "tf-preset-name" },
            e(TextField, {
              label: tr("Preset", "Predefinição", "Preajuste"),
              value: presetName,
              onChange: function (ev) {
                var v = ev && ev.target ? ev.target.value : String(ev || "");
                updateUiDraft({ presetName: v });
              }
            })
          ),
          e(
            PanelSectionRow,
            { key: "btn-save-preset" },
            e(
              ButtonItem,
              {
                layout: "below",
                disabled: loading || selectedIdsQueue.length === 0 || !presetName.trim(),
                onClick: handleSavePreset
              },
              "💾 " + tr("Save preset", "Salvar predefinição", "Guardar preajuste")
            )
          )
        );

        for (var pi = 0; pi < presets.length; pi++) {
          (function (pr) {
            createRows.push(
              e(
                PanelSectionRow,
                { key: "pr-row-" + pr.name },
                Focusable && DialogButton
                  ? e(
                      Focusable,
                      {
                        "flow-children": "row",
                        style: { display: "flex", gap: "6px", width: "100%", boxSizing: "border-box" }
                      },
                      makeCompactBtn(
                        {
                          disabled: loading,
                          style: { flex: 1, textAlign: "left" },
                          onClick: function () {
                            handleLoadPreset(pr);
                          }
                        },
                        "▶ " + pr.name + " (" + pr.ids.length + ")"
                      ),
                      makeCompactBtn(
                        {
                          disabled: loading,
                          style: { width: "36px", flex: "0 0 36px" },
                          onClick: function () {
                            handleDeletePreset(pr.name);
                          }
                        },
                        "✕"
                      )
                    )
                  : e(
                      ButtonItem,
                      {
                        layout: "below",
                        disabled: loading,
                        onClick: function () {
                          handleLoadPreset(pr);
                        }
                      },
                      "▶ " + pr.name + " (" + pr.ids.length + ")"
                    )
              )
            );
          })(presets[pi]);
        }
      }
    }

    // --- ABA 2: COLEÇÕES (totalmente independente da aba Criar!) ---
    var colRows = [];
    if (activeTab === "collections") {
      var activeCol = (uiDraftState.selectedExistingCol && existingCollections.indexOf(uiDraftState.selectedExistingCol) !== -1)
        ? uiDraftState.selectedExistingCol
        : (selectedExistingCol && existingCollections.indexOf(selectedExistingCol) !== -1 ? selectedExistingCol : "");

      var matchedLinks = [];
      if (activeCol && Array.isArray(linkedCollections)) {
        for (var li = 0; li < linkedCollections.length; li++) {
          var lk = linkedCollections[li];
          if (lk && lk.collectionName === activeCol) {
            matchedLinks.push(lk);
          }
        }
      }

      // Menu scroll "Suas coleções" com símbolo ↻ ao lado direito
      if (Dropdown && Focusable && DialogButton) {
        colRows.push(
          e(
            PanelSectionRow,
            { key: "dd-account-cols-inline" },
            e(
              "div",
              { style: { width: "100%", boxSizing: "border-box" } },
              e(
                "div",
                { style: { fontSize: "12px", opacity: 0.82, marginBottom: "4px" } },
                tr("Your collections", "Suas coleções", "Tus colecciones") + " (" + existingCollections.length + ")"
              ),
              e(
                Focusable,
                {
                  "flow-children": "row",
                  style: { display: "flex", alignItems: "center", gap: "6px", width: "100%", boxSizing: "border-box" }
                },
                e(
                  "div",
                  { style: { flex: "1 1 0", minWidth: 0 } },
                  e(Dropdown, {
                    rgOptions: ddAccountColOptions,
                    selectedOption: activeCol ? String(activeCol) : "__NONE__",
                    onChange: function (opt) {
                      updateUiDraft({
                        showRenameCol: false,
                        renameColInput: "",
                        deleteColTarget: "",
                        deleteCountdown: 0
                      });
                      handleExistingColDropdownChange(opt);
                    }
                  })
                ),
                makeCompactBtn(
                  {
                    disabled: loading,
                    style: { width: "40px", flex: "0 0 40px", padding: "8px 0" },
                    onClick: function () {
                      refreshExistingCollections();
                    }
                  },
                  "↻"
                )
              )
            )
          )
        );
      } else {
        colRows.push(
          e(
            PanelSectionRow,
            { key: "dd-account-cols" },
            e(DropdownItem, {
              label: tr("Your collections", "Suas coleções", "Tus colecciones") + " (" + existingCollections.length + ")",
              rgOptions: ddAccountColOptions,
              selectedOption: activeCol ? String(activeCol) : "__NONE__",
              onChange: handleExistingColDropdownChange
            })
          ),
          e(
            PanelSectionRow,
            { key: "btn-refresh-cols-fb" },
            e(ButtonItem, { layout: "below", disabled: loading, onClick: refreshExistingCollections }, "↻")
          )
        );
      }

      if (activeCol) {
        var colGameCount = getCollectionGameCount(activeCol);
        var linkInfoText = "";
        if (matchedLinks.length > 0) {
          var names = [];
          for (var mi = 0; mi < matchedLinks.length; mi++) {
            var m = matchedLinks[mi];
            names.push((m.curatorName || m.clanId || "?") + (m.autoSync === false ? " [OFF]" : " [AUTO]"));
          }
          linkInfoText = activeCol + " (" + colGameCount + ") • " + names.join(", ");
        } else {
          linkInfoText = language === "en"
            ? activeCol + " (" + colGameCount + " games) • No curator links"
            : activeCol + " (" + colGameCount + " jogos) • Sem vínculos";
        }

        colRows.push(
          e(
            PanelSectionRow,
            { key: "col-link-status" },
            e(
              "div",
              {
                style: {
                  fontSize: "12px",
                  padding: "7px 9px",
                  background: "rgba(255,255,255,0.06)",
                  borderLeft: matchedLinks.length > 0 ? "3px solid #2ecc71" : "3px solid rgba(255,255,255,0.28)",
                  borderRadius: "4px",
                  lineHeight: 1.4,
                  width: "100%"
                }
              },
              linkInfoText
            )
          )
        );

        // Botões compactos: Renomear (✎) e Excluir (🗑) lado a lado
        if (Focusable && DialogButton) {
          colRows.push(
            e(
              PanelSectionRow,
              { key: "col-edit-actions" },
              e(
                Focusable,
                {
                  "flow-children": "row",
                  style: { display: "flex", gap: "6px", width: "100%", boxSizing: "border-box" }
                },
                makeCompactBtn(
                  {
                    disabled: loading,
                    style: { flex: 1 },
                    onClick: function () {
                      updateUiDraft({
                        showRenameCol: !showRenameCol,
                        renameColInput: activeCol,
                        deleteColTarget: "",
                        deleteCountdown: 0
                      });
                    }
                  },
                  "✎ " + tr("Rename", "Renomear", "Renombrar")
                ),
                makeCompactBtn(
                  {
                    disabled: loading,
                    style: { flex: 1, background: "rgba(231,76,60,0.20)" },
                    onClick: function () {
                      updateUiDraft({
                        showRenameCol: false,
                        deleteColTarget: activeCol,
                        deleteCountdown: 5
                      });
                    }
                  },
                  "🗑 " + tr("Delete", "Excluir", "Eliminar")
                )
              )
            )
          );
        }

        // UI de Renomear coleção
        if (showRenameCol) {
          colRows.push(
            e(
              PanelSectionRow,
              { key: "tf-rename-col" },
              e(TextField, {
                label: tr("New name", "Novo nome", "Nuevo nombre"),
                value: renameColInput,
                onChange: function (ev) {
                  var v = ev && ev.target ? ev.target.value : String(ev || "");
                  updateUiDraft({ renameColInput: v });
                }
              })
            ),
            e(
              PanelSectionRow,
              { key: "rename-col-btns" },
              Focusable && DialogButton
                ? e(
                    Focusable,
                    {
                      "flow-children": "row",
                      style: { display: "flex", gap: "6px", width: "100%", boxSizing: "border-box" }
                    },
                    makeCompactBtn(
                      {
                        disabled: loading || !renameColInput.trim(),
                        style: { flex: 1, background: "rgba(46,204,113,0.28)" },
                        onClick: function () {
                          handleRenameCollection(activeCol);
                        }
                      },
                      "✓ " + tr("Save", "Salvar", "Guardar")
                    ),
                    makeCompactBtn(
                      {
                        disabled: loading,
                        style: { width: "44px", flex: "0 0 44px" },
                        onClick: function () {
                          updateUiDraft({ showRenameCol: false, renameColInput: "" });
                        }
                      },
                      "✕"
                    )
                  )
                : e(
                    ButtonItem,
                    {
                      layout: "below",
                      disabled: loading || !renameColInput.trim(),
                      onClick: function () {
                        handleRenameCollection(activeCol);
                      }
                    },
                    "✓ " + tr("Save", "Salvar", "Guardar")
                  )
            )
          );
        }

        // UI de Exclusão com contagem regressiva de 3 segundos
        if (deleteColTarget === activeCol) {
          var waitingTimer = deleteCountdown > 0;
          colRows.push(
            e(
              PanelSectionRow,
              { key: "del-col-warn" },
              e(
                "div",
                {
                  style: {
                    fontSize: "12px",
                    padding: "7px 9px",
                    background: "rgba(231,76,60,0.18)",
                    borderLeft: "3px solid #e74c3c",
                    borderRadius: "4px",
                    width: "100%"
                  }
                },
                language === "en"
                  ? 'Delete "' + activeCol + '"? Auto-backup will run before deletion.'
                  : 'Excluir "' + activeCol + '"? Um backup automático será feito antes.'
              )
            ),
            e(
              PanelSectionRow,
              { key: "del-col-btns" },
              Focusable && DialogButton
                ? e(
                    Focusable,
                    {
                      "flow-children": "row",
                      style: { display: "flex", gap: "6px", width: "100%", boxSizing: "border-box" }
                    },
                    makeCompactBtn(
                      {
                        disabled: loading || waitingTimer,
                        style: {
                          flex: 1,
                          background: waitingTimer ? "rgba(255,255,255,0.08)" : "rgba(231,76,60,0.40)"
                        },
                        onClick: function () {
                          handleConfirmDeleteCollection(activeCol);
                        }
                      },
                      waitingTimer
                        ? (language === "en" ? "Confirm (" + deleteCountdown + "s)" : "Confirmar (" + deleteCountdown + "s)")
                        : (language === "en" ? "🗑 Confirm delete" : "🗑 Confirmar exclusão")
                    ),
                    makeCompactBtn(
                      {
                        disabled: loading,
                        style: { width: "44px", flex: "0 0 44px" },
                        onClick: function () {
                          updateUiDraft({ deleteColTarget: "", deleteCountdown: 0 });
                        }
                      },
                      "✕"
                    )
                  )
                : e(
                    ButtonItem,
                    {
                      layout: "below",
                      disabled: loading || waitingTimer,
                      onClick: function () {
                        handleConfirmDeleteCollection(activeCol);
                      }
                    },
                    waitingTimer ? "(" + deleteCountdown + "s)" : "🗑"
                  )
            )
          );
        }

        // Seleção INDEPENDENTE de um ou mais curadores na aba Coleções
        if (curators.length > 0 && Dropdown && Focusable && DialogButton) {
          colRows.push(
            e(
              PanelSectionRow,
              { key: "col-dd-cur-inline" },
              e(
                "div",
                { style: { width: "100%", boxSizing: "border-box", paddingTop: "4px" } },
                e(
                  "div",
                  { style: { fontSize: "12px", opacity: 0.82, marginBottom: "4px" } },
                  tr("Select curator(s) to link", "Escolher curador(es) para vincular", "Elegir mentor(es) para vincular")
                ),
                e(
                  Focusable,
                  {
                    "flow-children": "row",
                    style: { display: "flex", alignItems: "center", gap: "6px", width: "100%", boxSizing: "border-box" }
                  },
                  e(
                    "div",
                    { style: { flex: "1 1 0", minWidth: 0 } },
                    e(Dropdown, {
                      rgOptions: ddCuratorOptions,
                      selectedOption: colSelectedClanId ? String(colSelectedClanId) : "__NONE__",
                      onChange: handleColCuratorDropdownChange
                    })
                  ),
                  makeCompactBtn(
                    {
                      disabled: loading,
                      style: { width: "40px", flex: "0 0 40px", padding: "8px 0" },
                      onClick: loadFollowedCurators
                    },
                    "↻"
                  )
                )
              )
            )
          );
        } else if (curators.length === 0) {
          colRows.push(
            e(
              PanelSectionRow,
              { key: "col-btn-load-cur" },
              e(
                ButtonItem,
                { layout: "below", disabled: loading, onClick: loadFollowedCurators },
                "↻ " + (language === "en" ? "Load curators" : "Carregar curadores")
              )
            )
          );
        } else {
          colRows.push(
            e(
              PanelSectionRow,
              { key: "col-dd-cur-fb" },
              e(DropdownItem, {
                label: language === "en" ? "Select curator(s)" : "Escolher curador(es)",
                rgOptions: ddCuratorOptions,
                selectedOption: colSelectedClanId ? String(colSelectedClanId) : "__NONE__",
                onChange: handleColCuratorDropdownChange
              })
            )
          );
        }

        pushStoreFilterSection(colRows, {
          prefix: "col",
          mode: colStoreFilterMode,
          filters: colStoreFilters,
          category: colStoreFilterCat,
          options: colStoreFilterOptions,
          onSelectCategory: function (cat) {
            updateUiDraft({ colStoreFilterCat: cat });
          },
          hasCurators: colSelectedIdsQueue.length > 0,
          scope: colStoreFilterScope,
          onToggleScope: function () {
            updateUiDraft({
              colStoreFilterScope: colStoreFilterScope === "plus_library" ? "curator_only" : "plus_library"
            });
          },
          onToggleMode: function () {
            updateUiDraft({
              colStoreFilterMode: colStoreFilterMode === "exclude" ? "include" : "exclude"
            });
          },
          onSelectFilter: function (fid) {
            var nextList = upsertStoreFilterEntry(uiDraftState.colStoreFilters, fid, uiDraftState.colStoreFilterMode);
            updateUiDraft({ colStoreFilters: nextList });
          },
          onFlipItem: function (fid) {
            var nextList = toggleStoreFilterEntryMode(uiDraftState.colStoreFilters, fid);
            updateUiDraft({ colStoreFilters: nextList });
          },
          onRemoveItem: function (fid) {
            var nextList = removeStoreFilterEntry(uiDraftState.colStoreFilters, fid);
            updateUiDraft({ colStoreFilters: nextList });
          },
          onClearAll: function () {
            updateUiDraft({ colStoreFilters: [] });
          }
        });

        if (curators.length > 0) {
          colRows.push(
            e(
              PanelSectionRow,
              { key: "col-tf-search" },
              e(TextField, {
                label: tr("Search curator", "Buscar curador", "Buscar mentor"),
                value: colSearchQuery,
                onChange: function (ev) {
                  var val = ev && ev.target ? ev.target.value : String(ev || "");
                  updateUiDraft({ colSearchQuery: val });
                }
              })
            )
          );

          if (colSearchQuery.trim().length > 0 && colSuggestions.length > 0) {
            for (var cs = 0; cs < colSuggestions.length; cs++) {
              (function (cur) {
                colRows.push(
                  e(
                    PanelSectionRow,
                    { key: "col-sug-" + cur.clanId },
                    e(
                      ButtonItem,
                      {
                        layout: "below",
                        disabled: loading,
                        onClick: function () {
                          selectColTabCurator(cur);
                        }
                      },
                      "+ " + cur.name
                    )
                  )
                );
              })(colSuggestions[cs]);
            }
          }
        }

        // Fila independente de curadores selecionados nesta aba Coleções
        if (colSelectedIdsQueue.length > 0) {
          colRows.push(
            e(
              PanelSectionRow,
              { key: "col-queue-hdr" },
              Focusable && DialogButton
                ? e(
                    Focusable,
                    {
                      "flow-children": "row",
                      style: { display: "flex", alignItems: "center", gap: "6px", width: "100%", boxSizing: "border-box" }
                    },
                    e(
                      "div",
                      {
                        style: {
                          flex: "1 1 0",
                          minWidth: 0,
                          fontSize: "12px",
                          fontWeight: "bold",
                          padding: "5px 8px",
                          background: "rgba(26,159,255,0.12)",
                          borderLeft: "3px solid #1a9fff",
                          borderRadius: "4px"
                        }
                      },
                      (language === "en" ? "Selected (" : "Selecionados (") + colSelectedIdsQueue.length + ")"
                    ),
                    makeCompactBtn(
                      {
                        disabled: loading,
                        style: { width: "40px", flex: "0 0 40px" },
                        onClick: function () {
                          updateUiDraft({ colCuratorInput: "", colSelectedClanId: "" });
                        }
                      },
                      "🗑"
                    )
                  )
                : e("div", { style: { fontSize: "12px", fontWeight: "bold" } }, "(" + colSelectedIdsQueue.length + ")")
            )
          );

          for (var cqi = 0; cqi < colSelectedIdsQueue.length; cqi++) {
            (function (cid, idx) {
              colRows.push(
                e(
                  PanelSectionRow,
                  { key: "col-q-" + idx + "-" + cid },
                  Focusable && DialogButton
                    ? e(
                        Focusable,
                        {
                          "flow-children": "row",
                          style: { display: "flex", alignItems: "center", gap: "4px", width: "100%", boxSizing: "border-box" }
                        },
                        e(
                          "div",
                          {
                            style: {
                              flex: "1 1 0",
                              minWidth: 0,
                              fontSize: "12px",
                              whiteSpace: "nowrap",
                              overflow: "hidden",
                              textOverflow: "ellipsis"
                            }
                          },
                          resolveCuratorLabel(cid)
                        ),
                        makeCompactBtn(
                          {
                            disabled: loading,
                            style: { width: "30px", flex: "0 0 30px", padding: "5px 0" },
                            onClick: function () {
                              var nextIn = removeCuratorIdFromInput(uiDraftState.colCuratorInput || "", cid);
                              var rem = parseCuratorInputs(nextIn);
                              updateUiDraft({
                                colCuratorInput: nextIn,
                                colSelectedClanId: rem.length > 0 ? rem[rem.length - 1] : ""
                              });
                            }
                          },
                          "✕"
                        )
                      )
                    : e(
                        ButtonItem,
                        {
                          layout: "below",
                          disabled: loading,
                          onClick: function () {
                            var nextIn = removeCuratorIdFromInput(uiDraftState.colCuratorInput || "", cid);
                            var rem = parseCuratorInputs(nextIn);
                            updateUiDraft({
                              colCuratorInput: nextIn,
                              colSelectedClanId: rem.length > 0 ? rem[rem.length - 1] : ""
                            });
                          }
                        },
                        "✕ " + resolveCuratorLabel(cid)
                      )
                )
              );
            })(colSelectedIdsQueue[cqi], cqi);
          }
        }

        // Botão único: "Vincular ao curador" (usa exclusivamente os curadores escolhidos nesta aba)
        colRows.push(
          e(
            PanelSectionRow,
            { key: "btn-col-link-sync" },
            e(
              ButtonItem,
              {
                layout: "below",
                disabled: loading || !activeCol || (colSelectedIdsQueue.length === 0 && colStoreFilters.length === 0),
                onClick: async function () {
                  var listTargets = parseCuratorInputs(uiDraftState.colCuratorInput || "");
                  var activeColFilters = Array.isArray(uiDraftState.colStoreFilters) ? uiDraftState.colStoreFilters : [];
                  if (!activeCol || (listTargets.length === 0 && activeColFilters.length === 0)) {
                    setStatus(t.selectCuratorToLink);
                    return;
                  }
                  setLoading(true);
                  try {
                    var batches = [];
                    var totalAdded = 0;
                    var aid = getActiveSteamAccountId();
                    var activeColScope = uiDraftState.colStoreFilterScope === "plus_library" ? "plus_library" : "curator_only";
                    var colTouchEntries = [];
                    for (var ti = 0; ti < listTargets.length; ti++) {
                      var cidInput = listTargets[ti];
                      var curName = resolveCuratorLabel(cidInput);
                      var linkRpc = await serverApi.callPluginMethod("link_collection", {
                        collection_name: activeCol,
                        curator_input: cidInput,
                        curator_name: curName,
                        review_filter: reviewFilter,
                        auto_sync: true,
                        store_filters: activeColFilters,
                        store_filter_scope: activeColScope,
                        account_id: aid
                      });
                      if (linkRpc && linkRpc.success && linkRpc.result && linkRpc.result.ok) {
                        setLinkedCollections(linkRpc.result.linked_collections || []);
                      }
                      var fetchRpc = await serverApi.callPluginMethod("fetch_curator_appids", {
                        curator_input: cidInput,
                        review_filter: reviewFilter,
                        account_id: aid
                      });
                      if (fetchRpc && fetchRpc.success && fetchRpc.result && fetchRpc.result.ok && fetchRpc.result.appids) {
                        batches.push(fetchRpc.result.appids);
                        colTouchEntries.push({
                          clan_id: fetchRpc.result.clan_id || cidInput,
                          current_appids: fetchRpc.result.appids
                        });
                      }
                    }
                    if (colTouchEntries.length > 0) {
                      var tRpc = await serverApi.callPluginMethod("touch_linked_sync_batch", {
                        collection_name: activeCol,
                        entries: colTouchEntries,
                        account_id: aid
                      });
                      if (tRpc && tRpc.success && tRpc.result && tRpc.result.ok && tRpc.result.linked_collections) {
                        setLinkedCollections(tRpc.result.linked_collections);
                      }
                    }
                    var merged = listTargets.length > 0
                      ? mergeCuratorAppIdBatches(batches, uiDraftState.accumulateMode || "union")
                      : [];
                    if (merged.length > 0 || activeColFilters.length > 0) {
                      var outcome = await createOrUpdateCollection(activeCol, merged, t, activeColFilters, activeColScope);
                      totalAdded = outcome.addedCount || 0;
                      if (outcome.addedAppIds && outcome.addedAppIds.length > 0) {
                        updateUiDraft({
                          lastSyncSnapshot: {
                            collectionName: activeCol,
                            addedAppIds: outcome.addedAppIds,
                            timestamp: Math.floor(Date.now() / 1000)
                          }
                        });
                      }
                      refreshExistingCollections();
                    }
                    var doneMsg = language === "en"
                      ? "Linked " + activeCol + " (+" + totalAdded + " new)."
                      : "Vinculada " + activeCol + " (+" + totalAdded + " novos).";
                    setStatus(doneMsg);
                    showToast(serverApi, doneMsg);
                  } catch (err) {
                    setStatus(t.errorPrefix + (err && err.message ? err.message : String(err)));
                  } finally {
                    setLoading(false);
                  }
                }
              },
              tr("Link to curator", "Vincular ao curador", "Vincular al mentor")
            )
          )
        );

        if (matchedLinks.length > 0) {
          colRows.push(
            e(
              PanelSectionRow,
              { key: "btn-col-manage-links" },
              e(
                ButtonItem,
                {
                  layout: "below",
                  onClick: function () {
                    updateUiDraft({ showColManageLinks: !showColManageLinks, confirmUnlinkKey: "" });
                  }
                },
                (showColManageLinks ? "▲ " : "▼ ") + tr("Links", "Vínculos", "Vínculos") + " (" + matchedLinks.length + ")"
              )
            )
          );

          if (showColManageLinks) {
            var matchedGroups = groupLinksByCollection(matchedLinks);
            for (var ml = 0; ml < matchedGroups.length; ml++) {
              pushCollectionGroupRows(colRows, matchedGroups[ml], "coltab");
            }
          }
        }
      }
    }

    // --- ABA 3: SINCRONIZAR & OPÇÕES AVANÇADAS ---
    var syncRows = [];
    var advRows = [];
    if (activeTab === "sync") {
      if (ToggleField) {
        syncRows.push(
          e(
            PanelSectionRow,
            { key: "tgl-autosync" },
            e(ToggleField, {
              label: t.autoSyncLabel,
              description: t.autoSyncDesc,
              checked: autoSync,
              onChange: handleToggleAutoSync
            })
          )
        );
      } else {
        syncRows.push(
          e(
            PanelSectionRow,
            { key: "btn-autosync-fb" },
            e(
              ButtonItem,
              {
                layout: "below",
                onClick: function () {
                  handleToggleAutoSync(!autoSync);
                }
              },
              autoSync ? t.autoSyncFallbackOn : t.autoSyncFallbackOff
            )
          )
        );
      }

      syncRows.push(
        e(
          PanelSectionRow,
          { key: "btn-sync-all" },
          e(
            ButtonItem,
            {
              layout: "below",
              disabled: loading || activeLinkedCount === 0,
              onClick: handleSyncAllNow
            },
            "↻ " + tr("Sync all (" + activeLinkedCount + ")", "Sincronizar todas (" + activeLinkedCount + ")", "Sincronizar todas (" + activeLinkedCount + ")")
          )
        )
      );

      if (lastSyncSnapshot && Array.isArray(lastSyncSnapshot.addedAppIds) && lastSyncSnapshot.addedAppIds.length > 0) {
        syncRows.push(
          e(
            PanelSectionRow,
            { key: "btn-undo-sync" },
            e(
              ButtonItem,
              {
                layout: "below",
                disabled: loading,
                onClick: handleUndoLastSync
              },
              "↶ " + (language === "en" ? "Undo last sync (" + lastSyncSnapshot.collectionName + ")" : "Desfazer última (" + lastSyncSnapshot.collectionName + ")")
            )
          )
        );
      }

      var missingEntries = [];
      var totalMissingCount = 0;
      for (var mli = 0; mli < linkedCollections.length; mli++) {
        var lnk = linkedCollections[mli];
        if (lnk && Array.isArray(lnk.missingAppIds) && lnk.missingAppIds.length > 0) {
          missingEntries.push(lnk);
          totalMissingCount += lnk.missingAppIds.length;
        }
      }

      syncRows.push(
        e(
          PanelSectionRow,
          { key: "btn-toggle-missing" },
          e(
            ButtonItem,
            {
              layout: "below",
              onClick: function () {
                updateUiDraft({ showMissingAlerts: !showMissingAlerts });
              }
            },
            (showMissingAlerts ? "▲ " : "▼ ") + tr("Removed alerts", "Alertas de removidos", "Alertas de eliminados") + " (" + totalMissingCount + ")"
          )
        )
      );

      if (showMissingAlerts) {
        if (missingEntries.length === 0) {
          syncRows.push(
            e(
              PanelSectionRow,
              { key: "missing-empty" },
              e(
                "div",
                { style: { fontSize: "12px", opacity: 0.72 } },
                language === "en"
                  ? "No removed titles detected."
                  : "Nenhum título removido detectado."
              )
            )
          );
        } else {
          for (var me = 0; me < missingEntries.length; me++) {
            var ent = missingEntries[me];
            syncRows.push(
              e(
                PanelSectionRow,
                { key: "miss-" + ent.collectionName + "-" + ent.clanId },
                e(
                  "div",
                  {
                    style: {
                      fontSize: "11px",
                      padding: "6px 8px",
                      background: "rgba(245,176,65,0.12)",
                      borderLeft: "3px solid #f5b041",
                      borderRadius: "4px",
                      lineHeight: 1.4,
                      width: "100%"
                    }
                  },
                  e("strong", null, ent.collectionName + " • " + ent.curatorName),
                  e(
                    "div",
                    null,
                    ent.missingAppIds.slice(0, 12).join(", ") +
                    (ent.missingAppIds.length > 12 ? " (+" + (ent.missingAppIds.length - 12) + ")" : "")
                  )
                )
              )
            );
          }
        }
      }

      syncRows.push(
        e(
          PanelSectionRow,
          { key: "btn-toggle-linked-menu" },
          e(
            ButtonItem,
            {
              layout: "below",
              onClick: function () {
                setShowLinkedMenu(!showLinkedMenu);
              }
            },
            (showLinkedMenu ? "▲ " : "▼ ") + tr("Linked", "Vinculadas", "Vinculadas") + " (" + groupedLinkedCollections.length + ")"
          )
        )
      );

      if (showLinkedMenu) {
        if (groupedLinkedCollections.length === 0) {
          syncRows.push(
            e(
              PanelSectionRow,
              { key: "linked-empty" },
              e(
                "div",
                { style: { fontSize: "12px", opacity: 0.75 } },
                t.noLinkedInMenu
              )
            )
          );
        } else {
          for (var lIdx = 0; lIdx < groupedLinkedCollections.length; lIdx++) {
            pushCollectionGroupRows(syncRows, groupedLinkedCollections[lIdx], "synctab");
          }
        }
      }

      advRows.push(
        e(
          PanelSectionRow,
          { key: "btn-toggle-adv" },
          e(
            ButtonItem,
            {
              layout: "below",
              onClick: function () {
                setShowAdvanced(!showAdvanced);
              }
            },
            showAdvanced ? t.hideAdvBtn : t.showAdvBtn
          )
        )
      );

      if (showAdvanced) {
        advRows.push(
          e(
            PanelSectionRow,
            { key: "dd-lang-adv" },
            e(DropdownItem, {
              label: t.languageLabel,
              rgOptions: LANG_OPTIONS,
              selectedOption: language,
              onChange: handleLanguageChange
            })
          ),
          e(
            PanelSectionRow,
            { key: "btn-toggle-regions" },
            e(
              ButtonItem,
              {
                layout: "below",
                onClick: function () {
                  updateUiDraft({ showRegions: !showRegions });
                }
              },
              (showRegions ? "▲ " : "▼ ") + tr("Regions", "Regiões", "Regiones") + " (" + regions.join(", ") + ")"
            )
          )
        );

        if (showRegions) {
          for (var ri = 0; ri < AVAILABLE_REGIONS.length; ri++) {
            (function (regObj) {
              var isChecked = regions.indexOf(regObj.code) !== -1;
              if (ToggleField) {
                advRows.push(
                  e(
                    PanelSectionRow,
                    { key: "reg-tgl-" + regObj.code },
                    e(ToggleField, {
                      label: regObj.label,
                      checked: isChecked,
                      onChange: function (val) {
                        handleToggleRegion(regObj.code, Boolean(val));
                      }
                    })
                  )
                );
              } else {
                advRows.push(
                  e(
                    PanelSectionRow,
                    { key: "reg-btn-" + regObj.code },
                    e(
                      ButtonItem,
                      {
                        layout: "below",
                        onClick: function () {
                          handleToggleRegion(regObj.code, !isChecked);
                        }
                      },
                      (isChecked ? "[✓] " : "[ ] ") + regObj.label
                    )
                  )
                );
              }
            })(AVAILABLE_REGIONS[ri]);
          }
        }

        advRows.push(
          e(
            PanelSectionRow,
            { key: "btn-backup-cloud" },
            e(
              ButtonItem,
              {
                layout: "below",
                disabled: loading,
                onClick: handleBackupCloudStorage
              },
              "💾 " + tr("Backup collections", "Backup das coleções", "Respaldar colecciones")
            )
          ),
          e(
            PanelSectionRow,
            { key: "btn-export-diag" },
            e(
              ButtonItem,
              {
                layout: "below",
                disabled: loading,
                onClick: handleExportDiagnostics
              },
              "📄 " + tr("Export logs", "Exportar logs", "Exportar logs")
            )
          )
        );
      }
    }

    var topStatusBanner = null;
    if (status) {
      topStatusBanner = e(
        "div",
        {
          key: "global-status-top",
          style: {
            padding: "0 12px 6px 12px",
            width: "100%",
            boxSizing: "border-box"
          }
        },
        Focusable && DialogButton
          ? e(
              Focusable,
              {
                "flow-children": "row",
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "6px 8px",
                  background: "rgba(26, 159, 255, 0.12)",
                  borderLeft: "3px solid #1a9fff",
                  borderRadius: "4px"
                }
              },
              e(
                "div",
                {
                  style: {
                    flex: "1 1 0",
                    minWidth: 0,
                    fontSize: "11px",
                    opacity: 0.94,
                    lineHeight: 1.35,
                    wordBreak: "break-word"
                  }
                },
                status
              ),
              makeCompactBtn(
                {
                  disabled: false,
                  style: { width: "26px", flex: "0 0 26px", padding: "3px 0", fontSize: "11px" },
                  onClick: function () {
                    setStatus("");
                  }
                },
                "✕"
              )
            )
          : e(
              "div",
              {
                style: {
                  fontSize: "11px",
                  opacity: 0.94,
                  lineHeight: 1.35,
                  padding: "6px 8px",
                  background: "rgba(26, 159, 255, 0.12)",
                  borderLeft: "3px solid #1a9fff",
                  borderRadius: "4px",
                  width: "100%",
                  boxSizing: "border-box"
                }
              },
              status
            )
      );
    }

    function handleGamepadButtonDown(evt) {
      try {
        var btn = evt && evt.detail ? evt.detail.button : undefined;
        var l1 = GamepadButton && GamepadButton.BUMPER_LEFT !== undefined ? GamepadButton.BUMPER_LEFT : 9;
        var r1 = GamepadButton && GamepadButton.BUMPER_RIGHT !== undefined ? GamepadButton.BUMPER_RIGHT : 10;
        if (btn !== l1 && btn !== r1) return;
        var order = ["create", "collections", "sync"];
        var curIdx = order.indexOf(uiDraftState.activeTab || "create");
        if (curIdx === -1) curIdx = 0;
        var nextIdx = btn === r1 ? (curIdx + 1) % order.length : (curIdx - 1 + order.length) % order.length;
        var nextTab = order[nextIdx];
        if (nextTab === "collections") refreshExistingCollections();
        updateUiDraft({
          activeTab: nextTab,
          confirmUnlinkKey: "",
          deleteColTarget: "",
          deleteCountdown: 0,
          showRenameCol: false
        });
        if (evt && typeof evt.stopPropagation === "function") evt.stopPropagation();
      } catch (_) {}
    }

    var rootComp = Focusable || "div";
    var rootProps = Focusable
      ? {
          style: { width: "100%", boxSizing: "border-box" },
          onButtonDown: handleGamepadButtonDown
        }
      : { style: { width: "100%", boxSizing: "border-box" } };

    return e(
      rootComp,
      rootProps,
      topTabBar,
      topStatusBanner,
      activeTab === "create"
        ? e(PanelSection, { title: tr("Create", "Criar", "Crear") }, createRows)
        : null,
      activeTab === "collections"
        ? e(PanelSection, { title: tr("Collections", "Coleções", "Colecciones") }, colRows)
        : null,
      activeTab === "sync"
        ? e(PanelSection, { title: t.secAutoSync }, syncRows)
        : null,
      activeTab === "sync"
        ? e(PanelSection, null, advRows)
        : null
    );
  }


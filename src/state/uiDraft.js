  var uiDraftState = {
    accountId: "",
    activeTab: "create",
    language: "en",
    regions: ["US", "BR", "DE", "JP"],
    showRegions: false,
    curators: [],
    selectedClanId: "",
    manualInput: "",
    collectionName: "",
    reviewFilter: "all",
    accumulateMode: "union",
    strictPreview: null,
    presets: [],
    presetName: "",
    showPresets: false,
    status: "",
    showAdvanced: false,
    showLinkedMenu: false,
    showColManageLinks: false,
    showMissingAlerts: false,
    confirmUnlinkKey: "",
    expandedGroupKey: "",
    lastSyncSnapshot: null,
    existingCollections: [],
    selectedExistingCol: "",
    colSelectedClanId: "",
    colCuratorInput: "",
    colSearchQuery: "",
    showRenameCol: false,
    renameColInput: "",
    deleteColTarget: "",
    deleteCountdown: 0,
    createStoreFilterMode: "include",
    createStoreFilters: [],
    createStoreFilterScope: "curator_only",
    colStoreFilterMode: "include",
    colStoreFilters: [],
    colStoreFilterScope: "curator_only",
    createStoreFilterCat: "",
    colStoreFilterCat: "",
    showManualInput: false
  };
  var uiListeners = [];

  function updateUiDraft(patch) {
    if (!patch || typeof patch !== "object") return;
    var keys = Object.keys(patch);
    if (keys.length === 0) return;
    var changed = false;
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      if (uiDraftState[k] !== patch[k]) {
        uiDraftState[k] = patch[k];
        changed = true;
      }
    }
    if (!changed) return;
    for (var j = 0; j < uiListeners.length; j++) {
      try {
        uiListeners[j](uiDraftState, patch);
      } catch (_) {}
    }
  }


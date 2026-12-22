  var FOCUS_CSS_ID = "cc-gp-focus-style";
  var FOCUS_CSS_TEXT =
    ".cc-gp-btn{background:rgba(255,255,255,0.12)!important;color:#eef4fa!important;border:1px solid rgba(255,255,255,0.16)!important;transition:background .08s ease,color .08s ease,box-shadow .08s ease;}" +
    ".cc-gp-btn.cc-gp-tab-active{background:rgba(26,159,255,0.34)!important;border-color:#4db5ff!important;color:#ffffff!important;}" +
    ".cc-gp-btn.cc-gp-primary{background:rgba(26,159,255,0.28)!important;}" +
    ".cc-gp-btn.cc-gp-danger{background:rgba(231,76,60,0.26)!important;}" +
    ".cc-gp-btn.cc-gp-success{background:rgba(46,204,113,0.28)!important;}" +
    ".cc-gp-btn.gpfocus,.cc-gp-btn:focus,.cc-gp-btn:focus-visible,.cc-gp-btn.gpfocuswithin{background:#ffffff!important;color:#0e141b!important;border-color:#ffffff!important;box-shadow:0 0 0 2px #1a9fff!important;outline:none!important;}" +
    ".cc-gp-btn.gpfocus *,.cc-gp-btn:focus *,.cc-gp-btn:focus-visible *,.cc-gp-btn.gpfocuswithin *{color:#0e141b!important;}";

  function ensureFocusStylesInjected() {
    try {
      if (typeof document === "undefined" || !document.head) return;
      var existing = document.getElementById(FOCUS_CSS_ID);
      if (!existing) {
        var styleEl = document.createElement("style");
        styleEl.id = FOCUS_CSS_ID;
        styleEl.textContent = FOCUS_CSS_TEXT;
        document.head.appendChild(styleEl);
      }
    } catch (_) {}
  }

  async function syncLinkedCollectionsBatch(serverApi, links, t, onProgress, isCancelled) {
    var totalAdded = 0;
    var updatedLinks = 0;
    var errors = 0;
    var latestLinks = null;
    var activeLinks = (links || []).filter(function (l) {
      return l && l.collectionName && l.curatorInput && l.autoSync !== false;
    });

    // Agrupa por coleção para fazer apenas 1 Save() no collectionStore e 1 escrita no config.json por coleção
    var groups = [];
    var groupMap = {};
    for (var gi = 0; gi < activeLinks.length; gi++) {
      var lk = activeLinks[gi];
      var colName = String(lk.collectionName);
      if (!groupMap[colName]) {
        groupMap[colName] = { collectionName: colName, links: [] };
        groups.push(groupMap[colName]);
      }
      groupMap[colName].links.push(lk);
    }

    var aid = getActiveSteamAccountId();

    for (var gIdx = 0; gIdx < groups.length; gIdx++) {
      if (isCancelled && isCancelled()) break;
      var grp = groups[gIdx];
      var mergedAppIds = [];
      var seen = {};
      var touchEntries = [];

      for (var i = 0; i < grp.links.length; i++) {
        if (isCancelled && isCancelled()) break;
        var link = grp.links[i];

        if (onProgress) {
          onProgress(t.syncingItem(gIdx + 1, groups.length, link.curatorName, grp.collectionName));
        }

        try {
          var rpc = await serverApi.callPluginMethod("fetch_curator_appids", {
            curator_input: link.curatorInput,
            review_filter: link.reviewFilter || "all",
            account_id: aid,
            skip_name_lookup: true
          });

          if (rpc && rpc.success && rpc.result && rpc.result.ok && Array.isArray(rpc.result.appids)) {
            var ids = rpc.result.appids;
            for (var k = 0; k < ids.length; k++) {
              var numId = Number(ids[k]);
              if (numId > 0 && !seen[numId]) {
                seen[numId] = true;
                mergedAppIds.push(numId);
              }
            }
            touchEntries.push({
              clan_id: link.clanId || "",
              current_appids: ids
            });
          } else {
            errors += 1;
          }
        } catch (_) {
          errors += 1;
        }

        if (i + 1 < grp.links.length) {
          await sleep(250);
        }
      }

      if (isCancelled && isCancelled()) break;

      var grpStoreFilters = [];
      var grpStoreFilterScope = "curator_only";
      for (var sfi = 0; sfi < grp.links.length; sfi++) {
        var lsf = grp.links[sfi].storeFilters;
        if (grp.links[sfi].storeFilterScope === "plus_library") {
          grpStoreFilterScope = "plus_library";
        }
        if (Array.isArray(lsf) && lsf.length > 0) {
          for (var sfj = 0; sfj < lsf.length; sfj++) {
            grpStoreFilters = upsertStoreFilterEntry(grpStoreFilters, lsf[sfj].id, lsf[sfj].mode);
          }
        }
      }

      if (mergedAppIds.length > 0 || (grpStoreFilterScope === "plus_library" && grpStoreFilters.length > 0)) {
        try {
          var outcome = await createOrUpdateCollection(
            grp.collectionName,
            mergedAppIds,
            t,
            grpStoreFilters,
            grpStoreFilterScope
          );
          if (outcome.addedCount > 0) {
            totalAdded += outcome.addedCount;
            updatedLinks += 1;
          }
        } catch (_) {
          errors += 1;
        }
      }

      if (touchEntries.length > 0) {
        try {
          var touchRpc = await serverApi.callPluginMethod("touch_linked_sync_batch", {
            collection_name: grp.collectionName,
            entries: touchEntries,
            account_id: aid
          });
          if (touchRpc && touchRpc.success && touchRpc.result && touchRpc.result.ok && touchRpc.result.linked_collections) {
            latestLinks = touchRpc.result.linked_collections;
          }
        } catch (_) {}
      }

      if (gIdx + 1 < groups.length) {
        await sleep(300);
      }
    }

    return {
      totalAdded: totalAdded,
      updatedLinks: updatedLinks,
      activeCount: groups.length,
      errors: errors,
      linkedCollections: latestLinks
    };
  }

  // Persiste o estado da UI no escopo do módulo para sobreviver ao
  // bug de remount do painel do Decky Loader ao abrir/fechar DropdownItem nativo.

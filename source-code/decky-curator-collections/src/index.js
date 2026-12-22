  return function (serverApi) {
    var cancelled = false;

    ensureFocusStylesInjected();

    (async function runStartupAutoSync() {
      try {
        await sleep(20000);
        if (cancelled) return;

        var tries = 0;
        while (
          !cancelled &&
          tries < 30 &&
          (!window.collectionStore ||
            !window.appStore ||
            !window.collectionStore.userCollections)
        ) {
          await sleep(1000);
          tries += 1;
        }
        if (cancelled || !window.collectionStore || !window.appStore) return;

        var rpc = await serverApi.callPluginMethod("get_initial_state", { account_id: getActiveSteamAccountId(), initial_region: getActiveSteamRegion() });
        if (cancelled || !rpc || !rpc.success || !rpc.result || !rpc.result.ok) {
          return;
        }
        var cfg = rpc.result;
        if (!cfg.auto_sync_on_startup) return;
        var links = cfg.linked_collections || [];
        if (links.length === 0) return;

        var t = getStrings(cfg.language);
        var summary = await syncLinkedCollectionsBatch(
          serverApi,
          links,
          t,
          null,
          function () {
            return cancelled;
          }
        );

        if (!cancelled && summary.totalAdded > 0) {
          showToast(
            serverApi,
            t.autoSyncToast(summary.totalAdded, summary.updatedLinks)
          );
        }
      } catch (_) {}
    })();

    return {
      title: e(
        "div",
        { className: staticClasses.Title || "" },
        "Curator Collections v49"
      ),
      content: e(Content, { serverApi: serverApi }),
      icon: e(LayerIcon),
      onDismount: function () {
        cancelled = true;
      }
    };
  };

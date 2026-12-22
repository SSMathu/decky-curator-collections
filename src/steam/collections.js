  function LayerIcon() {
    return e(
      "svg",
      {
        viewBox: "0 0 24 24",
        width: "1em",
        height: "1em",
        fill: "currentColor",
        style: { display: "block" }
      },
      e("path", {
        d: "M12 2L1 8l11 6 11-6-11-6zm0 14.5L3.7 12 1 13.5 12 19.5l11-6L20.3 12 12 16.5zm0 4L3.7 16 1 17.5 12 23.5l11-6L20.3 16 12 20.5z"
      })
    );
  }

  function appendCuratorId(currentText, newId) {
    var id = String(newId || "").trim();
    if (!id) return String(currentText || "");
    var raw = String(currentText || "").trim();
    if (!raw) return id;
    var parts = raw.split(",");
    var cleaned = [];
    var seen = {};
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].trim();
      if (!p) continue;
      if (!seen[p]) {
        seen[p] = true;
        cleaned.push(p);
      }
    }
    if (!seen[id]) {
      cleaned.push(id);
    }
    return cleaned.join(", ");
  }

  function parseCuratorInputs(rawText) {
    var raw = String(rawText || "").trim();
    if (!raw) return [];
    var parts = raw.split(",");
    var out = [];
    var seen = {};
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].trim();
      if (!p || seen[p]) continue;
      seen[p] = true;
      out.push(p);
    }
    return out;
  }

  function normalizeText(str) {
    var s = String(str || "").toLowerCase();
    try {
      return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    } catch (_) {
      return s;
    }
  }

  function filterCuratorsByPrefix(curators, query) {
    var q = normalizeText(query).trim();
    if (!q) return [];
    var starts = [];
    var contains = [];
    for (var i = 0; i < curators.length; i++) {
      var c = curators[i];
      var normName = normalizeText(c.name);
      var normId = String(c.clanId || "");
      if (normName.indexOf(q) === 0 || normId.indexOf(q) === 0) {
        starts.push(c);
      } else if (normName.indexOf(q) > 0) {
        contains.push(c);
      }
    }
    return starts.concat(contains).slice(0, 8);
  }

  function getExistingUserCollections() {
    var collectionStore = window.collectionStore;
    if (!collectionStore || !collectionStore.userCollections) return [];
    var list = [];
    var seen = {};
    var cols = collectionStore.userCollections;
    for (var i = 0; i < cols.length; i++) {
      var c = cols[i];
      if (!c || !c.displayName) continue;
      if (c.bIsDynamic) continue;
      if (seen[c.displayName]) continue;
      seen[c.displayName] = true;
      list.push(c.displayName);
    }
    list.sort(function (a, b) {
      return a.localeCompare(b);
    });
    return list;
  }

  function getCollectionExistingAppIds(collection) {
    var existingSet = new Set();
    if (!collection) return existingSet;

    try {
      if (collection.apps && typeof collection.apps.forEach === "function") {
        collection.apps.forEach(function (val, key) {
          if (typeof key === "number") existingSet.add(key);
          else if (val && typeof val.appid === "number") existingSet.add(val.appid);
        });
      }
    } catch (_) {}

    try {
      if (Array.isArray(collection.allApps)) {
        for (var i = 0; i < collection.allApps.length; i++) {
          var app = collection.allApps[i];
          if (app && typeof app.appid === "number") existingSet.add(app.appid);
        }
      }
    } catch (_) {}

    try {
      if (collection.m_setAddedManually && typeof collection.m_setAddedManually.forEach === "function") {
        collection.m_setAddedManually.forEach(function (id) {
          if (typeof id === "number") existingSet.add(id);
        });
      }
    } catch (_) {}

    return existingSet;
  }

  function getCollectionGameCount(collectionName) {
    try {
      var collectionStore = window.collectionStore;
      if (!collectionStore || !collectionStore.userCollections) return 0;
      var cols = collectionStore.userCollections;
      for (var i = 0; i < cols.length; i++) {
        if (cols[i] && cols[i].displayName === collectionName) {
          return getCollectionExistingAppIds(cols[i]).size;
        }
      }
    } catch (_) {}
    return 0;
  }

  function mergeCuratorAppIdBatches(batches, mode) {
    if (!Array.isArray(batches) || batches.length === 0) return [];
    if (mode === "intersection" && batches.length > 1) {
      var first = batches[0] || [];
      var otherSets = [];
      for (var b = 1; b < batches.length; b++) {
        var s = new Set();
        var arr = batches[b] || [];
        for (var j = 0; j < arr.length; j++) s.add(arr[j]);
        otherSets.push(s);
      }
      var inter = [];
      var seenInter = {};
      for (var i = 0; i < first.length; i++) {
        var id = first[i];
        if (seenInter[id]) continue;
        var inAll = true;
        for (var k = 0; k < otherSets.length; k++) {
          if (!otherSets[k].has(id)) {
            inAll = false;
            break;
          }
        }
        if (inAll) {
          seenInter[id] = true;
          inter.push(id);
        }
      }
      return inter;
    }
    var merged = [];
    var seen = {};
    for (var bi = 0; bi < batches.length; bi++) {
      var batch = batches[bi] || [];
      for (var ii = 0; ii < batch.length; ii++) {
        var aid = batch[ii];
        if (!seen[aid]) {
          seen[aid] = true;
          merged.push(aid);
        }
      }
    }
    return merged;
  }

  function removeCuratorIdFromInput(currentText, idToRemove) {
    var list = parseCuratorInputs(currentText);
    var target = String(idToRemove || "").trim();
    var out = [];
    for (var i = 0; i < list.length; i++) {
      if (String(list[i]).trim() !== target) out.push(list[i]);
    }
    return out.join(", ");
  }

  function moveCuratorIdInInput(currentText, index, delta) {
    var list = parseCuratorInputs(currentText);
    var nextIdx = index + delta;
    if (index < 0 || index >= list.length || nextIdx < 0 || nextIdx >= list.length) {
      return list.join(", ");
    }
    var tmp = list[index];
    list[index] = list[nextIdx];
    list[nextIdx] = tmp;
    return list.join(", ");
  }

  function formatSyncTime(ts, lang) {
    if (!ts || Number(ts) <= 0) {
      return lang === "en" ? "Never synced" : "Nunca sincronizada";
    }
    try {
      var d = new Date(Number(ts) * 1000);
      return d.toLocaleString(lang === "en" ? "en-US" : "pt-BR", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (_) {
      return String(ts);
    }
  }

  function previewIncrementalCollection(collectionName, appIds, t, storeFilters, storeFilterScope) {
    var collectionStore = window.collectionStore;
    if (!collectionStore) {
      throw new Error(t.collectionStoreMissing);
    }
    var resolved = resolveFilteredOwnedApps(appIds, storeFilters, storeFilterScope);
    var ownedIds = resolved.ownedIds;
    var userCollections = collectionStore.userCollections || [];
    var existing = null;
    for (var j = 0; j < userCollections.length; j++) {
      if (userCollections[j] && userCollections[j].displayName === collectionName) {
        existing = userCollections[j];
        break;
      }
    }
    var alreadyIn = existing ? getCollectionExistingAppIds(existing) : new Set();
    var newIds = [];
    var alreadyCount = 0;
    var fromCuratorNew = 0;
    var fromLibraryNew = 0;
    for (var m = 0; m < ownedIds.length; m++) {
      var oid = ownedIds[m];
      if (alreadyIn.has(oid)) {
        alreadyCount += 1;
      } else {
        newIds.push(oid);
        if (resolved.curatorIdSet[oid]) fromCuratorNew += 1;
        else if (resolved.libraryExtraIdSet[oid]) fromLibraryNew += 1;
      }
    }
    return {
      collectionName: collectionName,
      exists: Boolean(existing),
      existingTotal: alreadyIn.size,
      ownedCount: ownedIds.length,
      newCount: newIds.length,
      fromCuratorNew: fromCuratorNew,
      fromLibraryNew: fromLibraryNew,
      alreadyCount: alreadyCount,
      removedCount: 0,
      newAppIds: newIds,
      allOwnedAppIds: ownedIds
    };
  }

  async function removeAppsFromCollection(collectionName, appIds, t) {
    var collectionStore = window.collectionStore;
    if (!collectionStore) throw new Error(t.collectionStoreMissing);
    if (!Array.isArray(appIds) || appIds.length === 0) return 0;

    var userCollections = collectionStore.userCollections || [];
    var existing = null;
    for (var j = 0; j < userCollections.length; j++) {
      if (userCollections[j] && userCollections[j].displayName === collectionName) {
        existing = userCollections[j];
        break;
      }
    }
    if (!existing) return 0;

    var appStore = window.appStore;
    var toRemoveOverviews = [];
    for (var i = 0; i < appIds.length; i++) {
      if (appStore && typeof appStore.GetAppOverviewByAppID === "function") {
        var ov = appStore.GetAppOverviewByAppID(appIds[i]);
        if (ov) toRemoveOverviews.push(ov);
      }
    }

    var removedViaApi = false;
    if (typeof existing.AsDragDropCollection === "function") {
      var dd = existing.AsDragDropCollection();
      if (dd && typeof dd.RemoveApps === "function" && toRemoveOverviews.length > 0) {
        dd.RemoveApps(toRemoveOverviews);
        removedViaApi = true;
      }
    }
    if (!removedViaApi && existing.m_setAddedManually && typeof existing.m_setAddedManually.delete === "function") {
      for (var k = 0; k < appIds.length; k++) {
        existing.m_setAddedManually.delete(appIds[k]);
      }
    }
    if (typeof existing.Save === "function") {
      await existing.Save();
    }
    return appIds.length;
  }

  function findUserCollectionByName(collectionName) {
    var collectionStore = window.collectionStore;
    if (!collectionStore || !collectionStore.userCollections) return null;
    var cols = collectionStore.userCollections;
    for (var i = 0; i < cols.length; i++) {
      if (cols[i] && cols[i].displayName === collectionName) {
        return cols[i];
      }
    }
    return null;
  }

  async function deleteUserCollection(collectionName, t) {
    var collectionStore = window.collectionStore;
    if (!collectionStore) throw new Error(t.collectionStoreMissing);
    var existing = findUserCollectionByName(collectionName);
    if (!existing) throw new Error("Collection not found: " + collectionName);

    var deleted = false;
    if (typeof collectionStore.DeleteCollection === "function" && existing.id) {
      await Promise.resolve(collectionStore.DeleteCollection(existing.id));
      deleted = true;
    } else if (typeof existing.Delete === "function") {
      await Promise.resolve(existing.Delete());
      deleted = true;
    } else if (typeof collectionStore.RemoveCollection === "function" && existing.id) {
      await Promise.resolve(collectionStore.RemoveCollection(existing.id));
      deleted = true;
    }
    if (!deleted) {
      throw new Error("Steam collectionStore delete API not available.");
    }
    return true;
  }

  async function renameUserCollection(oldName, newName, t) {
    var collectionStore = window.collectionStore;
    if (!collectionStore) throw new Error(t.collectionStoreMissing);
    var cleanNew = String(newName || "").trim();
    if (!cleanNew) throw new Error("Empty collection name.");
    if (cleanNew === oldName) return true;

    var existing = findUserCollectionByName(oldName);
    if (!existing) throw new Error("Collection not found: " + oldName);

    var duplicate = findUserCollectionByName(cleanNew);
    if (duplicate) throw new Error("A collection with this name already exists.");

    var renamedDirectly = false;
    try {
      if (typeof existing.SetName === "function") {
        existing.SetName(cleanNew);
        if (typeof existing.Save === "function") await existing.Save();
        if (existing.displayName === cleanNew) renamedDirectly = true;
      }
    } catch (_) {}

    if (!renamedDirectly) {
      try {
        if (typeof collectionStore.RenameCollection === "function" && existing.id) {
          await Promise.resolve(collectionStore.RenameCollection(existing.id, cleanNew));
          if (findUserCollectionByName(cleanNew)) renamedDirectly = true;
        }
      } catch (_) {}
    }

    if (!renamedDirectly) {
      try {
        if (typeof existing.m_strName === "string") {
          existing.m_strName = cleanNew;
          if (typeof existing.Save === "function") await existing.Save();
          if (existing.displayName === cleanNew) renamedDirectly = true;
        }
      } catch (_) {}
    }

    if (!renamedDirectly) {
      // Safe fallback: clone existing appIds into new collection, verify, then delete old
      var existingIds = Array.from(getCollectionExistingAppIds(existing));
      var appStore = window.appStore;
      var overviews = [];
      for (var i = 0; i < existingIds.length; i++) {
        if (appStore && typeof appStore.GetAppOverviewByAppID === "function") {
          var ov = appStore.GetAppOverviewByAppID(existingIds[i]);
          if (ov) overviews.push(ov);
        }
      }
      if (typeof collectionStore.NewUnsavedCollection !== "function") {
        throw new Error("Steam collectionStore rename API not available.");
      }
      var cloned = collectionStore.NewUnsavedCollection(cleanNew, undefined, overviews);
      if (cloned && cloned.m_setAddedManually && overviews.length === 0 && existingIds.length > 0) {
        for (var j = 0; j < existingIds.length; j++) {
          cloned.m_setAddedManually.add(existingIds[j]);
        }
      }
      if (cloned && typeof cloned.Save === "function") {
        await cloned.Save();
      }
      await deleteUserCollection(oldName, t);
    }

    return true;
  }

  async function createOrUpdateCollection(collectionName, appIds, t, storeFilters, storeFilterScope) {
    var collectionStore = window.collectionStore;
    if (!collectionStore) {
      throw new Error(t.collectionStoreMissing);
    }

    var resolved = resolveFilteredOwnedApps(appIds, storeFilters, storeFilterScope);
    var ownedOverviews = resolved.ownedOverviews;
    var ownedIds = resolved.ownedIds;

    if (ownedIds.length === 0) {
      return {
        actionKey: "none",
        ownedCount: 0,
        addedCount: 0,
        addedAppIds: []
      };
    }

    var userCollections = collectionStore.userCollections || [];
    var existing = null;
    for (var j = 0; j < userCollections.length; j++) {
      if (userCollections[j] && userCollections[j].displayName === collectionName) {
        existing = userCollections[j];
        break;
      }
    }

    var collection = existing;
    var actionKey = "updated";
    var newOverviews = ownedOverviews;
    var newIds = ownedIds;

    if (!collection) {
      collection = collectionStore.NewUnsavedCollection(
        collectionName,
        undefined,
        ownedOverviews
      );
      actionKey = "created";
    } else {
      var alreadyIn = getCollectionExistingAppIds(collection);
      if (alreadyIn.size > 0) {
        newOverviews = [];
        newIds = [];
        for (var m = 0; m < ownedIds.length; m++) {
          if (!alreadyIn.has(ownedIds[m])) {
            newIds.push(ownedIds[m]);
            if (ownedOverviews[m]) newOverviews.push(ownedOverviews[m]);
          }
        }
      }
    }

    if (actionKey === "updated" && newIds.length === 0) {
      return {
        actionKey: "uptodate",
        ownedCount: ownedIds.length,
        addedCount: 0,
        addedAppIds: []
      };
    }

    var addedViaApi = false;
    if (typeof collection.AsDragDropCollection === "function") {
      var dd = collection.AsDragDropCollection();
      if (dd && typeof dd.AddApps === "function" && newOverviews.length > 0) {
        dd.AddApps(newOverviews);
        addedViaApi = true;
      }
    }

    if (!addedViaApi && collection.m_setAddedManually && typeof collection.m_setAddedManually.add === "function") {
      for (var k = 0; k < newIds.length; k++) {
        collection.m_setAddedManually.add(newIds[k]);
      }
    }

    if (typeof collection.Save === "function") {
      await collection.Save();
    }

    return {
      actionKey: actionKey,
      ownedCount: ownedIds.length,
      addedCount: newIds.length,
      addedAppIds: newIds.slice()
    };
  }

  function showToast(serverApi, body) {
    try {
      if (
        serverApi &&
        serverApi.toaster &&
        typeof serverApi.toaster.toast === "function"
      ) {
        serverApi.toaster.toast({
          title: "Curator Collections",
          body: body
        });
      }
    } catch (_) {}
  }

  function sleep(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }


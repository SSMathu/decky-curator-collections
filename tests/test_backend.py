"""Unit tests for Curator Collections backend (main.py)."""

from __future__ import annotations

import asyncio
import importlib.util
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def load_main_module():
    spec = importlib.util.spec_from_file_location("cc_main", ROOT / "main.py")
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod


class TestCuratorCollectionsBackend(unittest.TestCase):
    def setUp(self):
        self.tmpdir = tempfile.TemporaryDirectory()
        self.mod = load_main_module()
        self.mod.SETTINGS_DIR = Path(self.tmpdir.name) / "settings"
        self.plugin = self.mod.Plugin()

    def tearDown(self):
        self.tmpdir.cleanup()

    def test_store_filters_and_scope_persistence(self):
        async def run():
            await self.plugin.get_initial_state(account_id="999001")
            res = await self.plugin.link_collection(
                collection_name="Deck RPGs",
                curator_input="42604691",
                curator_name="PS2 Games",
                review_filter="all",
                auto_sync=True,
                store_filters=[
                    {"id": "deck:3", "mode": "include"},
                    {"id": "tag:122", "mode": "include"},
                    {"id": "tag:493", "mode": "exclude"},
                    {"id": "bad:999", "mode": "include"},
                ],
                store_filter_scope="plus_library",
                account_id="999001",
            )
            self.assertTrue(res["ok"])
            lnk = res["linked_collections"][0]
            self.assertEqual(lnk["storeFilterScope"], "plus_library")
            self.assertEqual(
                lnk["storeFilters"],
                [
                    {"id": "deck:3", "mode": "include"},
                    {"id": "tag:122", "mode": "include"},
                    {"id": "tag:493", "mode": "exclude"},
                ],
            )
            state = await self.plugin.get_initial_state(account_id="999001")
            self.assertEqual(state["linked_collections"][0]["storeFilterScope"], "plus_library")

        asyncio.run(run())

    def test_touch_linked_sync_batch_detects_missing(self):
        async def run():
            await self.plugin.get_initial_state(account_id="999002")
            self.mod._upsert_linked_collection("BatchCol", "101", "101", "Cur1", "all", True)
            self.mod._upsert_linked_collection("BatchCol", "102", "102", "Cur2", "all", True)

            r1 = await self.plugin.touch_linked_sync_batch(
                "BatchCol",
                [
                    {"clan_id": "101", "current_appids": [10, 20, 30]},
                    {"clan_id": "102", "current_appids": [40, 50]},
                ],
                account_id="999002",
            )
            self.assertTrue(r1["ok"])
            self.assertEqual(r1["newly_missing"], [])

            r2 = await self.plugin.touch_linked_sync_batch(
                "BatchCol",
                [
                    {"clan_id": "101", "current_appids": [10, 30]},
                    {"clan_id": "102", "current_appids": [40, 50, 60]},
                ],
                account_id="999002",
            )
            self.assertTrue(r2["ok"])
            self.assertEqual(r2["newly_missing"], [20])

        asyncio.run(run())


if __name__ == "__main__":
    unittest.main()

import test from "node:test";
import assert from "node:assert/strict";
import { restoreCheckedIds } from "../src/assets/js/night-shift-checklist.js";

const allowed = ["before-sleep", "during-water", "after-rest"];

test("restores only known unique checklist IDs", () => {
  const saved = JSON.stringify({ version: 1, checked: ["before-sleep", "unknown", "before-sleep", null, 5, "after-rest"] });
  assert.deepEqual(restoreCheckedIds(saved, allowed), ["before-sleep", "after-rest"]);
});

test("ignores corrupt or incompatible storage without throwing", () => {
  for (const saved of [undefined, null, "", "{", "null", "true", "[]", '{"version":2,"checked":["before-sleep"]}', '{"version":1,"checked":"before-sleep"}', '{"checked":["before-sleep"]}']) {
    assert.deepEqual(restoreCheckedIds(saved, allowed), []);
  }
});

test("ignores oversized saved content", () => {
  assert.deepEqual(restoreCheckedIds(JSON.stringify({ version: 1, checked: ["before-sleep"], padding: "x".repeat(2000) }), allowed), []);
});

test("accepts empty saved progress", () => {
  assert.deepEqual(restoreCheckedIds('{"version":1,"checked":[]}', allowed), []);
});

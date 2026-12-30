// Booking ids are stored on the server under the gift's id, so a removed or renamed id silently "loses" its booking.
// This test fails when an id from the snapshot (tests/ids.json) is gone or changed; new ids only produce a warning.
// After adding a gift on purpose, run `node tests/ids.mjs --write` and commit the snapshot.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { items } from "../js/data/items.js";

const idOf = (item) => `${item.cat}/${item.id ?? item.name}`;
const current = items.map(idOf);
const snapshot = JSON.parse(readFileSync(new URL("./ids.json", import.meta.url), "utf8"));

test("ids are unique", () => {
  assert.equal(new Set(current).size, current.length, "two gifts share a booking id");
});

test("no booking id was removed or changed", () => {
  const missing = snapshot.filter((id) => !current.includes(id));
  assert.deepEqual(missing, [], `These ids are gone (a renamed gift needs id: "<old name>" to keep its booking):\n${missing.join("\n")}`);
});

test("new ids are reported", (t) => {
  const added = current.filter((id) => !snapshot.includes(id));
  if (added.length) {
    console.warn(`WARNING: ${added.length} new id(s) are not in tests/ids.json yet. Run: node tests/ids.mjs --write\n  ${added.join("\n  ")}`);
  }
  t.diagnostic(`${added.length} new id(s)`);
});

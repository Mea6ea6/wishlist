// Booking ids of all gifts (cat/(id ?? name)).
//   node tests/ids.mjs           print the ids and the card count as JSON
//   node tests/ids.mjs --write   (re)write tests/ids.json, the snapshot checked by tests/ids.test.mjs
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const file = resolve(args.find((a) => !a.startsWith("--")) || "js/data/items.js");
const { items, categories } = await import(pathToFileURL(file));
const idOf = (item) => `${item.cat}/${item.id ?? item.name}`;
const ids = items.map(idOf);
if (new Set(ids).size !== ids.length) console.error("DUPLICATE IDS!");

if (args.includes("--write")) {
  const snapshot = new URL("./ids.json", import.meta.url);
  writeFileSync(snapshot, JSON.stringify([...ids].sort(), null, 1) + "\n");
  console.log(`tests/ids.json written: ${ids.length} ids`);
} else {
  console.log(JSON.stringify({ count: items.length, categories, ids }, null, 1));
}

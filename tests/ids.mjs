// Prints every booking id (and the card count) so a refactor can be compared with the original list.
// Usage: node tests/ids.mjs [path/to/items.js]   (default: js/data/items.js)
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const file = resolve(process.argv[2] || "js/data/items.js");
const { items, categories } = await import(pathToFileURL(file));
const idOf = (item) => `${item.cat}/${item.id ?? item.name}`;
const ids = items.map(idOf);
if (new Set(ids).size !== ids.length) console.error("DUPLICATE IDS!");
console.log(JSON.stringify({ count: items.length, categories, ids }, null, 1));

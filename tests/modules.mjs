// Static check of js/: every import resolves, there are no import cycles and no unused exports.
// Run: node tests/modules.mjs
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, dirname, resolve, relative } from "node:path";

const root = resolve("js");
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    statSync(path).isDirectory() ? walk(path) : name.endsWith(".js") && files.push(path);
  }
})(root);

const graph = new Map();
const used = new Map(); // file -> Set of imported names
const exported = new Map();
let problems = 0;
const fail = (message) => { console.log("PROBLEM:", message); problems++; };

for (const file of files) {
  const source = readFileSync(file, "utf8");
  graph.set(file, []);
  exported.set(file, [...source.matchAll(/export\s+(?:async\s+)?(?:const|let|function|class)\s+(\w+)/g)].map((m) => m[1]));
  for (const m of source.matchAll(/import\s*\{([^}]*)\}\s*from\s*"([^"]+)"/g)) {
    const target = resolve(dirname(file), m[2]);
    if (!existsSync(target)) { fail(`${relative(root, file)} imports missing ${m[2]}`); continue; }
    graph.get(file).push(target);
    if (!used.has(target)) used.set(target, new Set());
    m[1].split(",").map((s) => s.trim().split(/\s+as\s+/)[0]).filter(Boolean).forEach((n) => used.get(target).add(n));
  }
  for (const m of source.matchAll(/import\s+"([^"]+)"/g)) graph.get(file).push(resolve(dirname(file), m[1]));
}

for (const [file, names] of exported) {
  if (file === join(root, "main.js")) continue;
  for (const name of names) if (!used.get(file)?.has(name)) fail(`unused export ${name} in ${relative(root, file)}`);
}

const state = new Map();
(function visit(file, trail) {
  if (state.get(file) === "done" || !graph.has(file)) return;
  if (state.get(file) === "open") return fail("cycle: " + [...trail, file].map((f) => relative(root, f)).join(" -> "));
  state.set(file, "open");
  graph.get(file).forEach((next) => visit(next, [...trail, file]));
  state.set(file, "done");
})(join(root, "main.js"), []);

console.log(`${files.length} modules checked, ${problems} problems`);
process.exit(problems ? 1 : 0);

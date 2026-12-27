// Contract test for api/book.js with an in-memory stand-in for @vercel/blob.
// Run: node --test tests/api.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, copyFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

// A temporary folder with a fake @vercel/blob next to a copy of the API file
const dir = mkdtempSync(join(tmpdir(), "book-"));
mkdirSync(join(dir, "node_modules/@vercel/blob"), { recursive: true });
writeFileSync(join(dir, "package.json"), '{"type":"module"}');
writeFileSync(join(dir, "node_modules/@vercel/blob/package.json"), '{"name":"@vercel/blob","type":"module","exports":"./index.js"}');
writeFileSync(join(dir, "node_modules/@vercel/blob/index.js"), `
export const store = globalThis.__blobs ??= new Map();
export const failures = globalThis.__fail ??= { list: false };
export async function put(path, body) { if (store.has(path)) throw new Error("exists"); store.set(path, body); }
export async function list({ prefix, limit }) { if (failures.list) throw new Error("down"); return { blobs: [...store.keys()].filter((p) => p.startsWith(prefix)).slice(0, limit).map((pathname) => ({ pathname })) }; }
export async function get(path) { return store.has(path) ? { stream: new Response(store.get(path)).body } : null; }
export async function del(path) { store.delete(path); }
`);
copyFileSync(new URL("../api/book.js", import.meta.url), join(dir, "book.js"));
const api = await import(pathToFileURL(join(dir, "book.js")));

const TOKEN = "t".repeat(36);
const call = (handler, body) => handler(new Request("http://x/api/book", { method: "POST", body: body === undefined ? undefined : JSON.stringify(body) }));
const data = (response) => response.json();

test("CORS headers and OPTIONS", async () => {
  const response = api.OPTIONS();
  assert.equal(response.status, 204);
  assert.equal(response.headers.get("access-control-allow-origin"), "https://mea6ea6.github.io");
  assert.equal(response.headers.get("access-control-allow-methods"), "GET, POST, DELETE");
});

test("book, list, conflict, cancel", async () => {
  assert.deepEqual(await data(await api.GET()), { booked: [] });
  assert.equal((await call(api.POST, { id: "Игры/Catan", token: TOKEN })).status, 200);
  assert.deepEqual(await data(await api.GET()), { booked: ["Игры/Catan"] });
  assert.equal((await call(api.POST, { id: "Игры/Catan", token: "u".repeat(36) })).status, 409);
  assert.equal((await call(api.DELETE, { id: "Игры/Catan", token: "u".repeat(36) })).status, 403);
  assert.equal((await call(api.DELETE, { id: "Игры/Catan", token: TOKEN })).status, 200);
  assert.deepEqual(await data(await api.GET()), { booked: [] });
});

test("blob key is base64url(id), token is stored as sha256", async () => {
  await call(api.POST, { id: "Игры/Азул", token: TOKEN });
  const key = "booked/" + Buffer.from("Игры/Азул").toString("base64url");
  const { createHash } = await import("node:crypto");
  assert.equal(globalThis.__blobs.get(key), createHash("sha256").update(TOKEN).digest("hex"));
  globalThis.__blobs.clear();
});

test("input validation", async () => {
  for (const body of [{}, { id: "", token: TOKEN }, { id: "a".repeat(101), token: TOKEN }, { id: "a", token: "short" }, { id: 5, token: TOKEN }]) {
    assert.equal((await call(api.POST, body)).status, 400);
  }
  assert.equal((await api.POST(new Request("http://x", { method: "POST", body: "not json" }))).status, 400);
});

test("at most 100 bookings", async () => {
  for (let i = 0; i < 100; i++) assert.equal((await call(api.POST, { id: `g/${i}`, token: TOKEN })).status, 200);
  assert.equal((await call(api.POST, { id: "g/extra", token: TOKEN })).status, 429);
  globalThis.__blobs.clear();
});

test("storage errors give a JSON 500 with CORS headers", async () => {
  globalThis.__fail.list = true;
  const response = await api.GET();
  globalThis.__fail.list = false;
  assert.equal(response.status, 500);
  assert.equal(response.headers.get("access-control-allow-origin"), "https://mea6ea6.github.io");
});

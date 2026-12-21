// Мини-бэкенд бронирования. Работает на Vercel.
// Одна бронь = один файл в хранилище Vercel Blob. Имён и других данных о людях тут нет.
import { put, list, get, del } from "@vercel/blob";
import { createHash } from "node:crypto";

// Which site may call this API. Set ALLOWED_ORIGIN in the Vercel project settings
// (for example https://your-name.github.io); the default is the original site.
const headers = {
  "Access-Control-Allow-Origin": process.env.ALLOWED_ORIGIN || "https://mea6ea6.github.io",
  "Access-Control-Allow-Methods": "GET, POST, DELETE",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store",
};
const reply = (data, status = 200) => Response.json(data, { status, headers });

const path = (id) => `booked/${Buffer.from(id).toString("base64url")}`;
const hash = (text) => createHash("sha256").update(text).digest("hex");

async function bookedIds() {
  const { blobs } = await list({ prefix: "booked/", limit: 200 });
  return blobs.map((b) => Buffer.from(b.pathname.slice("booked/".length), "base64url").toString());
}

// Берём из запроса id подарка и секретный ключ того, кто бронирует
async function read(request) {
  try {
    const { id, token } = await request.json();
    const ok = typeof id === "string" && id.length > 0 && id.length <= 100 &&
               typeof token === "string" && token.length >= 16 && token.length <= 100;
    return ok ? { id, token } : null;
  } catch {
    return null;
  }
}

export function OPTIONS() {
  return new Response(null, { status: 204, headers });
}

// Список занятых подарков
export async function GET() {
  return reply({ booked: await bookedIds() });
}

// Забронировать
export async function POST(request) {
  const data = await read(request);
  if (!data) return reply({ error: "bad request" }, 400);
  if ((await bookedIds()).length >= 100) return reply({ error: "too many" }, 429);
  try {
    // Без allowOverwrite второй человек не сможет записать тот же файл
    await put(path(data.id), hash(data.token), { access: "private", contentType: "text/plain" });
  } catch (error) {
    if ((await bookedIds()).includes(data.id)) return reply({ error: "taken" }, 409);
    throw error;
  }
  return reply({ ok: true });
}

// Отменить бронь может только тот, у кого есть тот же ключ
export async function DELETE(request) {
  const data = await read(request);
  if (!data) return reply({ error: "bad request" }, 400);
  const file = await get(path(data.id), { access: "private", useCache: false });
  if (!file) return reply({ ok: true });
  if ((await new Response(file.stream).text()) !== hash(data.token)) return reply({ error: "not yours" }, 403);
  await del(path(data.id));
  return reply({ ok: true });
}

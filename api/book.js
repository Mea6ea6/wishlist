// Booking backend, runs on Vercel.
// One booking = one file in Vercel Blob storage. No names or other personal data are stored.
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

const MAX_BOOKINGS = 100;           // at most this many gifts can be booked
const LIST_LIMIT = 200;             // how many blobs one listing asks for (more than the cap)
const MAX_ID_LENGTH = 100;
const MIN_TOKEN_LENGTH = 16;        // the browser sends crypto.randomUUID() (36 characters)
const MAX_TOKEN_LENGTH = 100;
const PREFIX = "booked/";

const path = (id) => `${PREFIX}${Buffer.from(id).toString("base64url")}`;
const hash = (text) => createHash("sha256").update(text).digest("hex");

async function bookedIds() {
  const { blobs } = await list({ prefix: PREFIX, limit: LIST_LIMIT });
  return blobs.map((b) => Buffer.from(b.pathname.slice(PREFIX.length), "base64url").toString());
}

// Takes the gift id and the secret key of the person who books from the request
async function read(request) {
  try {
    const { id, token } = await request.json();
    const ok = typeof id === "string" && id.length > 0 && id.length <= MAX_ID_LENGTH &&
               typeof token === "string" && token.length >= MIN_TOKEN_LENGTH && token.length <= MAX_TOKEN_LENGTH;
    return ok ? { id, token } : null;
  } catch {
    return null;
  }
}

// An unexpected error still answers with JSON and the CORS headers, so the browser sees a normal 500
// instead of a CORS failure (the site treats both the same way: «booking is unavailable»)
const guard = (handler) => async (request) => {
  try {
    return await handler(request);
  } catch (error) {
    console.error(error);
    return reply({ error: "server error" }, 500);
  }
};

export function OPTIONS() {
  return new Response(null, { status: 204, headers });
}

// List of booked gifts
export const GET = guard(async () => reply({ booked: await bookedIds() }));

// Book a gift
export const POST = guard(async (request) => {
  const data = await read(request);
  if (!data) return reply({ error: "bad request" }, 400);
  if ((await bookedIds()).length >= MAX_BOOKINGS) return reply({ error: "too many" }, 429);
  try {
    // Without allowOverwrite a second person cannot write the same file
    await put(path(data.id), hash(data.token), { access: "private", contentType: "text/plain" });
  } catch (error) {
    if ((await bookedIds()).includes(data.id)) return reply({ error: "taken" }, 409);
    throw error;
  }
  return reply({ ok: true });
});

// Only the one who has the same key can cancel a booking
export const DELETE = guard(async (request) => {
  const data = await read(request);
  if (!data) return reply({ error: "bad request" }, 400);
  const file = await get(path(data.id), { access: "private", useCache: false });
  if (!file) return reply({ ok: true });
  if ((await new Response(file.stream).text()) !== hash(data.token)) return reply({ error: "not yours" }, 403);
  await del(path(data.id));
  return reply({ ok: true });
});

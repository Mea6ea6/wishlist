// The only place that talks to the booking backend (api/book.js).
import { apiUrl } from "../../config.js";

export const bookingEnabled = Boolean(apiUrl);

// GET lists booked ids; POST books and DELETE cancels (body `{ id, token }`).
// Returns `{ status, data }`, or null when the backend is unreachable.
export async function request(method, id, token) {
  try {
    const response = await fetch(apiUrl, {
      method,
      headers: { "Content-Type": "application/json" },
      body: method === "GET" ? undefined : JSON.stringify({ id, token }),
    });
    return { status: response.status, data: await response.json().catch(() => ({})) };
  } catch {
    return null;
  }
}

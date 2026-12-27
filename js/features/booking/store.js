// Booking state of every gift. Other modules listen to the "bookings" event on document to redraw themselves.
import { load, save } from "../../core/storage.js";
import { bookingEnabled, request } from "./api.js";

export const BOOKINGS_EVENT = "bookings";
export const STATE = { FREE: "free", MINE: "mine", TAKEN: "taken" };

// Secret key of this browser: only it can remove its own bookings
let token = load("token");
if (!token) { token = crypto.randomUUID(); save("token", token); }

let mine = JSON.parse(load("mine") || "[]"); // booked by me
let booked = new Set();                      // booked by anyone
let online = false;                          // does the backend answer

export const isOnline = () => online;

export const stateOf = (id) => (!booked.has(id) ? STATE.FREE : mine.includes(id) ? STATE.MINE : STATE.TAKEN);

const changed = (detail = {}) => document.dispatchEvent(new CustomEvent(BOOKINGS_EVENT, { detail }));
export const onBookingsChange = (listener) => document.addEventListener(BOOKINGS_EVENT, listener);

// Find out what is already taken
export async function loadBooked() {
  if (!bookingEnabled) return;
  const answer = await request("GET");
  online = answer?.status === 200;
  if (!online) return;
  booked = new Set(answer.data.booked);
  changed({ loaded: true });
}

// Book the gift, or cancel my booking. Returns true on success.
// On failure (someone was faster, or the connection dropped) the list is refreshed.
export async function toggleBooking(id) {
  const cancel = stateOf(id) === STATE.MINE;
  const answer = await request(cancel ? "DELETE" : "POST", id, token);
  const ok = answer?.status === 200;
  if (ok) {
    if (cancel) { booked.delete(id); mine = mine.filter((x) => x !== id); }
    else { booked.add(id); mine.push(id); }
    save("mine", JSON.stringify(mine));
  } else {
    await loadBooked();
  }
  changed();
  return ok;
}

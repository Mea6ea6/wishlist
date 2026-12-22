// Booking: talks to the small backend in /api and keeps the state of every gift.
// Other modules listen to the "bookings" event on document to redraw themselves.
import { apiUrl } from "./config.js";
import { load, save } from "./utils.js";

// Booking id of a gift: `category/id`, where id falls back to the name. Changing it would "lose" the booking,
// so when a booked gift is renamed, keep its old name in the optional `id` field.
export const idOf = (item) => `${item.cat}/${item.id ?? item.name}`;

// Secret key of this browser: only it can remove its own bookings
let token = load("token");
if (!token) { token = crypto.randomUUID(); save("token", token); }

let mine = JSON.parse(load("mine") || "[]"); // booked by me
let booked = new Set();                      // booked by anyone
export let online = false;                   // does the backend answer

export const stateOf = (id) => (!booked.has(id) ? "free" : mine.includes(id) ? "mine" : "taken");

const changed = (detail = {}) => document.dispatchEvent(new CustomEvent("bookings", { detail }));

// Request to the backend. Returns the answer, or null when the backend is unreachable.
async function api(method, id) {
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

// Find out what is already taken
export async function loadBooked() {
  if (!apiUrl) return;
  const answer = await api("GET");
  online = answer?.status === 200;
  if (!online) return;
  booked = new Set(answer.data.booked);
  changed({ loaded: true });
}

// The booking block inside a popup
export function bookHtml(id) {
  if (!apiUrl || !online) return `<p class="hint">${apiUrl ? "Бронь сейчас недоступна, загляни позже." : ""}</p>`;
  const state = stateOf(id);
  if (state === "taken") return `<button class="book" disabled>Уже забронировано</button>`;
  return `<button class="book primary">${state === "mine" ? "Снять мою бронь" : "Забронировать"}</button>`;
}

async function toggleBook(id, box) {
  const button = box.querySelector(".book");
  button.disabled = true;
  button.textContent = "Секунду…";
  const cancel = stateOf(id) === "mine";
  const answer = await api(cancel ? "DELETE" : "POST", id);
  if (answer?.status === 200) {
    if (cancel) { booked.delete(id); mine = mine.filter((x) => x !== id); }
    else { booked.add(id); mine.push(id); }
    save("mine", JSON.stringify(mine));
  } else {
    await loadBooked(); // someone was faster or the connection dropped: refresh the picture
  }
  changed();
  box.innerHTML = bookHtml(id);
  if (answer?.status !== 200) box.insertAdjacentHTML("beforeend", `<p class="hint">Не получилось. Попробуй ещё раз.</p>`);
  bindBook(id, box);
}

export function bindBook(id, box) {
  const button = box.querySelector(".book.primary");
  if (button) button.onclick = () => toggleBook(id, box);
}

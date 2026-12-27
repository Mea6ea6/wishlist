// The booking block inside a popup: the button and the hint under it.
import { html } from "../../core/dom.js";
import { bookingEnabled } from "./api.js";
import { STATE, isOnline, stateOf, toggleBooking } from "./store.js";

const TEXT = {
  offline: "Бронь сейчас недоступна, загляни позже.",
  taken: "Уже забронировано",
  cancel: "Снять мою бронь",
  book: "Забронировать",
  busy: "Секунду…",
  failed: "Не получилось. Попробуй ещё раз.",
};

function buttonHtml(id) {
  if (!bookingEnabled || !isOnline()) return html`<p class="hint">${bookingEnabled ? TEXT.offline : ""}</p>`;
  const state = stateOf(id);
  if (state === STATE.TAKEN) return html`<button class="book" disabled>${TEXT.taken}</button>`;
  return html`<button class="book primary">${state === STATE.MINE ? TEXT.cancel : TEXT.book}</button>`;
}

// Draws the block for the gift `id` into `box`; `failed` adds the error hint
export function renderBookBox(box, id, failed = false) {
  box.innerHTML = buttonHtml(id);
  if (failed) box.insertAdjacentHTML("beforeend", html`<p class="hint">${TEXT.failed}</p>`);
  const button = box.querySelector(".book.primary");
  if (button) button.onclick = () => toggle(id, box);
}

async function toggle(id, box) {
  const button = box.querySelector(".book");
  button.disabled = true;
  button.textContent = TEXT.busy;
  const ok = await toggleBooking(id);
  renderBookBox(box, id, !ok);
}

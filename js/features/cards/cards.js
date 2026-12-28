// Cards: draw the list for the chosen filter and mark booked ones.
import { items } from "../../data/items.js";
import { idOf } from "../../data/itemId.js";
import { $, html } from "../../core/dom.js";
import { STATE, stateOf, onBookingsChange } from "../booking/store.js";
import { isShown, usesBookings } from "../filters/filterState.js";
import { sortItems, sortsByBooking } from "../sort/sortState.js";
import { pictureHtml, tagsHtml, starHtml } from "../../ui/itemMarkup.js";
import { hasOpenDialog } from "../../ui/dialog.js";
import { openPopup } from "../popup/itemPopup.js";

const LABELS = { [STATE.TAKEN]: "Забронировано", [STATE.MINE]: "Вы забронировали" };

const cards = $("#cards");

export function showCards() {
  cards.innerHTML = "";
  const shown = sortItems(items.filter(isShown));
  if (!shown.length) cards.innerHTML = html`<p class="empty">Здесь пока ничего нет</p>`;
  shown.forEach((item) => {
    const card = document.createElement("button");
    card.className = "card";
    card.dataset.id = idOf(item);
    card.innerHTML = html`
      <span class="state"></span>
      <span class="head">${pictureHtml(item)}<b>${starHtml(item)}${item.name}</b></span>
      <span class="about">${item.about}</span>
      ${tagsHtml(item)}`;
    card.onclick = () => openPopup(item, card);
    cards.append(card);
  });
  markCards();
}

// Labels on cards: «Забронировано» or «Вы забронировали»
function markCards() {
  cards.querySelectorAll(".card").forEach((card) => {
    const state = stateOf(card.dataset.id);
    card.classList.toggle("booked", state !== STATE.FREE);
    card.querySelector(".state").textContent = LABELS[state] ?? "";
  });
}

// After a popup closes: a booking may have changed, so a booking filter or the «free first» order needs a fresh list
export const refreshCards = () => (usesBookings() || sortsByBooking() ? showCards() : markCards());

// Bookings loaded or changed: while a popup is open only the labels are updated
export const setupCards = () => onBookingsChange(() => (hasOpenDialog() ? markCards() : showCards()));

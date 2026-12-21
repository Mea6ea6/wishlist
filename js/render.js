// Cards: draw the list for the chosen filter and mark booked ones.
import { items } from "./data/items.js";
import { idOf, stateOf } from "./booking.js";
import { isShown, usesBookings, getCurrent } from "./filters.js";
import { picture, tagsHtml, star } from "./cardHtml.js";
import { openPopup } from "./itemPopup.js";
import { $ } from "./utils.js";

const cards = $("#cards");

export function showCards() {
  cards.innerHTML = "";
  const shown = items.filter(isShown);
  if (!shown.length) cards.innerHTML = `<p class="empty">Здесь пока ничего нет</p>`;
  shown.forEach((item) => {
    const card = document.createElement("button");
    card.className = "card";
    card.dataset.id = idOf(item);
    card.innerHTML = `
      <span class="state"></span>
      <span class="head">${picture(item)}<b>${star(item)}${item.name}</b></span>
      <span class="about">${item.about}</span>
      ${tagsHtml(item)}`;
    card.onclick = () => openPopup(item, card);
    cards.append(card);
  });
  markCards();
}

// Labels on cards: «Забронировано» or «Вы забронировали»
export function markCards() {
  cards.querySelectorAll(".card").forEach((card) => {
    const state = stateOf(card.dataset.id);
    card.classList.toggle("booked", state !== "free");
    card.querySelector(".state").textContent =
      state === "taken" ? "Забронировано" : state === "mine" ? "Вы забронировали" : "";
  });
}

// After a popup closes: a booking may have changed, so a booking filter needs a fresh list
export const refreshCards = () => (usesBookings() ? showCards() : markCards());

// Bookings loaded or changed: while a popup is open only the labels are updated
document.addEventListener("bookings", () => (document.querySelector("dialog[open]") ? markCards() : showCards()));

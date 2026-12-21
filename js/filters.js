// Filter buttons: all, most wanted, categories and (when the backend answers) bookings.
import { items, categories } from "./data/items.js";
import { stateOf, idOf } from "./booking.js";
import { calm, $ } from "./utils.js";

const filters = $("#filters");
const filtersBox = $("#filtersBox");

export const ALL = "Всё";
let current = ALL;
export const getCurrent = () => current;

// Filters that look at the gift itself, and filters that look at its booking
const itemFilters = { "★ Очень жду": (item) => item.top };
const bookingFilters = {
  "Забронированные": (id) => stateOf(id) !== "free",
  "Не забронированные": (id) => stateOf(id) === "free",
  "Мои брони": (id) => stateOf(id) === "mine",
};

export const usesBookings = () => Boolean(bookingFilters[current]);

export const isShown = (item) => {
  if (itemFilters[current]) return itemFilters[current](item);
  if (bookingFilters[current]) return bookingFilters[current](idOf(item));
  return current === ALL || item.cat === current;
};

// onSelect(label) is called when a button is pressed
export function setupFilters(onSelect) {
  const pill = document.createElement("span");
  pill.className = "pill";
  filters.append(pill);

  const addFilter = (label) => {
    const button = document.createElement("button");
    button.textContent = label;
    button.onclick = () => {
      const old = filters.querySelector(".active");
      old.classList.remove("active");
      button.classList.add("active");
      movePill(old, button);
      current = label;
      onSelect(label);
      // Scroll the row so the chosen button is in the middle
      filters.scrollTo({ left: button.offsetLeft - (filters.clientWidth - button.offsetWidth) / 2, behavior: "smooth" });
    };
    filters.append(button);
  };

  // A drop under the chosen button; when there is an old button, the drop flows from it
  function movePill(from, to) {
    const place = (el) => ({ left: `${el.offsetLeft}px`, width: `${el.offsetWidth}px` });
    Object.assign(pill.style, place(to));
    if (!from || calm) return;
    const left = Math.min(from.offsetLeft, to.offsetLeft);
    const right = Math.max(from.offsetLeft + from.offsetWidth, to.offsetLeft + to.offsetWidth);
    pill.animate([
      { ...place(from), transform: "scaleY(1)" },
      { left: `${left}px`, width: `${right - left}px`, transform: "scaleY(.7)", offset: .4 },
      { ...place(to), transform: "scaleY(1.12)", offset: .8 },
      { ...place(to), transform: "scaleY(1)" },
    ], { duration: 500, easing: "ease-in-out" });
  }

  // Edge shadows only on the side where there is more to scroll
  const showEdges = () => {
    filtersBox.classList.toggle("more-left", filters.scrollLeft > 2);
    filtersBox.classList.toggle("more-right", filters.scrollLeft < filters.scrollWidth - filters.clientWidth - 2);
  };
  filters.addEventListener("scroll", showEdges);

  const refresh = () => {
    movePill(null, filters.querySelector(".active"));
    showEdges();
  };

  // Order: all, categories, most wanted, then booking filters (added when the backend answers)
  const used = Object.keys(categories).filter((cat) => items.some((i) => i.cat === cat));
  const labels = [ALL, ...used, ...(items.some((i) => i.top) ? Object.keys(itemFilters) : [])];
  labels.forEach(addFilter);
  filters.querySelector("button").classList.add("active");
  window.addEventListener("resize", refresh);
  document.fonts.ready.then(refresh); // the font changes button widths after it loads
  refresh();

  // Booking filters are added once, when the backend has answered
  document.addEventListener("bookings", (event) => {
    if (!event.detail.loaded || filters.dataset.booking) return;
    filters.dataset.booking = "1";
    Object.keys(bookingFilters).forEach(addFilter);
    showEdges();
  });
}

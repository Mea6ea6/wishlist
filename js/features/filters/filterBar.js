// Filter buttons: all, categories, priority and (when the backend answers) bookings.
import { items, categories } from "../../data/items.js";
import { $ } from "../../core/dom.js";
import { onBookingsChange } from "../booking/store.js";
import { ALL, setCurrent, itemFilters, bookingFilters } from "./filterState.js";
import { createPill } from "../../ui/pill.js";

const EDGE_GAP = 2; // px of scroll that do not count as "more to scroll"

// onSelect(label) is called when a button is pressed
export function setupFilters(onSelect) {
  const filters = $("#filters");
  const filtersBox = $("#filtersBox");
  const movePill = createPill(filters);

  const addFilter = (label) => {
    const button = document.createElement("button");
    button.textContent = label;
    button.setAttribute("aria-pressed", "false");
    button.onclick = () => {
      const old = filters.querySelector(".active");
      old.classList.remove("active");
      old.setAttribute("aria-pressed", "false");
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      movePill(old, button);
      setCurrent(label);
      onSelect(label);
      // Scroll the row so the chosen button is in the middle
      filters.scrollTo({ left: button.offsetLeft - (filters.clientWidth - button.offsetWidth) / 2, behavior: "smooth" });
    };
    filters.append(button);
  };

  // Edge shadows only on the side where there is more to scroll
  const showEdges = () => {
    filtersBox.classList.toggle("more-left", filters.scrollLeft > EDGE_GAP);
    filtersBox.classList.toggle("more-right", filters.scrollLeft < filters.scrollWidth - filters.clientWidth - EDGE_GAP);
  };
  filters.addEventListener("scroll", showEdges);

  const refresh = () => {
    movePill(null, filters.querySelector(".active"));
    showEdges();
  };

  // Order: all, categories, priority, then booking filters (added when the backend answers)
  const used = Object.keys(categories).filter((cat) => items.some((i) => i.cat === cat));
  const labels = [ALL, ...used, ...(items.some((i) => i.top) ? Object.keys(itemFilters) : [])];
  labels.forEach(addFilter);
  const first = filters.querySelector("button");
  first.classList.add("active");
  first.setAttribute("aria-pressed", "true");
  window.addEventListener("resize", refresh);
  document.fonts.ready.then(refresh); // the font changes button widths after it loads
  refresh();

  // Booking filters are added once, when the backend has answered
  let bookingAdded = false;
  onBookingsChange((event) => {
    if (!event.detail.loaded || bookingAdded) return;
    bookingAdded = true;
    Object.keys(bookingFilters).forEach(addFilter);
    showEdges();
  });
}

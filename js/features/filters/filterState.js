// Which filter is chosen and which gifts it lets through.
import { STATE, stateOf } from "../booking/store.js";
import { idOf } from "../../data/itemId.js";

export const ALL = "Всё";
let current = ALL;
export const setCurrent = (label) => { current = label; };

// Filters that look at the gift itself, and filters that look at its booking
export const itemFilters = { "★ В приоритете": (item) => item.top };
export const bookingFilters = {
  "Забронированные": (id) => stateOf(id) !== STATE.FREE,
  "Не забронированные": (id) => stateOf(id) === STATE.FREE,
  "Мои брони": (id) => stateOf(id) === STATE.MINE,
};

export const usesBookings = () => Boolean(bookingFilters[current]);

export const isShown = (item) => {
  if (itemFilters[current]) return itemFilters[current](item);
  if (bookingFilters[current]) return bookingFilters[current](idOf(item));
  return current === ALL || item.cat === current;
};

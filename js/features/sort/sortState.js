// How the cards are ordered. The list in data/items.js is already alphabetical, so "alpha" keeps it as it is.
import { idOf } from "../../data/itemId.js";
import { STATE, stateOf } from "../booking/store.js";

export const SORTS = { alpha: "По алфавиту", free: "Сначала свободные" };

let current = "alpha";
export const setSort = (key) => { current = key; };
export const sortsByBooking = () => current === "free";

// Free gifts first, then booked ones; the order inside each group stays alphabetical (the sort is stable)
export const sortItems = (list) =>
  current === "free"
    ? [...list.filter((i) => stateOf(idOf(i)) === STATE.FREE), ...list.filter((i) => stateOf(idOf(i)) !== STATE.FREE)]
    : list;

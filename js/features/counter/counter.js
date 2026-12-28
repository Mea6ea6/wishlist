// «Забронировано N из M»: N comes from the backend, M is the number of gifts. A dash stands for "not known".
import { items } from "../../data/items.js";
import { idOf } from "../../data/itemId.js";
import { $ } from "../../core/dom.js";
import { bookingEnabled } from "../booking/api.js";
import { STATE, isOnline, onBookingsChange, stateOf } from "../booking/store.js";

export function setupCounter() {
  const counter = $("#counter");
  if (!bookingEnabled) { counter.hidden = true; return; } // booking is switched off: nothing to count
  const show = () => {
    const booked = isOnline() ? items.filter((item) => stateOf(idOf(item)) !== STATE.FREE).length : "—";
    counter.textContent = `Забронировано ${booked} из ${items.length}`;
  };
  onBookingsChange(show);
  show();
}

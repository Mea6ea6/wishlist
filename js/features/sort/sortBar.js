// The two sort buttons next to the counter. They look and move like the filter chips (same moving drop).
import { $ } from "../../core/dom.js";
import { createPill } from "../../ui/pill.js";
import { isOnline, onBookingsChange } from "../booking/store.js";
import { SORTS, setSort } from "./sortState.js";

// onChange() is called after the order was changed
export function setupSort(onChange) {
  const bar = $("#sort");
  const movePill = createPill(bar);
  const buttons = {};

  const choose = (key) => {
    const old = bar.querySelector(".active");
    old.classList.remove("active");
    old.setAttribute("aria-pressed", "false");
    buttons[key].classList.add("active");
    buttons[key].setAttribute("aria-pressed", "true");
    movePill(old, buttons[key]);
    setSort(key);
    onChange();
  };

  for (const [key, label] of Object.entries(SORTS)) {
    const button = document.createElement("button");
    button.textContent = label;
    button.setAttribute("aria-pressed", "false");
    button.onclick = () => choose(key);
    buttons[key] = button;
    bar.append(button);
  }
  buttons.alpha.classList.add("active");
  buttons.alpha.setAttribute("aria-pressed", "true");

  // Booked gifts are known only when the backend answers, so "free first" waits for it
  buttons.free.disabled = true;
  onBookingsChange(() => { buttons.free.disabled = !isOnline(); });

  const refresh = () => movePill(null, bar.querySelector(".active"));
  window.addEventListener("resize", refresh);
  document.fonts.ready.then(refresh); // the font changes button widths after it loads
  refresh();
}

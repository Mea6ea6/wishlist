// The drop under the chosen filter button; when there is an old button, the drop flows from it.
import { calm } from "../../core/motion.js";

const FLOW_MS = 500;

export function createPill(container) {
  const pill = document.createElement("span");
  pill.className = "pill";
  container.append(pill);

  const place = (el) => ({ left: `${el.offsetLeft}px`, width: `${el.offsetWidth}px` });

  // `from` may be null: then the drop just jumps under `to`
  return function movePill(from, to) {
    Object.assign(pill.style, place(to));
    if (!from || calm) return;
    const left = Math.min(from.offsetLeft, to.offsetLeft);
    const right = Math.max(from.offsetLeft + from.offsetWidth, to.offsetLeft + to.offsetWidth);
    pill.animate([
      { ...place(from), transform: "scaleY(1)" },
      { left: `${left}px`, width: `${right - left}px`, transform: "scaleY(.7)", offset: .4 },
      { ...place(to), transform: "scaleY(1.12)", offset: .8 },
      { ...place(to), transform: "scaleY(1)" },
    ], { duration: FLOW_MS, easing: "ease-in-out" });
  };
}

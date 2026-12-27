// All popups fly the same way: out of the element that was tapped, with a 3D tilt.
// To make a new popup: add <dialog>, call setupDialog(dialog) once
// and open it with openDialog(dialog, element_it_flies_from).
import { calm } from "../core/motion.js";
import { tilt, startSensorTilt, stopSensorTilt } from "./tilt.js";

const OPEN_MS = 450;
const CLOSE_MS = 250;

let active = null; // the dialog that is open right now
export const hasOpenDialog = () => active !== null;

// From the source to the centre, or back when back = true
function fly(dialog, back) {
  if (calm) return null;
  const from = dialog.source.getBoundingClientRect();
  const to = dialog.getBoundingClientRect();
  const inSource = {
    translate: `${from.left + from.width / 2 - to.left - to.width / 2}px ${from.top + from.height / 2 - to.top - to.height / 2}px`,
    scale: `${from.width / to.width} ${from.height / to.height}`, // exactly the size of the source
    opacity: 1,
  };
  const inCenter = { translate: "0px 0px", scale: "1 1", opacity: 1 };
  return dialog.animate(back ? [inCenter, inSource] : [inSource, inCenter], {
    duration: back ? CLOSE_MS : OPEN_MS,
    easing: back ? "ease-in" : "cubic-bezier(.2, 1.2, .35, 1)", // overshoots a little and settles
    fill: back ? "forwards" : "none",
  });
}

export function openDialog(dialog, source) {
  active = dialog;
  startSensorTilt(dialog);
  dialog.source = source;
  dialog.sourceHadFocus = document.activeElement === source;
  dialog.showModal();
  fly(dialog, false);
  // The card disappears from the list and leaves an empty place; buttons stay where they are
  if (source.classList.contains("card")) source.style.visibility = "hidden";
}

function closeDialog(dialog) {
  dialog.classList.add("closing"); // the dimmed background starts to fade
  const animation = fly(dialog, true);
  if (!animation) return dialog.close();
  animation.onfinish = () => {
    dialog.close();
    animation.cancel();
  };
}

// onClose runs after the popup is closed and the card is back in place
export function setupDialog(dialog, { onClose } = {}) {
  dialog.addEventListener("close", () => {
    active = null;
    dialog.classList.remove("closing");
    if (dialog.source) {
      dialog.source.style.visibility = "";
      // A hidden card cannot keep the focus, so give it back to keyboard users
      if (dialog.sourceHadFocus) dialog.source.focus({ preventScroll: true });
    }
    tilt(dialog, 0, 0);
    stopSensorTilt();
    onClose?.();
  });
  // Esc also closes with the animation
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeDialog(dialog);
  });
  // A click outside the popup or on the cross closes it
  dialog.addEventListener("click", (event) => {
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right ||
                    event.clientY < box.top || event.clientY > box.bottom;
    if ((event.target === dialog && outside) || event.target.closest(".x")) closeDialog(dialog);
  });
  // Finger or mouse: the further from the centre, the stronger the tilt
  dialog.addEventListener("pointermove", (event) => {
    const box = dialog.getBoundingClientRect();
    tilt(dialog, (event.clientX - box.left) / box.width * 2 - 1,
                 (event.clientY - box.top) / box.height * 2 - 1);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach((name) =>
    dialog.addEventListener(name, () => tilt(dialog, 0, 0)));
}

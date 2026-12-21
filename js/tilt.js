// 3D tilt of popups: by finger or mouse, and by the phone's motion sensors.
import { calm } from "./utils.js";

let start = null; // how the phone was held when the popup opened

// x and y are numbers from -1 to 1
export function tilt(dialog, x, y) {
  if (calm) return;
  const limit = (n) => Math.max(-1, Math.min(1, n));
  dialog.style.setProperty("--x", limit(x));
  dialog.style.setProperty("--y", limit(y));
}

// Phone tilt, compared with the position at the moment of opening
export function onTilt(event) {
  const dialog = document.querySelector("dialog[open]");
  if (!dialog || event.gamma === null) return;
  start = start || { beta: event.beta, gamma: event.gamma };
  tilt(dialog, (event.gamma - start.gamma) / 20, (event.beta - start.beta) / 20);
}

// iPhone gives motion sensors only with permission and only after a tap
export function askMotion() {
  start = null;
  if (!calm) window.DeviceOrientationEvent?.requestPermission?.().catch(() => {});
}

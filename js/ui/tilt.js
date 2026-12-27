// 3D tilt of popups: by finger or mouse, and by the phone's motion sensors.
import { calm } from "../core/motion.js";

const SENSOR_RANGE = 20; // degrees of phone tilt that give the full popup tilt

// x and y are numbers from -1 to 1
export function tilt(dialog, x, y) {
  if (calm) return;
  const limit = (n) => Math.max(-1, Math.min(1, n));
  dialog.style.setProperty("--x", limit(x));
  dialog.style.setProperty("--y", limit(y));
}

let listener = null;

// Follow the phone's motion while `dialog` is open, compared with how the phone was held at the moment of opening
export function startSensorTilt(dialog) {
  stopSensorTilt();
  let start = null;
  listener = (event) => {
    if (event.gamma === null) return;
    start = start || { beta: event.beta, gamma: event.gamma };
    tilt(dialog, (event.gamma - start.gamma) / SENSOR_RANGE, (event.beta - start.beta) / SENSOR_RANGE);
  };
  window.addEventListener("deviceorientation", listener);
  // iPhone gives motion sensors only with permission and only after a tap
  if (!calm) window.DeviceOrientationEvent?.requestPermission?.().catch(() => {});
}

// The sensor is needed only while a popup is open
export function stopSensorTilt() {
  if (listener) window.removeEventListener("deviceorientation", listener);
  listener = null;
}

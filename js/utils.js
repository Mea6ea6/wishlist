// Small helpers shared by several modules.

export const $ = (selector) => document.querySelector(selector);

// «Reduce motion» in the system settings: animations are skipped when it is on
export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Browser storage. If it is unavailable we simply do not remember anything.
export const load = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
export const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

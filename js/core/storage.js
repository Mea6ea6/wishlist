// Browser storage. If it is unavailable we simply do not remember anything.
export const load = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
export const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

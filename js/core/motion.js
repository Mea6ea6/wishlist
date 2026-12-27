// «Reduce motion» in the system settings: animations are skipped when it is on.
// Read once at load, like before: changing the setting needs a page reload.
export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

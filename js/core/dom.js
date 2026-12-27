// DOM and markup helpers shared by every feature.

export const $ = (selector) => document.querySelector(selector);

const ESCAPES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (value) => String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);

// A string that is already safe markup and must not be escaped again
class Markup {
  constructor(text) { this.text = text; }
  toString() { return this.text; }
}
export const raw = (text) => new Markup(text);

const part = (value) =>
  value instanceof Markup ? value.text
  : Array.isArray(value) ? value.map(part).join("")
  : value == null || value === false ? ""
  : esc(value);

// Tagged template: html`<b>${item.name}</b>`. Every ${value} is escaped, except nested html`` results and raw(...).
// The result can be assigned to innerHTML as is.
export const html = (strings, ...values) =>
  new Markup(strings.reduce((out, text, i) => out + text + (i < values.length ? part(values[i]) : ""), ""));

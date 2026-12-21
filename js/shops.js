// Shop cards at the bottom of the page.
import { shops, shopIcons } from "./config.js";
import { $ } from "./utils.js";

export function renderShops() {
  $("#shops").innerHTML = Object.entries(shops)
    .map(([key, shop]) => `
      <a class="shop button" href="${shop.url}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24">${shopIcons[key]}</svg>
        <span><b>${shop.name}</b><small>${shop.about}</small></span>
      </a>`)
    .join("");
}

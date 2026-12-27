// Shop cards at the bottom of the page.
import { shops, shopIcons } from "../../config.js";
import { $, html, raw } from "../../core/dom.js";

export function renderShops() {
  $("#shops").innerHTML = html`${Object.entries(shops).map(([key, shop]) => html`
      <a class="shop button" href="${shop.url}" target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24">${raw(shopIcons[key])}</svg>
        <span><b>${shop.name}</b><small>${shop.about}</small></span>
      </a>`)}`;
}

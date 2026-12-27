// Small pieces of markup shared by cards and popups. Item data is escaped by `html`.
import { html } from "../core/dom.js";
import { categories } from "../data/items.js";

// Picture: own image if given, otherwise the emoji icon
export const pictureHtml = (item) =>
  html`<span class="picture">${item.img ? html`<img src="${item.img}" alt="">` : html`<span>${item.icon}</span>`}</span>`;

// Hashtags: the category first (highlighted), then the specific ones
export const tagsHtml = (item) =>
  html`<span class="tags"><i class="tier">#${categories[item.cat]}</i>${item.tags.split(" ").map((tag) => html`<i>#${tag}</i>`)}</span>`;

// Star before the name of a "priority" gift
export const starHtml = (item) => (item.top ? html`<span class="star" title="В приоритете">★</span>` : "");

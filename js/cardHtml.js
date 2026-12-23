// Small pieces of markup shared by cards and popups.
import { categories } from "./data/items.js";

// Picture: own image if given, otherwise the emoji icon
export const picture = (item) =>
  `<span class="picture">${item.img ? `<img src="${item.img}" alt="">` : `<span>${item.icon}</span>`}</span>`;

// Hashtags: the category first (highlighted), then the specific ones
export const tagsHtml = (item) =>
  `<span class="tags"><i class="tier">#${categories[item.cat]}</i>${item.tags.split(" ").map((t) => `<i>#${t}</i>`).join("")}</span>`;

// Star before the name of a "priority" gift
export const star = (item) => (item.top ? `<span class="star" title="В приоритете">★</span>` : "");

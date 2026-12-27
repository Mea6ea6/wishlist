// Popup of one gift: description, hashtags and the booking button.
import { $, html } from "../../core/dom.js";
import { idOf } from "../../data/itemId.js";
import { renderBookBox } from "../booking/bookBox.js";
import { openDialog } from "../../ui/dialog.js";
import { pictureHtml, tagsHtml, starHtml } from "../../ui/itemMarkup.js";

const popup = $("#popup");

export function openPopup(item, card) {
  popup.innerHTML = html`
    <button class="x" aria-label="Закрыть">✕</button>
    <div class="head">${pictureHtml(item)}<h3>${starHtml(item)}${item.name}</h3></div>
    <p>${item.more || item.about}</p>
    ${tagsHtml(item)}
    <div class="bookbox"></div>`;
  popup.setAttribute("aria-label", item.name);
  renderBookBox(popup.querySelector(".bookbox"), idOf(item));
  openDialog(popup, card);
}

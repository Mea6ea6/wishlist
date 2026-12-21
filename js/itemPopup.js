// Popup of one gift: description, hashtags and the booking button.
import { idOf, bookHtml, bindBook } from "./booking.js";
import { openDialog } from "./dialog.js";
import { picture, tagsHtml, star } from "./cardHtml.js";
import { $ } from "./utils.js";

const popup = $("#popup");

export function openPopup(item, card) {
  const id = idOf(item);
  popup.innerHTML = `
    <button class="x" aria-label="Закрыть">✕</button>
    <div class="head">${picture(item)}<h3>${star(item)}${item.name}</h3></div>
    <p>${item.more || item.about}</p>
    ${tagsHtml(item)}
    <div class="bookbox">${bookHtml(id)}</div>`;
  bindBook(id, popup.querySelector(".bookbox"));
  openDialog(popup, card);
}

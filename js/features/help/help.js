// The «What you should know» window with the birthday countdown.
import { $, html } from "../../core/dom.js";
import { openDialog, setupDialog } from "../../ui/dialog.js";
import { countdown } from "./birthday.js";

const timer = $("#timer");

function showTimer() {
  const { date, parts } = countdown();
  $("#birthdayDate").textContent = date;
  timer.innerHTML = parts
    ? html`${parts.map(([n, word]) => html`<span><b>${n}</b>${word}</span>`)}`
    : html`<b>Сегодня! 🎉</b>`;
}

export function setupHelp() {
  const help = $("#help");
  const button = $("#helpButton");
  let timerId;
  setupDialog(help, { onClose: () => clearInterval(timerId) });
  button.onclick = () => {
    showTimer();
    timerId = setInterval(showTimer, 1000); // the timer ticks only while the window is open
    openDialog(help, button);               // flies out of the «?» button
  };
}

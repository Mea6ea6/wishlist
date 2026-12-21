// The «What you should know» window with the birthday countdown.
import { birthday } from "./config.js";
import { openDialog, setupDialog } from "./dialog.js";
import { $ } from "./utils.js";

const DAY = 24 * 60 * 60 * 1000;
const at = (year) => {
  const pad = (n) => String(n).padStart(2, "0");
  return Date.parse(`${year}-${pad(birthday.month)}-${pad(birthday.day)}T00:00:00${birthday.offset}`);
};

// The next birthday: this year's one stays "today" until the day is over
function nextBirthday(now = Date.now()) {
  let year = new Date(now).getFullYear();
  if (now >= at(year) + DAY) year++;
  return year;
}

const timer = $("#timer");

function showTimer() {
  const now = Date.now();
  const year = nextBirthday(now);
  $("#birthdayDate").textContent =
    new Date(at(year)).toLocaleDateString("ru", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Yerevan" }).replace(/ г\.$/, "");

  const left = at(year) - now;
  if (left <= 0) {
    timer.innerHTML = `<b>Сегодня! 🎉</b>`;
    return;
  }
  const parts = [
    [Math.floor(left / DAY), "дн"],
    [Math.floor(left / 3600000) % 24, "ч"],
    [Math.floor(left / 60000) % 60, "мин"],
    [Math.floor(left / 1000) % 60, "сек"],
  ];
  timer.innerHTML = parts.map(([n, word]) => `<span><b>${n}</b>${word}</span>`).join("");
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

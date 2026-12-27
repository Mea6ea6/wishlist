// Birthday maths for the countdown in the help window (no DOM here).
import { birthday } from "../../config.js";

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
export const DAY = 24 * HOUR;

const pad = (n) => String(n).padStart(2, "0");
const at = (year) => Date.parse(`${year}-${pad(birthday.month)}-${pad(birthday.day)}T00:00:00${birthday.offset}`);

// Year of the next birthday: this year's one stays "today" until the day is over
function nextYear(now) {
  const year = new Date(now).getFullYear();
  return now >= at(year) + DAY ? year + 1 : year;
}

// Everything the window shows: the date text and the time left (parts is null on the birthday itself)
export function countdown(now = Date.now()) {
  const target = at(nextYear(now));
  const left = target - now;
  const date = new Date(target)
    .toLocaleDateString("ru", { day: "numeric", month: "long", year: "numeric", timeZone: birthday.timeZone })
    .replace(/ г\.$/, "");
  const parts = left <= 0 ? null : [
    [Math.floor(left / DAY), "дн"],
    [Math.floor(left / HOUR) % 24, "ч"],
    [Math.floor(left / MINUTE) % 60, "мин"],
    [Math.floor(left / SECOND) % 60, "сек"],
  ];
  return { date, parts };
}

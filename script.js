// ===== ЧЕЙ ВИШЛИСТ =====
// Имя в родительном падеже: «Вишлист (кого?) Игоря». Поменяй здесь.
const ownerName = "Игоря";

const nameBox = document.querySelector(".name");
nameBox.textContent = ownerName;
nameBox.style.setProperty("--letters", ownerName.length); // длинное имя уменьшится и влезет
document.title = `Вишлист ${ownerName}`;

// ===== МАГАЗИНЫ =====
const shops = {
  hobbyGames: { name: "Hobby Games Армения", about: "Настолки, доставка по Армении", url: "https://hobbygames.am/nastolnie" },
  hobbyAm:    { name: "Hobby.am", about: "Настолки и Funko Pop в Ереване", url: "https://hobby.am/en/" },
  funko:      { name: "Funko (официальный)", about: "Пример: фигурки Baldur's Gate", url: "https://funko.com/fandoms/video-games/baldurs-gate" },
  reyma:      { name: "Reyma", about: "Представитель LEGO в Армении", url: "http://www.reyma.am" },
  lego:       { name: "LEGO (официальный)", about: "Коллекция Botanicals", url: "https://www.lego.com/adults-welcome/botanical-collection" },
  dice:       { name: "GameFancy (Etsy)", about: "Мешочки и лотки для кубиков", url: "https://www.etsy.com/shop/GameFancy" },
  wb:         { name: "Wildberries", about: "Маркетплейс", url: "https://www.wildberries.am", search: "https://www.wildberries.am/catalog/0/search.aspx?search=" },
  ozon:       { name: "Ozon", about: "Маркетплейс", url: "https://ozon.am", search: "https://ozon.am/search/?text=" },
};

// Свои значки магазинов: только линии, рисуются цветом текста
const icons = {
  hobbyGames: '<circle cx="12" cy="6" r="3"/><path d="M9 10h6l5 4-2 2-3-1 3 6h-4l-2-3-2 3H6l3-6-3 1-2-2z"/>', // фишка-человечек
  hobbyAm: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 8.5h.01M12 12h.01M15.5 15.5h.01"/>', // кубик
  funko: '<rect x="5" y="3" width="14" height="11" rx="5"/><path d="M9 9h.01M15 9h.01M9 14v7M15 14v7M9 17h6"/>', // фигурка
  reyma: '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M6 9V5h4v4M14 9V5h4v4"/>', // кирпичик
  lego: '<path d="M4 20h16M6 20v-6h12v6M9 14V8h6v6M12 8V4"/>', // постройка из блоков
  dice: '<path d="M9 7 7 3h10l-2 4M9 7h6c3 3 5 6 5 9a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5c0-3 2-6 5-9z"/>', // мешочек
  wb: '<path d="M5 8h14l-1 13H6zM9 11V7a3 3 0 0 1 6 0v4"/>', // пакет с покупками
  ozon: '<path d="m12 3 9 4.500v9L12 21l-9-4.500v-9zM3 7.500l9 4.500 9-4.500M12 12v9"/>', // посылка
};

// ===== ПОДАРКИ =====
// Чтобы добавить подарок, скопируй одну строку и поменяй текст.
// Своя картинка: добавь в строку  img: "images/dice.jpg"
const items = [
  // Аксессуары
  { cat: "Аксессуары", icon: "🎲", name: "Кубики для D&D", about: "Наборы из 7 кубиков разной формы для ролевых игр.", shops: ["hobbyGames", "dice"] },
  { cat: "Аксессуары", icon: "🏰", name: "Башня для кубиков", about: "Бросаешь кубик сверху, он катится по ступенькам и выпадает внизу. Подойдут и лотки.", shops: ["dice", "hobbyGames"] },
  { cat: "Аксессуары", icon: "🗂️", name: "Органайзеры и холдеры", about: "Вставки в коробки, держатели карт, коврики и любые мелочи для настолок.", shops: ["hobbyGames", "hobbyAm"] },
  { cat: "Аксессуары", icon: "👕", name: "Майка XXXL", about: "Прикольный принт, размер XXXL: люблю оверсайз.", shops: [] },
  { cat: "Аксессуары", icon: "🔑", name: "Брелки", about: "По тем же вселенным, что и фигурки Funko.", shops: ["hobbyAm"] },
  { cat: "Аксессуары", icon: "👜", name: "Шопер", about: "Прикольный и желательно объёмный.", shops: [] },

  // Funko Pop
  { cat: "Funko Pop", icon: "🧙", name: "Baldur's Gate 3", about: "Персонажи ролевой игры по миру D&D.", shops: ["funko", "hobbyAm"] },
  { cat: "Funko Pop", icon: "⭐", name: "JoJo's Bizarre Adventure", about: "Персонажи аниме «Невероятные приключения ДжоДжо».", shops: ["hobbyAm"] },
  { cat: "Funko Pop", icon: "🧪", name: "Breaking Bad", about: "Персонажи сериала «Во все тяжкие».", shops: ["hobbyAm"] },
  { cat: "Funko Pop", icon: "⚖️", name: "Better Call Saul", about: "Персонажи сериала «Лучше звоните Солу».", shops: ["hobbyAm"] },
  { cat: "Funko Pop", icon: "🔪", name: "Хорроры и маньяки", about: "«Крик», Resident Evil и другие ужастики.", shops: ["hobbyAm"] },
  { cat: "Funko Pop", icon: "🎨", name: "Серия Artists", about: "Фигурки из серии Artists.", shops: ["hobbyAm"] },
  { cat: "Funko Pop", icon: "⚽", name: "Jude Bellingham", about: "Фигурка футболиста.", shops: ["hobbyAm"] },

  // Дополнения
  { cat: "Дополнения", icon: "🌙", name: "Диксит", about: "Любые дополнительные колоды.", shops: ["hobbyGames", "hobbyAm"] },
  { cat: "Дополнения", icon: "💭", name: "Имаджинариум", about: "Любые дополнительные колоды.", shops: ["hobbyAm", "hobbyGames"] },
  { cat: "Дополнения", icon: "🐙", name: "Ужас Аркхэма", about: "Карточная игра. Любые дополнения, кроме «Роковые съёмки».", shops: ["hobbyGames"] },
  { cat: "Дополнения", icon: "🧩", name: "Каркассон", about: "Кроме «Башня», «Купцы и зодчие», «Холмы и овцы».", shops: ["hobbyGames"] },
  { cat: "Дополнения", icon: "🚂", name: "Билет на поезд", about: "Кроме «Азия» и «Индия».", shops: ["hobbyGames"] },
  { cat: "Дополнения", icon: "⚔️", name: "Манчкин: дополнения", about: "Кроме «Принцессы» и «Котэ».", shops: ["hobbyGames"] },
  { cat: "Дополнения", icon: "🔮", name: "Эпические схватки магов", about: "Дополнения к игре про дуэли волшебников.", shops: ["hobbyGames"] },
  { cat: "Дополнения", icon: "🦊", name: "Root", about: "Дополнения к стратегии про борьбу лесных зверей.", shops: ["hobbyGames"] },

  // Настольные игры
  { cat: "Игры", icon: "🗡️", name: "Манчкин", about: "Любой, кроме «Вампирский», «Стимпанк», «ДнД» и «Пупсы».", shops: ["hobbyGames", "hobbyAm"] },
  { cat: "Игры", icon: "🕯️", name: "Ужас Аркхэма: второй набор", about: "Кооперативная карточная игра. Второй базовый набор нужен, чтобы играть вчетвером.", shops: ["hobbyGames"] },
  { cat: "Игры", icon: "🚨", name: "Кризис: Святилище", about: "Настольная игра.", shops: ["hobbyGames"] },
  { cat: "Игры", icon: "🌾", name: "Catan", about: "Стратегия: собираешь ресурсы и строишь поселения.", shops: ["hobbyGames"] },
  { cat: "Игры", icon: "🏛️", name: "Комитет", about: "Настольная игра для компании.", shops: ["hobbyGames"] },
  { cat: "Игры", icon: "🧙‍♂️", name: "Эпические схватки магов", about: "Любая часть, кроме «Битва на горе Черепламени».", shops: ["hobbyGames"] },
  { cat: "Игры", icon: "☢️", name: "Бункер", about: "Версия «Бункер-Б»: спорим, кто достоин места в убежище.", shops: ["hobbyGames"] },

  // LEGO
  { cat: "LEGO 18+", icon: "🏙️", name: "Icons", about: "Здания и крупные модели в чёрной коробке 18+. Любой набор.", shops: ["reyma", "lego"] },
  { cat: "LEGO 18+", icon: "🌸", name: "Botanicals", about: "Цветы и растения. Любой набор.", shops: ["lego", "reyma"] },
  { cat: "LEGO 18+", icon: "🗼", name: "Architecture", about: "Архитектура. Любой набор.", shops: ["reyma", "lego"] },
  { cat: "LEGO 18+", icon: "💡", name: "Ideas", about: "Если попадётся в такой же взрослой чёрной коробке.", shops: ["reyma", "lego"] },
];

// ===== КОД =====
const cards = document.querySelector("#cards");
const filters = document.querySelector("#filters");
const popup = document.querySelector("#popup");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches; // «уменьшение движения» в настройках

// Картинка карточки: своя, если указана, иначе значок
const picture = (item) =>
  `<span class="picture">${item.img ? `<img src="${item.img}" alt="">` : `<span>${item.icon}</span>`}</span>`;

// Рисуем карточки выбранной категории
function showCards(category) {
  cards.innerHTML = "";
  items
    .filter((item) => category === "Всё" || item.cat === category)
    .forEach((item) => {
      const card = document.createElement("button");
      card.className = "card glass";
      card.innerHTML = `${picture(item)}<b>${item.name}</b><small>${item.cat}</small>`;
      card.onclick = () => openPopup(item, card);
      cards.append(card);
    });
}

function openPopup(item, card) {
  askMotion();
  // Что писать в поиске маркетплейса
  const prefix = item.cat === "LEGO 18+" ? "LEGO " : item.cat === "Funko Pop" ? "Funko Pop " : "";
  const query = encodeURIComponent(prefix + item.name);
  // Свои магазины подарка + Wildberries и Ozon у всех
  const links = [...item.shops, "wb", "ozon"]
    .map((key) => {
      const shop = shops[key];
      const url = shop.search ? shop.search + query : shop.url;
      return `<a class="button" href="${url}" target="_blank" rel="noopener">${shop.name} ↗</a>`;
    })
    .join("");
  popup.innerHTML = `
    ${picture(item)}
    <h3>${item.name}</h3>
    <p>${item.about}</p>
    <div class="links">${links}<button class="close">Закрыть</button></div>`;
  popup.querySelector(".close").onclick = closePopup;
  popup.showModal();
  openedFrom = card;
  fly(false);
  card.style.visibility = "hidden"; // в списке остаётся пустое место
}

// ===== ПОЛЁТ КАРТОЧКИ =====
let openedFrom = null; // карточка, из которой вылетел попап

// Из карточки в центр, а при back = true обратно
function fly(back) {
  if (calm) return null;
  const from = openedFrom.getBoundingClientRect();
  const to = popup.getBoundingClientRect();
  const inCard = {
    translate: `${from.left + from.width / 2 - to.left - to.width / 2}px ${from.top + from.height / 2 - to.top - to.height / 2}px`,
    scale: `${from.width / to.width} ${from.height / to.height}`, // ровно размер карточки
    opacity: 1,
  };
  const inCenter = { translate: "0px 0px", scale: "1 1", opacity: 1 };
  return popup.animate(back ? [inCenter, inCard] : [inCard, inCenter], {
    duration: back ? 250 : 450,
    easing: back ? "ease-in" : "cubic-bezier(.2, 1.2, .35, 1)", // чуть перелетает и садится
    fill: back ? "forwards" : "none",
  });
}

function closePopup() {
  popup.classList.add("closing"); // затемнение начинает гаснуть
  const animation = fly(true);
  if (!animation) return popup.close();
  animation.onfinish = () => {
    popup.close();
    animation.cancel();
  };
}

// Когда попап закрылся, возвращаем карточку на место
popup.addEventListener("close", () => {
  popup.classList.remove("closing");
  openedFrom.style.visibility = "";
});

// Клавиша Esc тоже закрывает с анимацией
popup.addEventListener("cancel", (event) => {
  event.preventDefault();
  closePopup();
});

// Клик мимо попапа закрывает его
popup.addEventListener("click", (event) => {
  const box = popup.getBoundingClientRect();
  const outside = event.clientX < box.left || event.clientX > box.right ||
                  event.clientY < box.top || event.clientY > box.bottom;
  if (event.target === popup && outside) closePopup();
});

// Кнопки фильтров
const filtersBox = document.querySelector("#filtersBox");
const pill = document.createElement("span");
pill.className = "pill";
filters.append(pill);

["Всё", ...new Set(items.map((item) => item.cat))].forEach((category) => {
  const button = document.createElement("button");
  button.textContent = category;
  button.onclick = () => {
    const old = filters.querySelector(".active");
    old.classList.remove("active");
    button.classList.add("active");
    movePill(old, button);
    showCards(category);
    // Подкручиваем ряд, чтобы выбранная кнопка оказалась посередине
    filters.scrollTo({ left: button.offsetLeft - (filters.clientWidth - button.offsetWidth) / 2, behavior: "smooth" });
  };
  filters.append(button);
});

// Ставим каплю под кнопку. Если есть старая кнопка, капля перетекает от неё
function movePill(from, to) {
  const place = (el) => ({ left: `${el.offsetLeft}px`, width: `${el.offsetWidth}px` });
  Object.assign(pill.style, place(to));
  if (!from || calm) return;

  // Середина пути: капля растянута от старой кнопки до новой и стала тоньше
  const left = Math.min(from.offsetLeft, to.offsetLeft);
  const right = Math.max(from.offsetLeft + from.offsetWidth, to.offsetLeft + to.offsetWidth);
  pill.animate([
    { ...place(from), transform: "scaleY(1)" },
    { left: `${left}px`, width: `${right - left}px`, transform: "scaleY(.7)", offset: .4 },
    { ...place(to), transform: "scaleY(1.12)", offset: .8 },
    { ...place(to), transform: "scaleY(1)" },
  ], { duration: 500, easing: "ease-in-out" });
}

// Показываем тени только с той стороны, где есть что прокрутить
function showEdges() {
  filtersBox.classList.toggle("more-left", filters.scrollLeft > 2);
  filtersBox.classList.toggle("more-right", filters.scrollLeft < filters.scrollWidth - filters.clientWidth - 2);
}
filters.addEventListener("scroll", showEdges);

const first = filters.querySelector("button");
first.classList.add("active");
function refreshFilters() {
  movePill(null, filters.querySelector(".active"));
  showEdges();
}
window.addEventListener("resize", refreshFilters);
document.fonts.ready.then(refreshFilters); // после загрузки шрифта ширина кнопок меняется
refreshFilters();

// Карточки магазинов с превью сайтов
document.querySelector("#shops").innerHTML = Object.entries(shops)
  .map(([key, shop]) => `
    <a class="shop glass button" href="${shop.url}" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24">${icons[key]}</svg>
      <span><b>${shop.name}</b><small>${shop.about}</small></span>
    </a>`)
  .join("");

showCards("Всё");

// ===== ОБЪЁМНЫЙ ПОПАП =====
let start = null; // как держали телефон, когда открыли попап

// Наклоняем попап: x и y — числа от -1 до 1
function tilt(x, y) {
  if (calm) return;
  const limit = (n) => Math.max(-1, Math.min(1, n));
  popup.style.setProperty("--x", limit(x));
  popup.style.setProperty("--y", limit(y));
}

// Палец или мышь: чем дальше от центра, тем сильнее наклон
popup.addEventListener("pointermove", (event) => {
  const box = popup.getBoundingClientRect();
  tilt((event.clientX - box.left) / box.width * 2 - 1,
       (event.clientY - box.top) / box.height * 2 - 1);
});
["pointerup", "pointercancel", "pointerleave", "close"].forEach((name) =>
  popup.addEventListener(name, () => tilt(0, 0)));

// Наклон телефона: сравниваем с тем положением, в котором открыли
window.addEventListener("deviceorientation", (event) => {
  if (!popup.open || event.gamma === null) return;
  start = start || { beta: event.beta, gamma: event.gamma };
  tilt((event.gamma - start.gamma) / 20, (event.beta - start.beta) / 20);
});

// iPhone даёт датчики наклона только с разрешения и только после нажатия
function askMotion() {
  start = null;
  if (!calm) window.DeviceOrientationEvent?.requestPermission?.().catch(() => {});
}

// ===== ТАЙМЕР ДО ДНЯ РОЖДЕНИЯ =====
const timer = document.querySelector("#timer");

function showTimer() {
  const now = Date.now();
  // Считаем по ереванскому времени (+04:00)
  const birthday = (year) => Date.parse(`${year}-01-08T00:00:00+04:00`);
  let year = new Date(now).getFullYear();
  const day = 24 * 60 * 60 * 1000;
  if (now >= birthday(year) + day) year++; // в этом году уже прошёл

  const left = birthday(year) - now;
  if (left <= 0) {
    timer.innerHTML = `<b>Сегодня! 🎉</b>`;
    return;
  }
  const parts = [
    [Math.floor(left / day), "дн"],
    [Math.floor(left / 3600000) % 24, "ч"],
    [Math.floor(left / 60000) % 60, "мин"],
    [Math.floor(left / 1000) % 60, "сек"],
  ];
  timer.innerHTML = parts.map(([n, word]) => `<span><b>${n}</b>${word}</span>`).join("");
}

showTimer();
setInterval(showTimer, 1000); // обновляем каждую секунду

// ===== КНОПКА ТЕМЫ =====
document.querySelector("#theme").onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {} // запоминаем выбор
};

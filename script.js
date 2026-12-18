// ===== ЧЕЙ ВИШЛИСТ =====
// Имя в родительном падеже: «Вишлист (кого?) Игоря». Поменяй здесь.
const ownerName = "Игоря";

const nameBox = document.querySelector(".name");
nameBox.textContent = ownerName;
nameBox.style.setProperty("--letters", ownerName.length); // длинное имя уменьшится и влезет
document.title = `Вишлист ${ownerName}`;

// ===== БРОНИРОВАНИЕ =====
// Адрес мини-бэкенда (папка api на Vercel). Пока пусто, кнопки брони скрыты.
const apiUrl = "https://wishlist-ten-lilac.vercel.app/api/book";

// ===== МАГАЗИНЫ =====
// Порядок как здесь. Это не прямые ссылки на товар: просто места, где такое обычно бывает.
const shops = {
  wb:         { name: "Wildberries", about: "Маркетплейс", url: "https://www.wildberries.am" },
  ozon:       { name: "Ozon", about: "Маркетплейс", url: "https://ozon.am" },
  hobbyGames: { name: "Hobby Games", about: "Настолки и Funko Pop", url: "https://hobbygames.am/nastolnie" },
  hobbyAm:    { name: "Hobby.am", about: "Настолки и Funko Pop", url: "https://hobby.am/en/" },
  reyma:      { name: "Reyma", about: "Официально LEGO", url: "http://www.reyma.am" },
  begemotik:  { name: "Бегемотик", about: "Магазины игрушек", url: "https://begemotik.am" },
};

// Свои значки магазинов: только линии, рисуются цветом текста
const icons = {
  wb: '<path d="M5 8h14l-1 13H6zM9 11V7a3 3 0 0 1 6 0v4"/>', // пакет с покупками
  ozon: '<path d="m12 3 9 4.500v9L12 21l-9-4.500v-9zM3 7.500l9 4.500 9-4.500M12 12v9"/>', // посылка
  hobbyGames: '<circle cx="12" cy="6" r="3"/><path d="M9 10h6l5 4-2 2-3-1 3 6h-4l-2-3-2 3H6l3-6-3 1-2-2z"/>', // фишка-человечек
  hobbyAm: '<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 8.500h.01M12 12h.01M15.500 15.500h.01"/>', // кубик
  reyma: '<rect x="3" y="9" width="18" height="11" rx="2"/><path d="M6 9V5h4v4M14 9V5h4v4"/>', // кирпичик
  begemotik: '<ellipse cx="12" cy="14" rx="8" ry="6"/><circle cx="7" cy="7" r="2"/><circle cx="17" cy="7" r="2"/><path d="M9 14h.01M15 14h.01M9 17.500h6"/>', // бегемот
};

// ===== ПОДАРКИ =====
// Чтобы добавить подарок, скопируй одну строку и поменяй текст.
// tags: слова через пробел, на карточке станут хэштегами. Первый хэштег (категорию) добавляется сам.
// about: коротко для карточки, more: подробно для попапа (необязательно)
// Своя картинка: добавь в строку  img: "images/dice.jpg"
const tiers = { "Аксессуары": "аксессуары", "Funko Pop": "funko_pop", "Дополнения": "дополнение", "Игры": "настолка", "LEGO 18+": "lego_18плюс" };

const items = [
  // Аксессуары
  { cat: "Аксессуары", icon: "🎲", name: "Кубики для D&D", about: "Наборы из 7 кубиков разной формы для ролевых игр. Любые красивые, можно и металлические.", tags: "днд кубики d20" },
  { cat: "Аксессуары", icon: "🏰", name: "Башня для кубиков", about: "Бросаешь кубик сверху, он катится по ступенькам и выпадает внизу. Подойдут и лотки для бросков.", tags: "кубики днд лоток" },
  { cat: "Аксессуары", icon: "🗂️", name: "Органайзеры и холдеры", about: "Вставки в коробки, держатели карт, коврики и любые мелочи для настолок.", tags: "порядок мелочи хранение" },
  { cat: "Аксессуары", icon: "👕", name: "Майка XXXL", about: "Прикольный принт, размер XXXL: люблю оверсайз.", tags: "одежда оверсайз xxxl" },
  { cat: "Аксессуары", icon: "🔑", name: "Брелки", about: "По тем же вселенным, что и фигурки Funko.", tags: "мелочи вселенные" },
  { cat: "Аксессуары", icon: "👜", name: "Шопер", about: "Прикольный и желательно объёмный.", tags: "сумка объёмный" },

  // Funko Pop
  { cat: "Funko Pop", icon: "🧙", name: "Baldur's Gate 3", about: "Персонажи ролевой игры по миру D&D.", tags: "игры днд фигурка" },
  { cat: "Funko Pop", icon: "⭐", name: "JoJo's Bizarre Adventure", about: "Персонажи аниме «Невероятные приключения ДжоДжо».", tags: "аниме фигурка" },
  { cat: "Funko Pop", icon: "🧪", name: "Breaking Bad", about: "Персонажи сериала «Во все тяжкие».", tags: "сериал фигурка" },
  { cat: "Funko Pop", icon: "⚖️", name: "Better Call Saul", about: "Персонажи сериала «Лучше звоните Солу».", tags: "сериал фигурка" },
  { cat: "Funko Pop", icon: "🔪", name: "Хорроры и маньяки", about: "«Крик», Resident Evil и другие ужастики.", tags: "хоррор кино фигурка" },
  { cat: "Funko Pop", icon: "🎨", name: "Серия Artists", about: "Фигурки из серии Artists.", tags: "искусство фигурка" },
  { cat: "Funko Pop", icon: "⚽", name: "Jude Bellingham", about: "Фигурка футболиста.", tags: "футбол фигурка" },

  // Дополнения
  { cat: "Дополнения", icon: "🌙", name: "Диксит", about: "Игра на ассоциации по загадочным картинкам. Новые колоды по 84 карты.", more: "Игра на ассоциации: рассказчик загадывает фразу к своей картинке, остальные ищут её среди подброшенных карт, и важно, чтобы угадали не все и не никто. В каждом дополнении 84 новые карты с необычными рисунками, они свободно смешиваются с базой. Нужна базовая игра, 3–8 игроков, от 8 лет, партия около 30 минут.", tags: "карты ассоциации" },
  { cat: "Дополнения", icon: "💭", name: "Имаджинариум", about: "Игра на ассоциации и воображение. Новые наборы карточек.", more: "Тоже игра на ассоциации и воображение: описываешь картинку так, чтобы её угадали не все. Дополнения — это новые наборы карточек в разных настроениях и стилях: их мешают с основными, чтобы картинки не повторялись. Играют 2–7 человек, от 12 лет.", tags: "карты ассоциации" },
  { cat: "Дополнения", icon: "🐙", name: "Ужас Аркхэма", about: "Кооперативная карточная игра по Лавкрафту. Новые сыщики и кампании. Кроме «Роковые съёмки».", more: "Кооперативная карточная игра по миру Лавкрафта: 1–4 сыщика собирают колоды и расследуют тайны Аркхэма, пока древние силы рвутся в мир. Решения в кампании влияют на следующие партии. Дополнения добавляют новых сыщиков и целые кампании, партия 1–2 часа. Кроме «Роковые съёмки».", tags: "lcg хоррор кроме_съёмок" },
  { cat: "Дополнения", icon: "🧩", name: "Каркассон", about: "Игра про выкладывание плиток. Кроме «Башня», «Купцы и зодчие», «Холмы и овцы».", more: "Игра про выкладывание плиток: достраиваешь карту с городами, дорогами и монастырями и ставишь на них своих подданных. Базовая игра получила премию Spiel des Jahres в 2001 году, а дополнения добавляют новые правила и фигурки. Реку и Аббата уже кладут в базовую коробку. Кроме «Башня», «Купцы и зодчие», «Холмы и овцы».", tags: "тайлы стратегия" },
  { cat: "Дополнения", icon: "🚂", name: "Билет на поезд", about: "Прокладываем железные дороги по карте. Кроме «Азия» и «Индия».", more: "Собираешь карты вагонов и прокладываешь железнодорожные маршруты по карте, выполняя секретные задания. Правила простые, играют 2–5 человек от 8 лет. Дополнения открывают новые регионы и маршруты. Кроме «Азия» и «Индия».", tags: "семейная поезда" },
  { cat: "Дополнения", icon: "⚔️", name: "Манчкин: дополнения", about: "Карточная пародия на D&D. Кроме «Принцессы» и «Котэ».", more: "Дополнения добавляют карты дверей и сокровищ к карточной пародии на D&D: бьёшь монстров, берёшь шмотки, поднимаешь уровни и вредишь друзьям. Играют 3–6 человек от 12 лет, партия от получаса. Кроме «Принцессы» и «Котэ».", tags: "карты юмор" },
  { cat: "Дополнения", icon: "🔮", name: "Эпические схватки магов", about: "Дуэли магов с чёрным юмором. Новые выпуски серии.", more: "Дополнения к карточной игре, где маги собирают заклинания из карт и устраивают друг другу жестокие дуэли с чёрным юмором. Отдельные выпуски серии играют сами по себе, их можно смешивать для хаоса.", tags: "карты маги" },
  { cat: "Дополнения", icon: "🦊", name: "Root", about: "Война зверей в лесу, у каждой фракции своя цель. Новые фракции.", more: "Дополнения к игре про войну в лесу: у каждой фракции свой стиль игры и своя цель. Например, «Речной народ» добавляет две новые фракции и ещё одного бродягу, и играть можно уже вшестером, есть и правила для игры против бота.", tags: "стратегия звери" },

  // Настольные игры
  { cat: "Игры", icon: "🗡️", name: "Манчкин", about: "Карточная пародия на ролевые игры. Любой, кроме «Вампирский», «Стимпанк», «ДнД» и «Пупсы».", more: "Карточная пародия на ролевые игры: выбиваешь двери, бьёшь монстров, лутаешь сокровища и поднимаешь уровень до десятого. Побеждает тот, кто первым дойдёт, а друзья всеми силами мешают, поэтому игра идёт с подставами. Играют 3–6 человек от 12 лет. Любой, кроме «Вампирский», «Стимпанк», «ДнД» и «Пупсы».", tags: "карты юмор компания" },
  { cat: "Игры", icon: "🕯️", name: "Ужас Аркхэма: второй набор", about: "Кооперативная игра по Лавкрафту. Второй набор нужен, чтобы играть вчетвером.", more: "Кооперативная карточная игра по Лавкрафту, где сыщики расследуют тайны Аркхэма. Один базовый набор рассчитан на двоих, второй нужен, чтобы играть вчетвером. 1–4 игрока, 60–120 минут.", tags: "lcg коп хоррор" },
  { cat: "Игры", icon: "🚨", name: "Кризис: Святилище", about: "Ролевая настолка в формате сериала. Подойдёт любой сезон: 1 или 2.", more: "Ролевая настолка в формате сериала: 9 эпизодов по 30 минут. Один игрок ведёт приключение, остальные играют героев Гильдии исследователей. Буду рад любому сезону. Первый сезон — знакомство с миром, он подойдёт даже тем, кто раньше не играл в ролевые игры. Второй сезон добавляет новые механики, даёт игрокам больше свободы и ведёт к трём разным концовкам. 2–5 игроков, от 14 лет.", tags: "сезон_1 сезон_2 ролевая" },
  { cat: "Игры", icon: "🌾", name: "Catan", about: "Стратегия: ресурсы, торговля и поселения до 10 очков.", more: "Классическая стратегия 1995 года: бросаешь кубики, собираешь ресурсы, торгуешься с соседями и строишь поселения и города. Побеждает тот, кто первым наберёт 10 очков. 3–4 игрока, от 10 лет, партия 45–90 минут.", tags: "стратегия ресурсы" },
  { cat: "Игры", icon: "🏛️", name: "Комитет", about: "Кооперативная игра про тайный комитет в альтернативном СССР.", more: "Кооперативная игра про альтернативный СССР конца 50-х и начала 60-х: игроки работают в тайном комитете, расследуют аномальные явления и распределяют действия. Нужны планирование и командная работа. 2–4 игрока, от 12 лет, партия 1–2 часа.", tags: "компания" },
  { cat: "Игры", icon: "🧙‍♂️", name: "Эпические схватки магов", about: "Дуэли магов с чёрным юмором. Любая часть, кроме «Битва на горе Черепламени».", more: "Карточная игра, в которой маги собирают заклинание из трёх карт и швыряют его в соперников. Выпуски серии самостоятельные, игра жестокая и очень чёрная по юмору. 2–5 игроков. Любая часть, кроме «Битва на горе Черепламени».", tags: "карты маги" },
  { cat: "Игры", icon: "☢️", name: "Бункер", about: "Дискуссионная игра: кто достоин места в убежище. Версия «Бункер-Б».", more: "Дискуссионная игра о выживании: после катастрофы мест в убежище меньше, чем людей, и каждый доказывает, что именно он достоин попасть внутрь. Игроков голосованием исключают. «Бункер-Б» — самостоятельная версия с обновлёнными картами, играть можно до 16 человек.", tags: "компания дискуссия" },

  // LEGO
  { cat: "LEGO 18+", icon: "🏙️", name: "Icons", about: "Здания и крупные модели в чёрной коробке 18+. Любой набор.", tags: "конструктор чёрная_коробка" },
  { cat: "LEGO 18+", icon: "🌸", name: "Botanicals", about: "Цветы и растения. Любой набор.", tags: "конструктор чёрная_коробка цветы" },
  { cat: "LEGO 18+", icon: "🗼", name: "Architecture", about: "Архитектура. Любой набор.", tags: "конструктор чёрная_коробка города" },
  { cat: "LEGO 18+", icon: "💡", name: "Ideas", about: "Если попадётся в такой же взрослой чёрной коробке.", tags: "конструктор чёрная_коробка" },
];

// ===== КОД =====
const cards = document.querySelector("#cards");
const filters = document.querySelector("#filters");
const popup = document.querySelector("#popup");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches; // «уменьшение движения» в настройках

// Картинка: своя, если указана, иначе значок
const picture = (item) =>
  `<span class="picture">${item.img ? `<img src="${item.img}" alt="">` : `<span>${item.icon}</span>`}</span>`;

// Хэштеги: сначала категория (она выделена), потом уточняющие
const tagsHtml = (item) =>
  `<span class="tags"><i class="tier">#${tiers[item.cat]}</i>${item.tags.split(" ").map((t) => `<i>#${t}</i>`).join("")}</span>`;

// Хранилище в браузере. Если оно недоступно, просто не запоминаем
const load = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };

// Выбранный фильтр: «Всё», категория или одна из броней
let current = "Всё";
const bookingFilters = {
  "Забронированные": (id) => stateOf(id) !== "free",
  "Не забронированные": (id) => stateOf(id) === "free",
  "Мои брони": (id) => stateOf(id) === "mine",
};
const isShown = (item) =>
  bookingFilters[current] ? bookingFilters[current](idOf(item)) : current === "Всё" || item.cat === current;

// Рисуем карточки выбранного фильтра
function showCards(filter = current) {
  current = filter;
  cards.innerHTML = "";
  const shown = items.filter(isShown);
  if (!shown.length) cards.innerHTML = `<p class="empty">Здесь пока ничего нет</p>`;
  shown.forEach((item) => {
    const card = document.createElement("button");
    card.className = "card";
    card.dataset.id = idOf(item);
    card.innerHTML = `
      <span class="state"></span>
      <span class="head">${picture(item)}<b>${item.name}</b></span>
      <span class="about">${item.about}</span>
      ${tagsHtml(item)}`;
    card.onclick = () => openPopup(item, card);
    cards.append(card);
  });
  markCards();
}

// ===== БРОНЬ: СОСТОЯНИЕ =====
const idOf = (item) => `${item.cat}/${item.name}`;
// Секретный ключ этого браузера: по нему можно снять только свою бронь
let token = load("token");
if (!token) { token = crypto.randomUUID(); save("token", token); }
let mine = JSON.parse(load("mine") || "[]"); // что бронировал я
let booked = new Set(); // что занято у всех
let online = false;     // отвечает ли бэкенд

const stateOf = (id) => (!booked.has(id) ? "free" : mine.includes(id) ? "mine" : "taken");

// Подписи на карточках: «Забронировано» или «Вы забронировали»
function markCards() {
  cards.querySelectorAll(".card").forEach((card) => {
    const state = stateOf(card.dataset.id);
    card.classList.toggle("booked", state !== "free");
    card.querySelector(".state").textContent =
      state === "taken" ? "Забронировано" : state === "mine" ? "Вы забронировали" : "";
  });
}

// Запрос к бэкенду. Возвращает ответ или null, если бэкенд не отвечает
async function api(method, id) {
  try {
    const response = await fetch(apiUrl, {
      method,
      headers: { "Content-Type": "application/json" },
      body: method === "GET" ? undefined : JSON.stringify({ id, token }),
    });
    return { status: response.status, data: await response.json().catch(() => ({})) };
  } catch {
    return null;
  }
}

// Узнаём, что уже занято
async function loadBooked() {
  if (!apiUrl) return;
  const answer = await api("GET");
  online = answer?.status === 200;
  if (!online) return;
  booked = new Set(answer.data.booked);
  addBookingFilters(); // фильтры по броням есть только когда бэкенд отвечает
  if (document.querySelector("dialog[open]")) markCards(); else showCards();
}

// Блок брони внутри попапа
function bookHtml(id) {
  if (!apiUrl || !online) return `<p class="hint">${apiUrl ? "Бронь сейчас недоступна, загляни позже." : ""}</p>`;
  const state = stateOf(id);
  if (state === "taken") return `<button class="book" disabled>Уже забронировано</button>`;
  return `<button class="book primary">${state === "mine" ? "Снять мою бронь" : "Забронировать"}</button>`;
}

async function toggleBook(id, box) {
  const button = box.querySelector(".book");
  button.disabled = true;
  button.textContent = "Секунду…";
  const cancel = stateOf(id) === "mine";
  const answer = await api(cancel ? "DELETE" : "POST", id);
  if (answer?.status === 200) {
    if (cancel) { booked.delete(id); mine = mine.filter((x) => x !== id); }
    else { booked.add(id); mine.push(id); }
    save("mine", JSON.stringify(mine));
  } else {
    await loadBooked(); // кто-то успел раньше или связь пропала: обновляем картину
  }
  markCards();
  box.innerHTML = bookHtml(id);
  if (answer?.status !== 200) box.insertAdjacentHTML("beforeend", `<p class="hint">Не получилось. Попробуй ещё раз.</p>`);
  bindBook(id, box);
}

function bindBook(id, box) {
  const button = box.querySelector(".book.primary");
  if (button) button.onclick = () => toggleBook(id, box);
}

function openPopup(item, card) {
  const id = idOf(item);
  popup.innerHTML = `
    <button class="x" aria-label="Закрыть">✕</button>
    <div class="head">${picture(item)}<h3>${item.name}</h3></div>
    <p>${item.more || item.about}</p>
    ${tagsHtml(item)}
    <div class="bookbox">${bookHtml(id)}</div>`;
  bindBook(id, popup.querySelector(".bookbox"));
  openDialog(popup, card);
}

// ===== ВСЕ ПОПАПЫ ЛЕТЯТ ОДИНАКОВО =====
// Любой попап вылетает из того, на что нажали (dialog.source), и объёмно наклоняется.
// Чтобы сделать такой же новый попап: добавь <dialog class="glass">, вызови setupDialog(dialog)
// и открывай через openDialog(dialog, элемент_откуда_вылетает).

// Из источника в центр, а при back = true обратно
function fly(dialog, back) {
  if (calm) return null;
  const from = dialog.source.getBoundingClientRect();
  const to = dialog.getBoundingClientRect();
  const inSource = {
    translate: `${from.left + from.width / 2 - to.left - to.width / 2}px ${from.top + from.height / 2 - to.top - to.height / 2}px`,
    scale: `${from.width / to.width} ${from.height / to.height}`, // ровно размер источника
    opacity: 1,
  };
  const inCenter = { translate: "0px 0px", scale: "1 1", opacity: 1 };
  return dialog.animate(back ? [inCenter, inSource] : [inSource, inCenter], {
    duration: back ? 250 : 450,
    easing: back ? "ease-in" : "cubic-bezier(.2, 1.2, .35, 1)", // чуть перелетает и садится
    fill: back ? "forwards" : "none",
  });
}

function openDialog(dialog, source) {
  askMotion();
  window.addEventListener("deviceorientation", onTilt);
  dialog.source = source;
  dialog.showModal();
  fly(dialog, false);
  // Карточка в списке исчезает, остаётся пустое место. Кнопки остаются на месте
  if (source.classList.contains("card")) source.style.visibility = "hidden";
}

function closeDialog(dialog) {
  dialog.classList.add("closing"); // затемнение начинает гаснуть
  const animation = fly(dialog, true);
  if (!animation) return dialog.close();
  animation.onfinish = () => {
    dialog.close();
    animation.cancel();
  };
}

function setupDialog(dialog) {
  // Когда попап закрылся, возвращаем карточку на место
  dialog.addEventListener("close", () => {
    dialog.classList.remove("closing");
    dialog.source.style.visibility = "";
    tilt(dialog, 0, 0);
    window.removeEventListener("deviceorientation", onTilt); // датчик нужен только пока попап открыт
    if (bookingFilters[current]) showCards(); // бронь могла поменяться, список обновляем
    else markCards();
  });
  // Клавиша Esc тоже закрывает с анимацией
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeDialog(dialog);
  });
  // Клик мимо попапа закрывает его
  dialog.addEventListener("click", (event) => {
    const box = dialog.getBoundingClientRect();
    const outside = event.clientX < box.left || event.clientX > box.right ||
                    event.clientY < box.top || event.clientY > box.bottom;
    if ((event.target === dialog && outside) || event.target.closest(".x")) closeDialog(dialog); // мимо или крестик
  });

  // Палец или мышь: чем дальше от центра, тем сильнее наклон
  dialog.addEventListener("pointermove", (event) => {
    const box = dialog.getBoundingClientRect();
    tilt(dialog, (event.clientX - box.left) / box.width * 2 - 1,
                 (event.clientY - box.top) / box.height * 2 - 1);
  });
  ["pointerup", "pointercancel", "pointerleave"].forEach((name) =>
    dialog.addEventListener(name, () => tilt(dialog, 0, 0)));
}

// Кнопки фильтров
const filtersBox = document.querySelector("#filtersBox");
const pill = document.createElement("span");
pill.className = "pill";
filters.append(pill);

function addFilter(label) {
  const button = document.createElement("button");
  button.textContent = label;
  button.onclick = () => {
    const old = filters.querySelector(".active");
    old.classList.remove("active");
    button.classList.add("active");
    movePill(old, button);
    showCards(label);
    // Подкручиваем ряд, чтобы выбранная кнопка оказалась посередине
    filters.scrollTo({ left: button.offsetLeft - (filters.clientWidth - button.offsetWidth) / 2, behavior: "smooth" });
  };
  filters.append(button);
}

["Всё", ...new Set(items.map((item) => item.cat))].forEach(addFilter);

// Фильтры по броням добавляем один раз, когда бэкенд ответил
function addBookingFilters() {
  if (filters.dataset.booking) return;
  filters.dataset.booking = "1";
  Object.keys(bookingFilters).forEach(addFilter);
  showEdges();
}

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
    <a class="shop button" href="${shop.url}" target="_blank" rel="noopener">
      <svg viewBox="0 0 24 24">${icons[key]}</svg>
      <span><b>${shop.name}</b><small>${shop.about}</small></span>
    </a>`)
  .join("");

setupDialog(popup);
showCards("Всё");
loadBooked(); // и сразу узнаём, что уже забронировали

// ===== ОБЪЁМНЫЙ НАКЛОН =====
let start = null; // как держали телефон, когда открыли попап

// Наклоняем попап: x и y — числа от -1 до 1
function tilt(dialog, x, y) {
  if (calm) return;
  const limit = (n) => Math.max(-1, Math.min(1, n));
  dialog.style.setProperty("--x", limit(x));
  dialog.style.setProperty("--y", limit(y));
}

// Наклон телефона: сравниваем с тем положением, в котором открыли
function onTilt(event) {
  const dialog = document.querySelector("dialog[open]");
  if (!dialog || event.gamma === null) return;
  start = start || { beta: event.beta, gamma: event.gamma };
  tilt(dialog, (event.gamma - start.gamma) / 20, (event.beta - start.beta) / 20);
}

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


// ===== КНОПКА ТЕМЫ =====
document.querySelector("#theme").onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {} // запоминаем выбор
};

// ===== ОКНО «ЧТО НУЖНО ЗНАТЬ» =====
const help = document.querySelector("#help");
setupDialog(help);
const helpButton = document.querySelector("#helpButton");
let timerId;
helpButton.onclick = () => {
  showTimer();
  timerId = setInterval(showTimer, 1000); // таймер тикает только пока окно открыто
  openDialog(help, helpButton); // вылетает из кнопки «?»
};
help.addEventListener("close", () => clearInterval(timerId));

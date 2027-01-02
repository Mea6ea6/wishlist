<div align="center">
  <img src="assets/favicon.svg" width="88" alt="Wishlist icon">

# Wishlist
**A build-free wishlist site with anonymous booking. Fork it and make your own.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](#tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](#tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](#tech-stack)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white)](#tech-stack)

**Live demo:** https://mea6ea6.github.io/wishlist/

</div>

## About
A small wishlist site: gift cards with descriptions, filters, popups, and **anonymous booking** so two friends never buy the same thing. There is no framework and no build step, just HTML, CSS and ES modules, so anyone can take the code, change the name and the list, and publish their own copy on GitHub Pages. The MIT license allows that.

## Screenshots
<p align="center">
  <img src="docs/screenshots/home-light.png" alt="Light theme" width="49%">
  <img src="docs/screenshots/home-dark.png" alt="Dark theme" width="49%">
</p>
<p align="center">
  <img src="docs/screenshots/most-wanted.png" alt="Most wanted filter" width="49%">
  <img src="docs/screenshots/popup.png" alt="Gift popup with booking" width="49%">
</p>
<p align="center">
  <img src="docs/screenshots/mobile.png" alt="Mobile layout" width="30%">
</p>

## Features

- Gift cards with a short text, hashtags and a popup with details
- Filters by category, a **★ priority** filter, and booking filters (booked, free, mine)
- Booking without registration: everyone sees that a gift is taken, only the browser that booked it can cancel
- Light and dark themes, glass interface, popups that fly out of the tapped card with a 3D tilt
- A birthday countdown computed live in the browser
- Responsive layout for phones and desktops, respects "reduce motion"

## Tech stack
- HTML, CSS, vanilla JavaScript (ES modules), no build step
- Self-hosted Inter font (woff2)
- Node.js serverless function with [Vercel Blob](https://vercel.com/docs/vercel-blob) for booking
- GitHub Pages for the site, GitHub Actions for tests

## Project structure

Plain ES modules and CSS files: no build step, so the repository is published to GitHub Pages as it is. All paths are relative and work from a sub-folder such as `https://<name>.github.io/wishlist/`.

```
index.html                page markup, loads the CSS files and js/main.js
assets/                   favicon, touch icon, fonts/ (self-hosted Inter, woff2)
css/
  base/    theme.css      colour tokens for light and dark themes
           fonts.css      @font-face for the self-hosted Inter
           base.css       reset, background, glass surfaces, buttons
           effects.css    hover and press effects (loaded last on purpose)
  layout/  header.css     title, round buttons
  components/
           filters.css    filter bar and the moving drop
           tools.css      booking counter and sort buttons
           cards.css      gift cards and hashtags
           shops.css      shop links at the bottom
           popup.css      popup windows and the booking button
           help.css       «What you should know» window
js/
  main.js                 entry point: wires the features together
  config.js               owner name, API address, birthday, shops
  data/    items.js       categories and the list of gifts
           itemId.js      booking id of a gift
  core/    dom.js         $, html`` template with escaping
           storage.js     safe localStorage
           motion.js      «reduce motion» flag
  ui/      dialog.js      shared popup behaviour (fly-out, close, focus)
           tilt.js        3D tilt by pointer and by phone sensors
           pill.js        the moving drop under the chosen chip (filters and sort)
           itemMarkup.js  picture, hashtags and star of a gift
  features/
    booking/ api.js       the only place that calls the backend
             store.js     booking state and the "bookings" event
             bookBox.js   booking button inside a popup
    cards/   cards.js     draws the cards and booking labels
    filters/ filterState.js  chosen filter and what it lets through
             filterBar.js    buttons, edge shadows
             pill.js         the moving drop
    popup/   itemPopup.js popup of one gift
    help/    help.js      help window
             birthday.js  countdown maths
    shops/   shops.js     shop links
    counter/ counter.js   «Забронировано N из M»
    sort/    sortState.js order of the cards (alphabetical / free first)
             sortBar.js   the two sort buttons
    theme/   theme.js     light / dark button
api/book.js               serverless booking API (Vercel Functions)
tests/                    checks, see below
docs/                     screenshots and the code review
```

Dependencies only point downwards: `features` use `ui`, `core` and `data`; `ui` uses `core`; nothing imports `main.js`. `node tests/modules.mjs` checks this (no cycles, no unused exports).

### How to add a gift

Open `js/data/items.js` and copy a line:

```js
{ cat: "Игры", icon: "🎲", name: "Название", about: "Короткий текст для карточки.", more: "Длинный текст для окна (необязательно).", tags: "слово другое_слово", top: true },
```

`cat` must be one of the keys of `categories`. The list is sorted by name automatically. Texts are escaped, so `&` and quotes are safe. The booking id is `cat/name`; see the note below before renaming a booked gift.

### How booking works

1. On load `loadBooked()` asks `GET /api/book` for the list of booked ids. If the backend answers, the booking filters appear; if not, the site stays a plain list and popups say that booking is unavailable.
2. Each browser makes a random secret token (kept in `localStorage`) and remembers its own bookings (`mine`).
3. The button in a popup sends `POST` (book) or `DELETE` (cancel) with `{ id, token }`. The server stores one blob per booking, named after the id, with the SHA-256 hash of the token inside. Only the same token can cancel it.
4. After every change `store.js` dispatches a `bookings` event on `document`; the cards and the filters listen to it and redraw. On an error (someone was faster, the connection dropped) the list is reloaded and the popup shows a hint.

### Checks

```bash
node --test tests/ids.test.mjs   # fails when a booking id from tests/ids.json is removed or changed (new ids only warn)
node tests/ids.mjs --write       # update tests/ids.json after adding gifts on purpose
npm test                         # API contract + id snapshot + module check (this is what CI runs)
python3 tests/e2e.py OUT_DIR     # Playwright walk-through with a mocked API, writes screenshots + a text report
python3 tests/pixeldiff.py A B   # compares two screenshot folders
```

The end-to-end script needs `pip install playwright pillow` and a Chromium for Playwright. It uses reduced motion, so two runs of the same code give identical screenshots.

## Getting started

The site uses ES modules, so it has to be opened through a web server (not by double-clicking the file):

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Without a reachable API the site works as a plain list and hides the booking buttons.

## Make it yours

1. **Name, API address, birthday, shops:** `js/config.js`.
2. **Gifts and categories:** `js/data/items.js`. Copy a line and change the text. Add `id: "old name"` when you rename a booked gift (see the note below). Add `top: true` to mark a gift as priority, or `img: "images/file.jpg"` for a picture instead of an emoji.
3. **Page texts** (title, help window): `index.html`.
4. **Colours:** `css/base/theme.css`.

> A gift's booking id is `category/id`, where `id` is the optional `id` field of the gift and defaults to its `name`. If you rename a gift that was already booked, put its old name into `id` (for example `id: "Catan", name: "Колонизаторы"`) so the booking stays. Moving a gift to another category still loses its booking.

## Booking backend

Booking is one serverless function, `api/book.js`, that stores one blob per booking in [Vercel Blob](https://vercel.com/docs/vercel-blob). The browser sends a random secret key (kept in `localStorage`); only its SHA-256 hash is stored, so nobody can cancel someone else's booking. No names or other personal data are collected.

To run your own:

1. Import the repository into Vercel as a new project.
2. In the project's **Storage** tab create a private Blob store and connect it (this adds `BLOB_READ_WRITE_TOKEN`). An existing store can be connected to several projects.
3. Add the environment variable `ALLOWED_ORIGIN` with the address of your site, for example `https://your-name.github.io`.
4. Put the project's address into `apiUrl` in `js/config.js`, e.g. `https://your-project.vercel.app/api/book`.

| Method | Description |
|--------|-------------|
| `GET /api/book` | list of booked gift ids |
| `POST /api/book` | book a gift, body `{ id, token }` |
| `DELETE /api/book` | cancel a booking, body `{ id, token }` |

At most 100 bookings are stored.

## Hosting

The site itself is static and is served by GitHub Pages (Settings → Pages → deploy from branch `main`). The API lives on Vercel.

## License
MIT, see [LICENSE](LICENSE).

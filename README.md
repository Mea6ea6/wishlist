# Wishlist

A small, build-free wishlist site: gift cards with descriptions, filters, popups, and **anonymous booking** so two friends never buy the same thing. Fork it, change the name and the list, and you have your own.

**Live demo:** https://mea6ea6.github.io/wishlist/

<p align="center">
  <img src="docs/screenshots/home-light.png" alt="Light theme" width="49%">
  <img src="docs/screenshots/home-dark.png" alt="Dark theme" width="49%">
</p>

## Features

- Gift cards with a short text, hashtags and a popup with details
- Filters by category, a **★ most wanted** filter, and booking filters (booked, free, mine)
- Booking without registration: everyone sees that a gift is taken, only the browser that booked it can cancel
- Light and dark themes, glass interface, popups that fly out of the tapped card with a 3D tilt
- A birthday countdown computed live in the browser
- Responsive layout for phones and desktops, respects "reduce motion"
- No framework and no build step: plain HTML, CSS and ES modules

<p align="center">
  <img src="docs/screenshots/most-wanted.png" alt="Most wanted filter" width="49%">
  <img src="docs/screenshots/popup.png" alt="Gift popup with booking" width="49%">
</p>
<p align="center">
  <img src="docs/screenshots/mobile.png" alt="Mobile layout" width="30%">
</p>

## Project structure

```
index.html            page markup
assets/               favicon and touch icon
css/
  theme.css           colours for light and dark themes
  base.css            reset, background, glass surfaces
  header.css          title, round buttons, filter bar
  cards.css           gift cards, hashtags, shops
  popup.css           popups and the help window
  effects.css         hover and press effects
js/
  main.js             entry point, wires the modules together
  config.js           owner name, API address, birthday, shops
  data/items.js       categories and the list of gifts
  render.js           draws the cards and booking labels
  filters.js          filter buttons and the moving highlight
  itemPopup.js        popup of one gift
  dialog.js           shared popup behaviour (fly-out, close, tilt)
  tilt.js             3D tilt by pointer and by phone sensors
  booking.js          booking state and requests to the API
  help.js             help window and birthday countdown
  cardHtml.js         small markup helpers
  shops.js            shop cards
  theme.js            theme button
  utils.js            storage and DOM helpers
api/book.js           serverless booking API (Vercel Functions)
docs/screenshots/     images used in this README
```

## Run locally

The site uses ES modules, so it has to be opened through a web server (not by double-clicking the file):

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. Without a reachable API the site works as a plain list and hides the booking buttons.

## Make it yours

1. **Name, API address, birthday, shops:** `js/config.js`.
2. **Gifts and categories:** `js/data/items.js`. Copy a line and change the text. Add `id: "old name"` when you rename a booked gift (see the note below). Add `top: true` to mark a gift as most wanted, or `img: "images/file.jpg"` for a picture instead of an emoji.
3. **Page texts** (title, help window): `index.html`.
4. **Colours:** `css/theme.css`.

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

## Tech

HTML, CSS, vanilla JavaScript (ES modules), Node.js serverless function, Vercel Blob.

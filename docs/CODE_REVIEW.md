# Code review

Scope: the whole repository (site, CSS, data, `api/book.js`). Goal of the refactor: clearer structure with **no visual and no behaviour change**.
Data semantics were not touched: booking ids (`cat/(id ?? name)`), item names and order, the API contract (endpoint, payloads, `ALLOWED_ORIGIN`, cap of 100, blob key = base64url(id), SHA-256 token) and `apiUrl`.

## How it was verified

- 55 cards before and after; the list of booking ids is identical (`tests/ids.mjs`).
- Markup of every card and every popup is identical (dump in `tests/e2e.py`), except the two intentional changes below.
- 17 screenshots (desktop/phone, light/dark, filters, popups in every booking state, help window, offline state, hover states) are pixel-identical before and after, except the focus ring noted below.
- The API contract test passes on both the old and the new `api/book.js`; the only new case is the JSON 500.
- No console errors, including with the API down and with animations on.

## Fixed

| Area | Finding | Fix |
|------|---------|-----|
| Structure | 13 flat JS files with mixed responsibilities (`booking.js` held state, network, texts and DOM; `filters.js` held state, DOM and animation) | `core/`, `ui/`, `data/`, `features/*`; booking split into `api` / `store` / `bookBox`, filters into `filterState` / `filterBar` / `pill`, help into `help` / `birthday` |
| Duplication | `document.querySelector("dialog[open]")` in two modules; the `"bookings"` event name in three; `idOf` lived in the booking module; markup helpers imported across features | `hasOpenDialog()`, `onBookingsChange()`, `data/itemId.js`, `ui/itemMarkup.js` |
| XSS | Item data and shop data were put into `innerHTML` unescaped | `html` tagged template escapes every value (`core/dom.js`); trusted SVG icons go through `raw()`. Current data has no HTML, so output is unchanged |
| Magic numbers | Animation durations, tilt range, edge gap, API caps and token lengths inline | Named constants |
| Dead code | `getCurrent`, `online` export, `askMotion`/`onTilt` globals, `closeDialog` / `markCards` / `ALL` exports used only inside their file | Removed or made private; `tests/modules.mjs` keeps it that way |
| Robustness | `setupDialog` close handler assumed `dialog.source` exists | Null check |
| Data | The «Рунбаунд: Третья редакция, В паутине» popup showed the literal text `%s` (`more: "%s"`) | Field removed, the popup now shows the card text. **Intentional visible change** |
| Accessibility | After closing a popup with Esc focus was lost (the card is hidden while the popup is open, so it could not take focus back) | Focus returns to the card if it had it. Pointer users see nothing; keyboard users get the normal focus ring on that card. **Intentional visible change** |
| Accessibility | No names for the filter bar, filter state, popup and help window | `aria-label` on the bar, `aria-pressed` on filter buttons, `aria-label` on the popup, `aria-labelledby` on the help window |
| CSS | One file per theme/section with Russian comments, stale comment mentioning `script.js`, loose colours (`#fff`, `#8d8d96`, `rgba(...)` in several places), `.star` and the title clamp appended at the end of `cards.css`, shops inside `cards.css`, help inside `popup.css` | `base/`, `layout/`, `components/`; colours moved to tokens in `base/theme.css`; selectors with a special specificity kept as they were |
| API | Comments in two languages, numbers inline; an unexpected storage error gave a 500 without CORS headers, so the browser reported a CORS failure | Constants, English comments, `guard()` answers JSON 500 with the CORS headers (the site treats it like «booking unavailable», as before) |
| Config | The birthday time zone `Asia/Yerevan` was hidden in `help.js` | `birthday.timeZone` in `config.js` |
| Tests | Test scripts lived outside the repository | `tests/` (API contract, module check, id dump, end-to-end with mocked API, pixel diff) |

Checked and fine: both files in `assets/` are used; every CSS class is used by the markup or the scripts; no gift appears twice (two gifts share the name «Эпические схватки магов», but in different categories: a game and its expansion, so their ids differ); all gifts have `cat`, `icon`, `about`, `tags`; `icon` and `img` are never both missing; the booking filters and the booking button hide correctly when the API is down.

## Left as it is, and why

- **`calm` (reduced motion) is read once at load.** Making it live would change behaviour; a page reload picks up a changed system setting.
- **`img` support has no images.** The README mentions `img: "images/file.jpg"` but there is no such folder and no gift uses it. When images appear they need `loading="lazy"`, `width`/`height` and a real `alt`; the markup currently uses `alt=""`.
- **The emoji in `.picture` is not `aria-hidden`.** Adding it changes the card markup; harmless for screen readers because the name follows.
- **Focus is not restored when a booking filter re-renders the list** while a popup is closed (the card is a new element). Rare.
- **A stale `box` in `bookBox.js`:** if a popup is reopened for another gift while a request is in flight, the old box is updated, which is invisible.
- **No rate limiting in the API.** The cap of 100 bookings limits the damage; real limiting needs a Vercel feature or a store and would change the API.
- **`bookedIds()` is called twice on a conflict** (cap check, then conflict check). The contract does not change, the cost is small.
- **`apiUrl` is public and the origin check is only CORS.** Anyone can call the API directly; that is inherent in a no-login design.
- **Tilt cost is low** (CSS variables on one element, only while a popup is open); no change needed.

## Recommendations (by priority)

1. Add a `<noscript>` message: without JavaScript the page is empty.
2. Rate limiting for `POST`/`DELETE` (Vercel firewall rules are enough, no code).
3. Run `node --test tests/api.test.mjs` and `node tests/modules.mjs` in a GitHub Action on every push (no build needed).
4. When photos are added: `loading="lazy"`, explicit sizes, `alt` text from the gift name.
5. Give the card list `role="list"`/`listitem` or use `<ul>` so screen readers announce the number of gifts.
6. Cache the booking list for a few seconds on the server (`Cache-Control: no-store` is set now) if traffic grows.

## Round 2: self-hosted font

Inter is now served from `assets/fonts/` (npm `@fontsource/inter` 6.0.1, SIL OFL licence file included): static woff2 files for the weights the CSS uses (400, 600, 800), latin and cyrillic subsets only, 6 files, about 112 kB in total, loaded on demand through `unicode-range`. `css/base/fonts.css` has the `@font-face` rules with `font-display: swap`; the Google Fonts `<link>` is gone and the cyrillic 400 file is preloaded (relative paths, so it works from `/wishlist/`).
Static weights, not the variable font, on purpose: `<b>` asks for weight 700, which with the old Google CSS (400/600/800) resolved to the 800 file; a variable font would have drawn a real 700 and changed the look.
**Verification and its limit:** the sandbox cannot reach Google, so the old page was compared against itself with the Google request answered by a stub that serves the same files (`WL_FONTS_FROM` in `tests/e2e.py`). The old code with the files loaded locally and the new code are pixel-identical (0 differences in 17 screenshots, same markup dump). Against the stub-delivered baseline the only differences are sub-pixel text offsets in the filter chip row (all box positions are equal), a delivery-timing effect of the stub; that row also flickers by a sub-pixel between two runs of the same code now and then. Google's own file for Inter may differ slightly from fontsource's, which could not be compared.

## Round 3: counter and sort

A line «Забронировано N из M» and two sort buttons («По алфавиту», «Сначала свободные») sit under the filters (`js/features/counter`, `js/features/sort`, `css/components/tools.css`). N counts gifts the backend reports as booked, M is the number of gifts; while the backend is loading or down the line shows «—» for N, and it is hidden when `apiUrl` is empty. The sort buttons reuse the filter chip look and the same moving drop (`js/ui/pill.js`, moved out of `filters/`); «Сначала свободные» is disabled until the backend has answered, because without it every gift counts as free. The order inside each group stays alphabetical (stable partition of the sorted list), and the list is redrawn after a popup closes, so a gift you just booked moves down. On phones the counter stacks above the sort buttons (checked at 390 and 320 px, no horizontal scroll).
The rest of the page is pixel-identical to before (with the new row hidden, the only difference is the known sub-pixel flicker of the filter chip text).
Finding while testing: the old test mock used the booking id `Дополнения/Root: The Underworld Expansion`, which no longer exists. The gift is now «Корни: Подземный мир» without an `id`, so a booking made under the old English name would no longer show. If such a booking exists on the server, add `id: "Root: The Underworld Expansion"` to that gift (not changed here: it would alter data semantics). The test mock now uses the current id.

## Round 3: CI and the id snapshot

`.github/workflows/ci.yml` runs `npm test` on every push and pull request (API contract, id snapshot, module check). `package-lock.json` is git-ignored in this repository, so CI uses `npm install`. The browser test runs only on demand.
`tests/ids.json` is a snapshot of all booking ids. `tests/ids.test.mjs` fails when an id from the snapshot is removed or changed and only warns about new ids; after adding a gift on purpose run `node tests/ids.mjs --write` and commit the snapshot.

"""End-to-end check with a mocked booking API (Playwright, Python).

Usage: python3 tests/e2e.py OUT_DIR
Serves the repo on a local port, mocks the API, walks through the main flows,
prints a text report (compare two runs with diff) and writes screenshots to OUT_DIR.
Screenshots use reduced motion, so two runs of the same code are pixel-identical.
"""
import asyncio, functools, http.server, json, os, sys, threading
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else "/tmp/wl-out"
os.makedirs(OUT, exist_ok=True)
# Baseline of the old Google Fonts setup: WL_FONTS_FROM=<repo with css/base/fonts.css and assets/fonts> makes the
# request to fonts.googleapis.com answer with the same @font-face rules and files, so an old commit can be
# compared pixel by pixel with the self-hosted version (the sandbox cannot reach Google).
FONTS_FROM = os.environ.get("WL_FONTS_FROM")
BOOKED = ["Игры/Catan", "Дополнения/Корни: Подземный мир"]


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=server.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{server.server_address[1]}/index.html"


async def page(browser, viewport, *, theme="light", motion="reduce", api="ok", touch=False):
    ctx = await browser.new_context(viewport=viewport, color_scheme=theme, reduced_motion=motion,
                                    has_touch=touch, is_mobile=touch)
    pg = await ctx.new_page()
    pg.errors = []
    pg.on("pageerror", lambda e: pg.errors.append(str(e)))
    pg.on("console", lambda m: pg.errors.append(m.text) if m.type == "error"
          and not any(s in m.text for s in ("fonts", "ERR_", "Failed to load resource")) else None)
    posts = []
    pg.posts = posts

    async def mock(route):
        req = route.request
        h = {"access-control-allow-origin": "*", "access-control-allow-headers": "*",
             "access-control-allow-methods": "*", "content-type": "application/json"}
        if api == "down":
            return await route.abort()
        if req.method == "OPTIONS":
            return await route.fulfill(status=204, headers=h)
        if req.method == "GET":
            return await route.fulfill(status=200, headers=h, body=json.dumps({"booked": BOOKED}))
        posts.append((req.method, req.post_data_json["id"], len(req.post_data_json["token"]) > 15))
        if api == "conflict":
            return await route.fulfill(status=409, headers=h, body='{"error":"taken"}')
        return await route.fulfill(status=200, headers=h, body="{}")

    await pg.route("**/wishlist-ten-lilac.vercel.app/**", mock)
    if FONTS_FROM:
        css = open(f"{FONTS_FROM}/css/base/fonts.css").read().replace("../../assets/fonts/", "https://fonts.test/f/")

        async def google_css(route):
            await route.fulfill(status=200, content_type="text/css", body=css)

        async def font_file(route):
            name = route.request.url.rsplit("/", 1)[1]
            await route.fulfill(status=200, content_type="font/woff2", headers={"access-control-allow-origin": "*"},
                                body=open(f"{FONTS_FROM}/assets/fonts/{name}", "rb").read())

        await pg.route("**/fonts.googleapis.com/**", google_css)
        await pg.route("https://fonts.test/f/*", font_file)
    else:
        await pg.route("**/fonts.googleapis.com/**", lambda r: r.abort())
    await pg.goto(URL)
    await pg.wait_for_selector(".card")
    await pg.evaluate("Promise.all([...document.fonts].map((f) => f.load().catch(() => null))).then(() => document.fonts.ready)")
    await pg.wait_for_timeout(700)
    return pg


async def shot(pg, name):
    # the birthday countdown ticks every second: hide it so screenshots are comparable
    await pg.add_style_tag(content="#timer{visibility:hidden}")
    await pg.screenshot(path=f"{OUT}/{name}.png")


async def click_filter(pg, text):
    await pg.click(f"#filters button:has-text('{text}')")
    await pg.mouse.move(2, 2)  # no card under the pointer: hover transitions would make screenshots flaky
    await pg.wait_for_timeout(600)


async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        D, M = {"width": 1440, "height": 900}, {"width": 390, "height": 844}

        # Desktop, light: filters, popup, booking flow, help window
        pg = await page(b, D)
        print("desktop cards", await pg.locator(".card").count(), await pg.locator("#filters button").all_inner_texts())
        print("Inter loaded:", await pg.evaluate("['400','600','800'].every(w => document.fonts.check(w + ' 14px Inter', 'Ёё Aa'))"),
              "families used:", await pg.evaluate("[...new Set([...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + ' ' + f.weight))].sort().join(', ')"))
        await shot(pg, "desktop-light")
        for label in ["Забронированные", "★", "Дополнения", "Не забронированные", "Мои брони", "Всё"]:
            await click_filter(pg, label)
            print("filter", label, await pg.locator(".card").count(), await pg.locator(".card.booked").count())
            if label in ("★", "Забронированные"):
                await shot(pg, "filter-" + ("top" if label == "★" else "booked"))
        await pg.click(".card:has-text('Корни: Мародёры')")
        await pg.wait_for_timeout(500)
        await shot(pg, "popup-free")
        print("popup text", (await pg.inner_text("#popup")).replace("\n", " | ")[:200])
        await pg.click("#popup .book.primary")
        await pg.wait_for_timeout(500)
        print("after book:", (await pg.inner_text("#popup .bookbox")).strip(), pg.posts)
        await shot(pg, "popup-mine")
        await pg.keyboard.press("Escape")
        await pg.wait_for_timeout(500)
        print("open dialogs after Esc:", await pg.locator("dialog[open]").count(), "booked cards:", await pg.locator(".card.booked").count())
        await click_filter(pg, "Мои брони")
        print("mine", await pg.locator(".card").count())
        await click_filter(pg, "Всё")
        await pg.click(".card:has-text('Колонизаторы')")
        await pg.wait_for_timeout(500)
        print("taken popup:", (await pg.inner_text("#popup .bookbox")).strip(), await pg.locator("#popup .book[disabled]").count())
        await shot(pg, "popup-taken")
        await pg.click("#popup .x")
        await pg.wait_for_timeout(500)
        await pg.click(".card:has-text('Корни: Мародёры')")
        await pg.wait_for_timeout(400)
        await pg.click("#popup .book.primary")  # cancel my booking
        await pg.wait_for_timeout(400)
        print("after cancel:", (await pg.inner_text("#popup .bookbox")).strip(), pg.posts[-1][0])
        await pg.mouse.click(5, 5)  # outside click closes
        await pg.wait_for_timeout(500)
        print("outside click closes:", await pg.locator("dialog[open]").count() == 0)
        await pg.click("#helpButton")
        await pg.wait_for_timeout(500)
        print("help:", (await pg.inner_text("#birthday")).replace("\n", " ")[:20] != "")
        await shot(pg, "help")
        await pg.keyboard.press("Escape")
        await pg.wait_for_timeout(500)
        await pg.click("#theme")
        await pg.wait_for_timeout(300)
        print("theme after click:", await pg.evaluate("document.documentElement.dataset.theme"))
        print("errors", pg.errors)

        # Counter and sort
        print("counter:", await pg.inner_text("#counter"), "| sort:", await pg.locator("#sort button").all_inner_texts(),
              "| free-first enabled:", await pg.locator("#sort button >> nth=1").is_enabled())
        names = "[...document.querySelectorAll('.card')].map(c => c.dataset.id)"
        alpha = await pg.evaluate(names)
        await pg.click("#sort button:has-text('Сначала свободные')")
        await pg.mouse.move(2, 2)
        await pg.wait_for_timeout(600)
        free_first = await pg.evaluate(names)
        flags = await pg.evaluate("[...document.querySelectorAll('.card')].map(c => c.classList.contains('booked'))")
        print("free first: booked at the end", flags == [False] * 53 + [True] * 2, "| free part keeps alphabetical order",
              free_first[:53] == [i for i in alpha if i not in BOOKED], "| booked part alphabetical", free_first[53:] == [i for i in alpha if i in BOOKED],
              "| same cards", sorted(free_first) == sorted(alpha))
        await shot(pg, "sort-free-first")
        await pg.click(".card:has-text('Корни: Мародёры')")
        await pg.wait_for_timeout(500)
        await pg.click("#popup .book.primary")
        await pg.wait_for_timeout(500)
        print("counter after booking:", await pg.inner_text("#counter"))
        await pg.keyboard.press("Escape")
        await pg.wait_for_timeout(600)
        print("booked card moved to the end:", (await pg.evaluate(names))[-3:] .count("Дополнения/Корни: Мародёры") == 1,
              "| cards", await pg.locator(".card").count())
        await pg.click(".card:has-text('Корни: Мародёры')")
        await pg.wait_for_timeout(400)
        await pg.click("#popup .book.primary")
        await pg.wait_for_timeout(400)
        await pg.keyboard.press("Escape")
        await pg.wait_for_timeout(600)
        print("counter after cancel:", await pg.inner_text("#counter"), "| back among free:", (await pg.evaluate(names))[:53] == [i for i in alpha if i not in BOOKED])
        await pg.click("#sort button:has-text('По алфавиту')")
        await pg.wait_for_timeout(600)
        print("alphabetical again:", await pg.evaluate(names) == alpha)

        # Markup of every card and every popup must stay the same: hash + dump for diffing
        dump = await pg.evaluate("""async () => {
          const out = {cards: [], popups: []};
          for (const card of document.querySelectorAll('.card')) {
            out.cards.push([card.dataset.id, card.innerHTML]);
            card.click();
            await new Promise((r) => setTimeout(r, 30));
            out.popups.push(document.querySelector('#popup').innerHTML);
            document.querySelector('#popup .x').click();
            await new Promise((r) => setTimeout(r, 30));
          }
          return out;
        }""")
        json.dump(dump, open(f"{OUT}/dump.json", "w"), ensure_ascii=False, indent=1)
        print("dump", len(dump["cards"]), len(dump["popups"]), "open dialogs", await pg.locator("dialog[open]").count())

        # Desktop, dark; phone; phone dark
        pg = await page(b, D, theme="dark"); await shot(pg, "desktop-dark"); print("errors", pg.errors)
        pg = await page(b, M)
        print("mobile cards", await pg.locator(".card").count())
        await shot(pg, "mobile-light")
        await pg.click(".card >> nth=3")
        await pg.wait_for_timeout(500)
        await shot(pg, "mobile-popup")
        print("errors", pg.errors)
        pg = await page(b, M, theme="dark"); await shot(pg, "mobile-dark")

        # Dark theme popups and hover states (colours differ from the light theme)
        pg = await page(b, D, theme="dark")
        await pg.click(".card:has-text('Корни: Мародёры')")
        await pg.wait_for_timeout(500)
        await pg.hover("#popup .x")
        await pg.wait_for_timeout(500)
        await shot(pg, "popup-dark-hover-x")
        await pg.mouse.move(700, 500)
        await pg.wait_for_timeout(300)
        await pg.hover("#popup .book")
        await pg.wait_for_timeout(500)
        await shot(pg, "popup-dark-hover-book")
        await pg.keyboard.press("Escape")
        await pg.wait_for_timeout(400)
        await pg.hover("#filters button:has-text('Игры')")
        await pg.wait_for_timeout(500)
        await shot(pg, "dark-hover-filter")
        await pg.click("#helpButton")
        await pg.wait_for_timeout(500)
        await shot(pg, "help-dark")

        # Phone: counter and sort fit the screen
        pg = await page(b, M)
        print("mobile tools:", await pg.inner_text("#counter"), "| overflow", await pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))
        await pg.evaluate("document.querySelector('#tools').scrollIntoView({block: 'center'})")
        await pg.mouse.move(2, 2)
        await pg.wait_for_timeout(400)
        await shot(pg, "mobile-tools")
        await pg.click("#sort button >> nth=1")
        await pg.wait_for_timeout(500)
        print("mobile free first first card booked:", await pg.evaluate("document.querySelector('.card').classList.contains('booked')"))
        pg = await page(b, {"width": 320, "height": 640})
        print("320px overflow", await pg.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth"))

        # Phone: help window must scroll on a short screen
        pg = await page(b, {"width": 390, "height": 600}, touch=True)
        await pg.tap("#helpButton")
        await pg.wait_for_timeout(600)
        print("help scroll", await pg.evaluate("(()=>{const d=document.querySelector('#help');d.scrollTop=9999;return [d.scrollHeight>d.clientHeight,d.scrollTop>0]})()"))
        await shot(pg, "mobile-help")

        # Backend down: no booking filters, popup explains
        pg = await page(b, D, api="down")
        print("down counter:", await pg.inner_text("#counter"), "| free-first enabled:", await pg.locator("#sort button >> nth=1").is_enabled())
        print("down filters", await pg.locator("#filters button").all_inner_texts())
        await pg.click(".card >> nth=0")
        await pg.wait_for_timeout(400)
        print("down popup:", (await pg.inner_text("#popup .bookbox")).strip())
        await shot(pg, "popup-offline")
        print("errors", pg.errors)

        # Conflict: someone was faster
        pg = await page(b, D, api="conflict")
        await pg.click(".card:has-text('Корни: Мародёры')")
        await pg.wait_for_timeout(400)
        await pg.click("#popup .book.primary")
        await pg.wait_for_timeout(500)
        print("conflict:", (await pg.inner_text("#popup .bookbox")).replace("\n", " | "))

        # With animations on: popup opens and closes without errors
        pg = await page(b, D, motion="no-preference")
        await pg.click(".card >> nth=1")
        await pg.wait_for_timeout(900)
        await pg.keyboard.press("Escape")
        await pg.wait_for_timeout(700)
        print("animated close:", await pg.locator("dialog[open]").count() == 0, "hidden cards:",
              await pg.evaluate("[...document.querySelectorAll('.card')].filter(c=>c.style.visibility==='hidden').length"), pg.errors)
        await b.close()

asyncio.run(main())

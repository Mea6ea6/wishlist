"""Regenerates the screenshots used in README.md (docs/screenshots). Usage: python3 tests/readme_screenshots.py
The booking API is mocked, so two gifts look booked."""
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import asyncio, json, http.server, threading, functools
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(Q,directory=ROOT))
threading.Thread(target=srv.serve_forever,daemon=True).start()
from playwright.async_api import async_playwright
BOOKED=["Игры/Catan","Дополнения/Корни: Подземный мир"]
OUT=ROOT+"/docs/screenshots/"
async def mk(b,vp,theme="light"):
    ctx=await b.new_context(viewport=vp,color_scheme=theme)
    pg=await ctx.new_page()
    async def h(route):
        hd={"access-control-allow-origin":"*","access-control-allow-headers":"*","content-type":"application/json"}
        if route.request.method=="OPTIONS": return await route.fulfill(status=204,headers=hd)
        return await route.fulfill(status=200,headers=hd,body=json.dumps({"booked":BOOKED}))
    await pg.route("**/wishlist-ten-lilac.vercel.app/**",h)
    await pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    await pg.goto(f"http://127.0.0.1:{srv.server_address[1]}/index.html"); await pg.wait_for_selector(".card"); await pg.evaluate("document.fonts.ready"); await pg.wait_for_timeout(900)
    return pg
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        d={"width":1440,"height":900}; m={"width":390,"height":844}
        pg=await mk(b,d); await pg.screenshot(path=OUT+"home-light.png")
        await pg.click("#filters button:has-text('★')"); await pg.wait_for_timeout(500)
        await pg.evaluate("window.scrollTo(0,330)"); await pg.wait_for_timeout(300)
        await pg.screenshot(path=OUT+"most-wanted.png")
        await pg.evaluate("window.scrollTo(0,0)")
        await pg.click(".card:has-text('Корни: Мародёры')"); await pg.wait_for_timeout(900)
        await pg.screenshot(path=OUT+"popup.png")
        pg=await mk(b,d,"dark"); await pg.screenshot(path=OUT+"home-dark.png")
        pg=await mk(b,m); await pg.screenshot(path=OUT+"mobile.png")
        await b.close()
asyncio.run(main())

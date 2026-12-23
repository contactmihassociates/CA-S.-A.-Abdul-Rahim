// Builds public/og-image.png (1200x630) in the site's green and blue style, with the CA India logo on its white background.
// Uses the site font through a local Chrome; set CHROME if it is installed elsewhere.
import fs from 'node:fs';
import { chromium } from 'playwright-core';
const b64 = (f) => fs.readFileSync(f).toString('base64');
const html = `<style>
@font-face { font-family: A; src: url(data:font/woff2;base64,${b64('public/fonts/anek-latin.woff2')}); font-weight: 400 700; font-stretch: 75% 100%; }
* { margin: 0; box-sizing: border-box; }
body { width: 1200px; height: 630px; background: #e6efe3; font-family: A; color: #14181d; padding: 64px 72px 0; position: relative; }
p { font-size: 34px; line-height: 1.35; }
.k { color: #1b3fae; font-weight: 650; font-size: 30px; }
h1 { font-size: 112px; line-height: .95; white-space: nowrap; font-stretch: 78%; font-weight: 700; letter-spacing: -.018em; margin: 48px 0 48px; }
.l { position: absolute; right: 72px; top: 72px; width: 280px; height: 280px; background: #fff; border-top: 6px solid #1b3fae; display: grid; place-items: center; }
.l img { width: 226px; }
.f { position: absolute; left: 0; right: 0; bottom: 0; background: #fff; border-top: 12px double #1b3fae; padding: 20px 72px 18px; color: #1b3fae; font-weight: 650; font-size: 32px; }
</style><p class="k">Chartered Accountant · Since 1985</p><h1>CA S. A. Abdul Rahim</h1>
<p>Income tax · TDS · GST · Audit · Registrations</p><p>Shastri Nagar, Adyar, Chennai</p>
<div class="l"><img src="data:image/png;base64,${b64('public/ca-logo.png')}"></div><div class="f">casaabdulrahim.in</div>`;
const browser = await chromium.launch({ executablePath: process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og-image.png' });
await browser.close();
console.log('og-image.png written');

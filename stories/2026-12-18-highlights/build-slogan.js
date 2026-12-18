// What is Luar 4: the brand slogan as a closing Story frame.
// Uses the official stacked lockup (copied from luarapp resources/brand/social/src/luar-lockup-stacked.html).
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const src = fs.readFileSync(path.join(__dirname, 'lockup-stacked.html'), 'utf8');
const head = src.match(/<link[^>]+>/)[0];
const body = src.match(/<body>([\s\S]*)<\/body>/)[1];
const html = `<!doctype html><html><head><meta charset="utf-8">${head}<style>html,body{margin:0}
body{width:1080px;height:1920px;background:#FAF8F4;display:flex;align-items:center;justify-content:center;overflow:hidden}
.w{transform:translateY(-60px)}</style></head><body><div class="w">${body}</div></body></html>`;
(async () => {
  const f = path.join(__dirname, '_slogan.html'); fs.writeFileSync(f, html);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + f); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1000);
  await p.screenshot({ path: path.join(__dirname, 'what-is-luar-4.png') });
  await b.close(); fs.unlinkSync(f);
})();

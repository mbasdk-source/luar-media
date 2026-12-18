// Profile Highlights for @luarapp.app (18 Dec 2026).
// Renders 3 Highlight covers and 5 new Story frames (How it works x3, Waitlist x2)
// in the style of stories/2026-12-10-what-is-luar. Needs tile.png (the logo tile).
// Run: node build.js  -> writes PNGs into ./out
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const INK = '#3F3931', MUT = '#6F6860', BG = '#FAF8F4', SKY = '#D6E8F2', PEACH = '#F9DCCB', LINE = '#E8DFD1';
const tile = 'data:image/png;base64,' + fs.readFileSync(path.join(__dirname, 'tile.png')).toString('base64');

const css = `
html,body{margin:0;background:${BG}}
.s{position:relative;width:1080px;height:1920px;background:${BG};overflow:hidden;display:none;color:${INK}}.s.on{display:block}
.vis{position:absolute;left:0;right:0;top:250px;height:820px;display:flex;align-items:center;justify-content:center}
.txt{position:absolute;left:90px;right:90px;top:1150px;text-align:center}
.step{display:inline-flex;align-items:center;justify-content:center;width:84px;height:84px;border-radius:50%;background:${SKY};font:500 44px/1 Outfit;margin-bottom:34px}
h1{margin:0;font:500 84px/1.12 Outfit;letter-spacing:-0.01em}
p{margin:36px 0 0;font:400 48px/1.35 "Instrument Sans";color:${MUT}}
.card{background:#fff;border-radius:44px;box-shadow:0 14px 40px rgba(63,57,49,.10);padding:48px}
.av{width:96px;height:96px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:500 42px/1 Outfit;border:6px solid #fff;box-shadow:0 4px 12px rgba(63,57,49,.12)}
.b{background:${SKY}}.p{background:${PEACH}}
.lbl{font:500 32px/1.2 "Instrument Sans";color:${MUT}}
.pill{display:inline-flex;align-items:center;gap:12px;border-radius:999px;padding:14px 26px;font:600 32px/1 "Instrument Sans"}
.s.on.cover{display:flex;align-items:center;justify-content:center}
`;

const avs = (list, size = 96, overlap = 22) => `<div style="display:flex">${list.map(([l, c], i) =>
  `<div class="av ${c}" style="width:${size}px;height:${size}px;font-size:${Math.round(size * .44)}px;margin-left:${i ? -overlap : 0}px">${l}</div>`).join('')}</div>`;

// ---- How it works 1: start a trip, share one link
const hw1 = `<div class="s"><div class="vis"><div class="card" style="width:800px">
  <div class="lbl">New trip</div>
  <div style="font:500 60px/1.15 Outfit;margin-top:10px">Our long weekend away</div>
  <div style="margin-top:44px;background:${BG};border-radius:28px;padding:28px 32px">
    <div class="lbl">Your invite link</div>
    <div style="font:500 40px/1.2 'Instrument Sans';margin-top:8px">luarapp.app/invite/…</div>
  </div>
  <div style="margin-top:30px;display:flex;align-items:center;justify-content:space-between">
    ${avs([['A', 'b'], ['M', 'p'], ['S', 'p'], ['+', 'b']])}
    <span class="pill" style="background:${INK};color:${BG}">Share the link</span>
  </div></div></div>
  <div class="txt"><div class="step">1</div><h1>Start a trip.<br>Share one link.</h1><p>Your friends join from the group chat. Two to eight of you.</p></div></div>`;

// ---- How it works 2: everyone marks free days on one calendar
// May with no year: the 1st falls on a Saturday (Mon-first grid, 5 blanks).
const free = { // day -> who is free
  1: 'AM', 2: 'A', 7: 'MS', 8: 'AS', 9: 'S', 14: 'AMS', 15: 'AMS', 16: 'AMS', 21: 'M', 22: 'AM', 23: 'A', 28: 'S', 29: 'MS', 30: 'M'
};
const col = { A: SKY, M: PEACH, S: '#EFC3A8' };
let cells = '';
for (let i = 0; i < 5; i++) cells += '<div></div>';
for (let d = 1; d <= 31; d++) {
  const who = free[d] || '';
  const all = who.length === 3;
  cells += `<div style="height:104px;border-radius:22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;${all ? `background:${INK};color:${BG}` : ''}">
    <span style="font:500 34px/1 'Instrument Sans'">${d}</span>
    <span style="display:flex;gap:5px;height:14px">${[...who].map(w => `<i style="width:14px;height:14px;border-radius:50%;background:${col[w]}"></i>`).join('')}</span></div>`;
}
const hw2 = `<div class="s"><div class="vis"><div class="card" style="width:860px;padding:40px 40px 34px">
  <div style="display:flex;justify-content:space-between;align-items:center">
    <div style="font:500 54px/1 Outfit">May</div>
    <div style="display:flex;gap:18px" class="lbl">${[['A', SKY], ['M', PEACH], ['S', '#EFC3A8']].map(([l, c]) => `<span style="display:flex;align-items:center;gap:8px"><i style="width:22px;height:22px;border-radius:50%;background:${c}"></i>${l}</span>`).join('')}</div>
  </div>
  <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;margin-top:28px;text-align:center">
    ${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<div class="lbl" style="font-size:28px;padding-bottom:6px">${d}</div>`).join('')}${cells}
  </div></div></div>
  <div class="txt"><div class="step">2</div><h1>Everyone marks<br>the days they’re free.</h1><p>Luar finds the weekend you can all go.</p></div></div>`;

// ---- How it works 3: three places with direct flights, vote, reveal
const place = (name, votes, top) => `<div class="card" style="padding:34px 40px;display:flex;align-items:center;justify-content:space-between;${top ? `box-shadow:0 0 0 6px ${INK},0 14px 40px rgba(63,57,49,.14)` : ''}">
  <div><div style="font:500 58px/1 Outfit">${name}</div>
  <div style="margin-top:16px;display:flex;gap:12px"><span class="pill" style="background:${SKY};padding:10px 20px;font-size:28px">Direct for all 3</span><span class="pill" style="background:${PEACH};padding:10px 20px;font-size:28px">Fair price</span></div></div>
  ${votes.length ? avs(votes, 76, 18) : ''}</div>`;
const hw3 = `<div class="s"><div class="vis"><div style="width:840px;display:flex;flex-direction:column;gap:26px">
  ${place('Rome', [['A', 'b'], ['M', 'p'], ['S', 'p']], true)}${place('Lisbon', [], false)}${place('Milan', [], false)}
  </div></div>
  <div class="txt"><div class="step">3</div><h1>Three places.<br>You vote.</h1><p>Each one has direct flights for all of you and a fair price for the group.</p></div></div>`;


// ---- How it works 4: the reveal
const hw4 = `<div class="s"><div class="vis"><div class="card" style="width:820px;text-align:center;background:${PEACH};padding:70px 48px">
  <div class="lbl" style="color:${INK}">You’re going to</div>
  <div style="font:500 150px/1 Outfit;margin-top:20px">Rome</div>
  <div style="font:500 40px/1.2 'Instrument Sans';margin-top:30px">14–16 May · all free · all can reach it</div>
  <div style="display:flex;justify-content:center;margin-top:44px">${avs([['A', 'b'], ['M', 'b'], ['S', 'b']])}</div>
  </div></div>
  <div class="txt"><div class="step">4</div><h1>The reveal.</h1><p>Everyone finds out together. It’s a trip now, not a “we should”.</p></div></div>`;

// ---- What is Luar 1: the idea (sky ground, so it never looks like a step)
const wil1 = `<div class="s" style="background:${SKY}">
  <img src="${tile}" style="position:absolute;left:400px;top:330px;width:280px;height:280px;border-radius:64px;box-shadow:0 0 0 10px ${BG}">
  <div style="position:absolute;left:0;right:0;top:680px;text-align:center;font:500 130px/1 Outfit;letter-spacing:-0.01em">luar</div>
  <div class="txt" style="top:900px"><h1>Trips for friends who live in different cities.</h1>
  <p style="color:${INK}">You bring the group.<br>Luar finds the place.</p></div></div>`;

// ---- Waitlist 1: join (Max adds a link sticker in the gap)
const arrow = `<svg width="70" height="90" viewBox="0 0 70 90" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M35 6v74M10 56l25 26 25-26"/></svg>`;
const wl1 = `<div class="s">
  <img src="${tile}" style="position:absolute;left:420px;top:300px;width:240px;height:240px">
  <div class="txt" style="top:640px"><h1>Be the first in your group to plan with Luar.</h1>
  <p>We’re building it now.<br>Join the waitlist. It’s free.</p>
  <div style="margin-top:60px;font:600 46px/1 'Instrument Sans';color:${INK}">Tap the link</div>
  <div style="margin-top:24px">${arrow}</div></div></div>`;

// ---- Waitlist 2: send it to the group (link sticker to luarapp.app/go)
const chat = (who, c, msg, right) => `<div style="display:flex;gap:16px;align-items:flex-end;${right ? 'flex-direction:row-reverse' : ''}">
  <div class="av ${c}" style="width:76px;height:76px;font-size:34px">${who}</div>
  <div style="background:${right ? SKY : '#fff'};border-radius:34px;padding:24px 32px;font:400 40px/1.3 'Instrument Sans';box-shadow:0 6px 18px rgba(63,57,49,.08);max-width:600px">${msg}</div></div>`;
const wl2 = `<div class="s"><div class="vis" style="top:230px"><div style="width:860px;display:flex;flex-direction:column;gap:26px">
  ${chat('M', 'p', 'We should do a weekend!', false)}
  ${chat('S', 'p', 'Yes!! When?', false)}
  ${chat('A', 'b', 'Not again. Joining this:', true)}
  <div style="align-self:flex-end;margin-right:92px;display:flex;align-items:center;gap:22px;background:#fff;border-radius:30px;padding:20px 30px 20px 20px;box-shadow:0 6px 18px rgba(63,57,49,.08)">
    <img src="${tile}" style="width:84px;height:84px"><div><div style="font:500 38px/1.1 Outfit">luar</div><div class="lbl" style="font-size:30px;margin-top:4px">Join the waitlist</div></div></div>
  </div></div>
  <div class="txt" style="top:1060px"><h1>Got a group chat full of “we should”?</h1>
  <p>Send them the waitlist, so your first trip is planned together.</p>
  <div style="margin-top:50px;font:600 46px/1 'Instrument Sans';color:${INK}">Tap the link, send it on</div>
  <div style="margin-top:24px">${arrow}</div></div></div>`;

// ---- Covers: Instagram shows the centre as a circle, so the icon sits in the middle third
const moon = `<svg width="300" height="300" viewBox="0 0 100 100"><path d="M62 14a38 38 0 1 0 24 58A32 32 0 0 1 62 14z" fill="${INK}"/></svg>`;
const route = `<svg width="320" height="320" viewBox="0 0 100 100" fill="none" stroke="${INK}" stroke-linecap="round" stroke-linejoin="round">
  <path d="M22 76 Q30 40 60 46 T78 22" stroke-width="5" stroke-dasharray="1 11"/>
  <circle cx="22" cy="78" r="9" fill="${INK}" stroke="none"/>
  <path d="M78 36c-8-9-12-15-12-21a12 12 0 0 1 24 0c0 6-4 12-12 21z" fill="${INK}" stroke="none"/><circle cx="78" cy="15" r="4.5" fill="${PEACH}" stroke="none"/></svg>`;
const ticket = `<svg width="320" height="320" viewBox="0 0 100 100" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
  <path d="M14 30h72v12a8 8 0 0 0 0 16v12H14V58a8 8 0 0 0 0-16z"/><path d="M62 32v6M62 47v6M62 62v6" stroke-width="5"/>
  <path d="M30 50l6 6 12-13" stroke-width="6"/></svg>`;
const cover = (bg, icon) => `<div class="s cover" style="background:${bg}">${icon}</div>`;

const frames = [
  ['what-is-luar-1', wil1], ['how-it-works-1', hw1], ['how-it-works-2', hw2], ['how-it-works-3', hw3], ['how-it-works-4', hw4],
  ['waitlist-1', wl1], ['waitlist-2', wl2],
  ['cover-what-is-luar', cover(SKY, moon)], ['cover-how-it-works', cover(PEACH, route)], ['cover-waitlist', cover(SKY, ticket)],
];

const html = `<!DOCTYPE html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600&family=Outfit:wght@500&display=swap" rel="stylesheet">
<style>${css}</style></head><body>${frames.map(f => f[1]).join('')}
<script>window.show=n=>{document.querySelectorAll('.s').forEach((e,i)=>e.classList.toggle('on',i===n))}</script></body></html>`;

(async () => {
  const out = __dirname;
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'frames.html'), html);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.join(out, 'frames.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(1200);
  for (let i = 0; i < frames.length; i++) {
    await p.evaluate(n => show(n), i);
    await p.screenshot({ path: path.join(out, frames[i][0] + '.png') });
  }
  await b.close();
  fs.unlinkSync(path.join(out, 'frames.html'));
})();

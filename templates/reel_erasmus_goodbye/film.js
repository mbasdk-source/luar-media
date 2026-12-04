// Luar - Erasmus goodbye: pure function of time. window.seek(t) paints frame t (see lib/motion.js).
// Timing is in beats (u) on the grid in beats.json (100 bpm, 0.6 s a beat); docs/shotlist.md is the plan.
import * as M from './lib/motion.js';

const { W, H, FORMAT, E, TAU, prog, lerp, clamp, springU, SPRING, font, fill, rrect, fitSize } = M;

// Brand tokens, as in templates/carousel_new_year.py. Peach is the one accent.
const C = { cream: '#FAF8F4', ink: '#3F3931', muted: '#6F6860', sky: '#D6E8F2', peach: '#F9DCCB', white: '#FFFFFF' };
const D = 'Display', UIF = 'UI';
const S = FORMAT.safe;                         // 9x16: x 72, y 250, w 858, h 1240
const X0 = S.x, XR = S.x + S.w, CX = W / 2;

// Every visual accent: [beat, label, sfx, opts]. scripts/sfx.mjs voices them.
const HITS = [
  [0, 'hook question', 'tok', { pitch: 'F#4', gain: 0.22 }],
  [1.75, 'the airport slab', 'thud', { gain: 0.24, pitch: 130, len: 0.3 }],
  [3.6, 'push up to the chat', 'whoosh', { len: 0.5, from: 300, to: 1400, gain: 0.13 }],
  [4.5, 'message 1', 'pop', { pitch: 'B5', gain: 0.26 }],
  [5.5, 'message 2', 'pop', { pitch: 'D6', gain: 0.26 }],
  [6.5, 'message 3 (you)', 'pop', { pitch: 'F#6', gain: 0.28 }],
  [7.5, 'seen by 5', null],
  [8, 'typing dots', 'blip', { pitch: 'A5', gain: 0.07 }],
  [9.5, 'dots vanish, the answer', 'pop', { pitch: 'E5', gain: 0.2 }],
  [10.5, '4 months later', 'tok', { pitch: 'B3', gain: 0.22, verb: 0.4 }],
  [11.9, 'bubble fills the frame', 'whoosh', { len: 0.6, from: 400, to: 2600, gain: 0.18 }],
  [12, 'Luar finds', 'tok', { pitch: 'D5', gain: 0.24 }],
  [14, 'and the places', 'tok', { pitch: 'F#5', gain: 0.2 }],
  [16, 'then you vote', 'pop', { pitch: 'A5', gain: 0.3 }],
  [18.9, 'sky closes', 'whoosh', { len: 0.5, from: 2200, to: 500, gain: 0.13 }],
  [20, 'logo lands', 'bell', { pitch: 'D6', gain: 0.2, verb: 0.35 }],
  [21.3, 'url', null],
];

// ---------------------------------------------------------------- type helpers
function setFont(ctx, f, track = 0) { ctx.font = f; ctx.letterSpacing = `${track}px`; ctx.textAlign = 'left'; }
function widthOf(ctx, str, f, track = 0) {
  setFont(ctx, f, track);
  const w = ctx.measureText(str).width - track;
  ctx.letterSpacing = '0px';
  return w;
}
const fit = (ctx, str, maxW, max, weight = 700, fam = D) => fitSize(ctx, str, weight, fam, maxW, max, -0.03);

// A line whose words rise from behind the line's own baseline mask, one after another.
// out: beat at which the words leave upward through the same mask.
function riseLine(ctx, str, x, base, size, weight, fam, color, u, u0,
  { track = -0.03, gap = 0.1, cfg = SPRING.snappy, align = 'left', out = null } = {}) {
  const f = font(size, weight, fam), tr = track * size;
  setFont(ctx, f, tr);
  const full = ctx.measureText(str).width - tr;
  const x0 = align === 'center' ? x - full / 2 : align === 'right' ? x - full : x;
  ctx.save();
  ctx.beginPath(); ctx.rect(-20, base - size * 1.0, W + 40, size * 1.3); ctx.clip();
  ctx.fillStyle = color;
  let pre = '';
  str.split(' ').forEach((w, i) => {
    const k = springU(u, u0 + i * gap, cfg);
    if (k > 0) {
      const px = pre ? ctx.measureText(pre).width : 0;
      const o = out === null ? 0 : E.inCubic(prog(u, out + i * 0.04, out + 0.4 + i * 0.04));
      if (o < 1) ctx.fillText(w, x0 + px, base + (1 - k) * size * 1.25 - o * size * 1.4);
    }
    pre += `${w} `;
  });
  ctx.restore();
  ctx.letterSpacing = '0px';
  return full;
}

// ---------------------------------------------------------------- logo (exact outlines from the brand SVG)
const MOON = new Path2D('M41.55 22.11 A28 28 0 1 0 70.99 57.45 A23 23 0 1 1 41.55 22.11 Z');
const WORD = new Path2D('M437.5 674.2V582H451.6V674.2Z M491.1 675.4Q483.3 675.4 477.2 672Q471.1 668.5 467.7 662.5Q464.4 656.4 464.4 648.4V612.7H478.4V647.8Q478.4 652.3 479.9 655.4Q481.4 658.5 484.3 660.2Q487.1 661.9 491.1 661.9Q497.2 661.9 500.5 658.2Q503.8 654.6 503.8 647.8V612.7H517.9V648.4Q517.9 656.5 514.5 662.6Q511.1 668.7 505 672Q499 675.4 491.1 675.4Z M556.5 675.4Q548.2 675.4 541.5 671.2Q534.8 667 530.8 659.8Q526.9 652.5 526.9 643.6Q526.9 634.5 530.8 627.2Q534.8 620 541.5 615.7Q548.2 611.4 556.5 611.4Q563.6 611.4 569 614.4Q574.4 617.5 577.6 622.7Q580.8 628 580.8 634.6V652.3Q580.8 658.9 577.7 664.2Q574.6 669.4 569.1 672.4Q563.6 675.4 556.5 675.4ZM558.8 662.1Q566.6 662.1 571.4 656.9Q576.2 651.6 576.2 643.4Q576.2 637.9 574 633.7Q571.9 629.5 568 627.1Q564.1 624.8 558.8 624.8Q553.7 624.8 549.8 627.1Q545.9 629.5 543.6 633.7Q541.4 637.9 541.4 643.4Q541.4 648.9 543.6 653.2Q545.9 657.4 549.8 659.8Q553.7 662.1 558.8 662.1ZM575.3 674.2V657.6L577.8 642.7L575.3 627.8V612.7H589.4V674.2Z M603.7 674.2V612.7H617.8V674.2ZM617.8 640 613 637.6Q613 625.9 618.1 618.7Q623.3 611.4 633.8 611.4Q638.4 611.4 642.1 613.1Q645.9 614.8 649.1 618.5L639.8 628Q638.2 626.2 636.1 625.4Q634.1 624.6 631.4 624.6Q625.5 624.6 621.7 628.3Q617.8 632 617.8 640Z');
// The app tile, centred on (cx, cy), `size` px wide. moonK scales the moon about the tile centre.
function tile(ctx, cx, cy, size, moonK = 1) {
  const s = size / 288;
  ctx.save();
  ctx.translate(cx - size / 2, cy - size / 2); ctx.scale(s, s);            // tile space: 0..288
  ctx.beginPath(); ctx.roundRect(0, 0, 288, 288, 64.4); ctx.clip();
  ctx.fillStyle = C.sky; ctx.fillRect(0, 0, 288, 144);
  ctx.fillStyle = C.peach; ctx.fillRect(0, 144, 288, 144);
  if (moonK > 0.001) {
    ctx.save();
    ctx.translate(144, 144); ctx.scale(moonK, moonK); ctx.translate(-144, -144);
    ctx.translate(12, -6); ctx.scale(3, 3);
    ctx.fillStyle = C.ink; ctx.fill(MOON);
    ctx.restore();
  }
  ctx.fillStyle = C.sky; ctx.fillRect(0, 140.3, 288, 3.8);
  ctx.fillStyle = C.peach; ctx.fillRect(0, 144, 288, 3.8);
  ctx.fillStyle = 'rgba(63,57,49,0.18)'; ctx.fillRect(0, 140.3, 288, 7.5);
  ctx.restore();
}

// ---------------------------------------------------------------- S1 hook   (u 0..4)
const PATH = [[84, 392], [470, 120], [905, 276]];             // the flight out: a quadratic arc
const qb = (t, i) => (1 - t) ** 2 * PATH[0][i] + 2 * (1 - t) * t * PATH[1][i] + t * t * PATH[2][i];
const qd = (t, i) => 2 * (1 - t) * (PATH[1][i] - PATH[0][i]) + 2 * t * (PATH[2][i] - PATH[1][i]);
const HOOK = ['The worst', 'part of', 'Erasmus?'];
function sceneHook(ctx, u) {
  // the plane leaves: a dotted trail and a paper plane at its head
  const q = 0.12 + 0.88 * E.outCubic(prog(u, 0, 3.4));
  ctx.fillStyle = C.muted;
  for (let i = 0; i <= 34; i++) {
    const t = i / 36;
    if (t > q - 0.035) break;
    ctx.globalAlpha = 0.42 * clamp((q - t) * 6 + 0.25);
    ctx.beginPath(); ctx.arc(qb(t, 0), qb(t, 1), 5, 0, TAU); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.save();
  ctx.translate(qb(q, 0), qb(q, 1)); ctx.rotate(Math.atan2(qd(q, 1), qd(q, 0)));
  ctx.beginPath(); ctx.moveTo(38, 0); ctx.lineTo(-28, -25); ctx.lineTo(-13, 0); ctx.lineTo(-28, 25); ctx.closePath();
  ctx.fillStyle = C.ink; ctx.fill();
  ctx.restore();

  // the question, three big lines: the first is already moving on frame 0
  const qs = Math.min(176, ...HOOK.map((l) => fit(ctx, l, S.w, 176)));
  const y0 = 590, lh = qs * 1.04;
  HOOK.forEach((l, i) => riseLine(ctx, l, X0, y0 + i * lh, qs, 700, D, C.ink, u, [-0.45, -0.05, 0.4][i], { gap: 0.14 }));

  // the answer, on a peach slab that wipes in from the left, a touch off-level
  const as = fit(ctx, 'The airport.', S.w - 76, 150);
  const aw = widthOf(ctx, 'The airport.', font(as, 700, D), -0.03 * as);
  const base = y0 + 2 * lh + as * 1.78;
  const ks = springU(u, 1.7, SPRING.snappy);
  if (ks > 0) {
    ctx.save();
    ctx.translate(X0, base); ctx.rotate(-0.035); ctx.translate(-X0, -base);
    rrect(ctx, X0, base - as * 1.02, (aw + 76) * ks, as * 1.4, 36);
    ctx.fillStyle = C.peach; ctx.fill();
    riseLine(ctx, 'The airport.', X0 + 38, base, as, 700, D, C.ink, u, 1.8, { gap: 0.12, cfg: SPRING.bouncy });
    ctx.restore();
  }
}

// ---------------------------------------------------------------- S2 the group chat   (u 4..12)
const CARD = { x: X0, y: 440, w: S.w, h: 690, r: 52 };
const MSG_F = font(46, 500, UIF), BUB_H = 106;
const MSGS = [
  { who: 'M', str: 'Landed. Miss you all already', y: CARD.y + 156, u0: 4.5, bg: C.sky, av: [C.sky, C.ink] },
  { who: 'K', str: 'Reunion soon??', y: CARD.y + 284, u0: 5.5, bg: C.sky, av: [C.ink, C.cream] },
  { who: null, str: 'Yes! When is everyone free?', y: CARD.y + 412, u0: 6.5, bg: C.peach },
];
function avatar(ctx, cx, cy, r, letter, [bg, fg]) {
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fillStyle = bg; ctx.fill();
  setFont(ctx, font(r * 0.95, 700, UIF)); ctx.textAlign = 'center'; ctx.fillStyle = fg;
  ctx.fillText(letter, cx, cy + r * 0.34);
  ctx.textAlign = 'left';
}
function youBubble(ctx) {                                      // bounds of the unanswered question
  const bw = widthOf(ctx, MSGS[2].str, MSG_F) + 72;
  return { x: XR - 32 - bw, y: MSGS[2].y, w: bw, h: BUB_H };
}
function sceneChat(ctx, u) {
  const hs = fit(ctx, 'The second worst?', S.w, 92);
  riseLine(ctx, 'The second worst?', X0, 376, hs, 700, D, C.ink, u, 3.5, { gap: 0.1 });

  // the card lags the pan a little, so it settles after the header (overlap)
  const lag = (1 - springU(u, 3.45, SPRING.gentle)) * 260;
  const dim = E.inOutCubic(prog(u, 10.2, 10.9));               // the chat goes quiet
  ctx.save();
  ctx.translate(0, lag);
  rrect(ctx, CARD.x, CARD.y, CARD.w, CARD.h, CARD.r); ctx.fillStyle = C.white; ctx.fill();
  ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(63,57,49,0.10)'; ctx.stroke();

  // card header: who is in here
  const hy = CARD.y + 68;
  ctx.globalAlpha = lerp(1, 0.4, dim);
  [['M', [C.sky, C.ink]], ['K', [C.ink, C.cream]], ['A', [C.peach, C.ink]]].forEach(([l, col], i) => {
    avatar(ctx, CARD.x + 62 + i * 50, hy, 26, l, col);
  });
  setFont(ctx, font(42, 700, UIF)); ctx.fillStyle = C.ink; ctx.fillText('Erasmus crew', CARD.x + 204, hy - 2);
  setFont(ctx, font(30, 500, UIF)); ctx.fillStyle = C.muted; ctx.fillText('6 people, 6 cities', CARD.x + 204, hy + 38);
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(63,57,49,0.08)'; ctx.fillRect(CARD.x, CARD.y + 132, CARD.w, 2);

  // messages: each bubble pops from its tail corner
  const revive = E.outCubic(prog(u, 11.05, 11.3));             // the question lights up again before it grows
  MSGS.forEach((m, i) => {
    const k = springU(u, m.u0, SPRING.bouncy);
    if (k <= 0) return;
    const bw = widthOf(ctx, m.str, MSG_F) + 72;
    const right = !m.who;
    const bx = right ? XR - 32 - bw : CARD.x + 112;
    const ox = right ? bx + bw : bx, oy = m.y + BUB_H;
    ctx.save();
    ctx.globalAlpha = clamp(k * 3) * lerp(1, 0.34, i === 2 ? dim * (1 - revive) : dim);
    if (m.who) avatar(ctx, CARD.x + 66, m.y + BUB_H - 34, 34, m.who, m.av);
    ctx.translate(ox, oy); ctx.scale(lerp(0.55, 1, k), lerp(0.55, 1, k)); ctx.translate(-ox, -oy);
    rrect(ctx, bx, m.y, bw, BUB_H, 50); ctx.fillStyle = m.bg; ctx.fill();
    setFont(ctx, MSG_F); ctx.fillStyle = C.ink; ctx.fillText(m.str, bx + 36, m.y + 69);
    ctx.restore();
  });

  // seen, but nobody answers
  const seen = E.outCubic(prog(u, 7.5, 7.9));
  if (seen > 0) {
    ctx.globalAlpha = seen * lerp(1, 0.5, dim);
    setFont(ctx, font(32, 500, UIF)); ctx.textAlign = 'right'; ctx.fillStyle = C.muted;
    ctx.fillText('Seen by 5', XR - 44, MSGS[2].y + BUB_H + 44 + (1 - seen) * 10);
    ctx.textAlign = 'left'; ctx.globalAlpha = 1;
  }

  // someone starts typing... and stops
  const ty = CARD.y + 578;
  const tk = springU(u, 8, SPRING.bouncy) * (1 - E.inBack(prog(u, 9.2, 9.5), 2.2));
  if (tk > 0.01 && u < 9.5) {
    ctx.save();
    ctx.globalAlpha = clamp(tk * 3);
    avatar(ctx, CARD.x + 66, ty + 84 - 34, 34, 'A', [C.peach, C.ink]);
    const ox = CARD.x + 112, oy = ty + 84;
    ctx.translate(ox, oy); ctx.scale(lerp(0.5, 1, tk), lerp(0.5, 1, tk)); ctx.translate(-ox, -oy);
    rrect(ctx, CARD.x + 112, ty, 148, 84, 42); ctx.fillStyle = C.sky; ctx.fill();
    for (let i = 0; i < 3; i++) {
      const bob = Math.max(0, Math.sin(TAU * (u * 1.25 - i * 0.17)));
      ctx.beginPath(); ctx.arc(CARD.x + 112 + 43 + i * 31, ty + 45 - bob * 10, 9.5, 0, TAU);
      ctx.fillStyle = C.ink; ctx.globalAlpha = clamp(tk * 3) * (0.45 + 0.55 * bob); ctx.fill();
    }
    ctx.restore();
  }

  // time passes: the divider opens outward from its label
  const dk = springU(u, 10.5, SPRING.snappy);
  if (dk > 0) {
    const dy = CARD.y + 620, label = '4 months later', df = font(38, 700, UIF);
    const lw = widthOf(ctx, label, df, 0.4);
    ctx.globalAlpha = clamp(dk * 2);
    setFont(ctx, df, 0.4); ctx.textAlign = 'center'; ctx.fillStyle = C.ink;
    ctx.fillText(label, CX, dy + 12 + (1 - clamp(dk)) * 16);
    ctx.textAlign = 'left'; ctx.letterSpacing = '0px';
    const arm = (CARD.w / 2 - lw / 2 - 64) * clamp(dk);
    ctx.fillStyle = 'rgba(63,57,49,0.28)';
    ctx.fillRect(CX - lw / 2 - 24 - arm, dy, arm, 2.5);
    ctx.fillRect(CX + lw / 2 + 24, dy, arm, 2.5);
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  // the answer: lands as the dots give up; the second line arrives quieter
  const gs = Math.min(fit(ctx, 'The group chat', S.w, 112), fit(ctx, 'going quiet.', S.w, 112));
  riseLine(ctx, 'The group chat', X0, 1268, gs, 700, D, C.ink, u, 9.5, { gap: 0.12 });
  riseLine(ctx, 'going quiet.', X0, 1268 + gs * 1.1, gs, 700, D, C.muted, u, 10.15, { gap: 0.22, cfg: SPRING.gentle });
}

// ---------------------------------------------------------------- S3 what Luar does   (u 12..20)
const L1 = ['Luar finds', 'the dates you’re', 'all free'], L2 = ['and the places', 'you can all reach.'];
const CREW = [['M', [C.sky, C.ink]], ['K', [C.ink, C.cream]], ['A', [C.white, C.ink]], ['J', [C.sky, C.ink]], ['S', [C.ink, C.cream]], ['L', [C.white, C.ink]]];
function sceneLuar(ctx, u) {
  const size = Math.min(100, ...[...L1, ...L2].map((l) => fit(ctx, l, S.w, 100)));
  const lh = size * 1.15, y0 = 610;
  // the crew from the chat: six people pop in, then each hops when it is time to vote
  const gone = E.inBack(prog(u, 18.2, 18.6), 1.6);
  CREW.forEach(([l, col], i) => {
    const k = springU(u, 11.7 + i * 0.09, SPRING.bouncy);
    if (k <= 0 || gone >= 1) return;
    const hop = Math.max(0, Math.sin(Math.PI * prog(u, 16 + i * 0.12, 16.7 + i * 0.12))) * 46;
    const cx = X0 + 46 + i * 108, cy = 400 - hop - gone * 520;
    ctx.save();
    ctx.translate(cx, cy + 46); ctx.scale(lerp(0.3, 1, k), lerp(0.3, 1, k)); ctx.translate(-cx, -(cy + 46));
    ctx.globalAlpha = clamp(k * 3);
    avatar(ctx, cx, cy, 46, l, col);
    ctx.restore();
  });
  L1.forEach((l, i) => riseLine(ctx, l, X0, y0 + i * lh, size, 700, D, C.ink, u, 11.62 + i * 0.2, { gap: 0.09, out: 18.2 + i * 0.05 }));
  L2.forEach((l, i) => riseLine(ctx, l, X0, y0 + (3 + i) * lh + 30, size, 700, D, C.ink, u, 13.85 + i * 0.2, { gap: 0.09, out: 18.3 + i * 0.05 }));

  // "Then you vote." pops from its left edge; drops away before the sky closes
  const kp = springU(u, 15.9, SPRING.bouncy);
  if (kp > 0) {
    const pf = font(62, 500, D), label = 'Then you vote.';
    const pw = widthOf(ctx, label, pf, -1.2) + 112, ph = 132;
    const py = y0 + 4 * lh + 30 + 74 + E.inBack(prog(u, 18.25, 18.75), 1.6) * (H - 900);
    ctx.save();
    ctx.translate(X0, py + ph / 2); ctx.scale(lerp(0.4, 1, kp), lerp(0.4, 1, kp)); ctx.translate(-X0, -(py + ph / 2));
    ctx.globalAlpha = clamp(kp * 3);
    rrect(ctx, X0, py, pw, ph, ph / 2); ctx.fillStyle = C.ink; ctx.fill();
    setFont(ctx, pf, -1.2); ctx.fillStyle = C.cream; ctx.fillText(label, X0 + 56, py + 87);
    ctx.letterSpacing = '0px';
    ctx.restore();
  }
}

// ---------------------------------------------------------------- S4 end card   (u 20..25)
// The frame becomes the logo: sky closes over the top half, the moon rises, and the giant tile
// pulls back (log-space zoom) to the app icon.
const LOCK = { k: 1.5, cy: 606 };                               // tile 432 px, centred on y 606
function sceneEnd(ctx, u) {
  const zp = springU(u, 19.35, SPRING.gentle);
  const big = 2300, small = 288 * LOCK.k;
  const size = big * (small / big) ** zp, cy = lerp(H / 2, LOCK.cy, zp);
  fill(ctx, C.cream);
  tile(ctx, CX, cy, size, springU(u, 19.0, SPRING.bouncy));

  // wordmark rises from behind its own baseline
  const top = LOCK.cy - small / 2;
  const kw = springU(u, 20.1, SPRING.snappy);
  if (kw > 0) {
    ctx.save();
    ctx.beginPath(); ctx.rect(0, top + (582 - 226.8) * LOCK.k - 16, W, (675.4 - 582) * LOCK.k + 32); ctx.clip();
    ctx.translate(0, (1 - kw) * 190);
    ctx.translate(CX, top); ctx.scale(LOCK.k, LOCK.k); ctx.translate(-540, -226.8);
    ctx.fillStyle = C.ink; ctx.fill(WORD);
    ctx.restore();
  }
  const ts = Math.min(62, fitSize(ctx, 'Your friends live everywhere.', 400, UIF, S.w, 62, 0));
  riseLine(ctx, 'Your friends live everywhere.', CX, 1196, ts, 400, UIF, C.ink, u, 20.6, { track: 0, gap: 0.08, align: 'center' });
  riseLine(ctx, 'Meet somewhere.', CX, 1196 + ts * 1.3, ts, 400, UIF, C.muted, u, 20.95, { track: 0, gap: 0.1, align: 'center' });

  // Join the waitlist · luarapp.com
  const uf = font(52, 500, UIF), a = 'Join the waitlist · ', b = 'luarapp.com';
  const wa = widthOf(ctx, a, uf), wb = widthOf(ctx, b, uf), x = CX - (wa + wb) / 2, base = 1424;
  const ku = springU(u, 21.3, SPRING.snappy);
  if (ku > 0) {
    ctx.save();
    ctx.beginPath(); ctx.rect(0, base - 56, W, 84); ctx.clip();
    setFont(ctx, uf);
    ctx.fillStyle = C.muted; ctx.fillText(a, x, base + (1 - ku) * 80);
    ctx.fillStyle = C.ink; ctx.fillText(b, x + wa, base + (1 - ku) * 80);
    const und = E.outCubic(prog(u, 21.6, 22.2));
    ctx.fillRect(x + wa, base + 10, wb * und, 3.5);
    ctx.restore();
  }
}

// ---------------------------------------------------------------- film
M.film({
  fonts: [font(100, 700, D), font(60, 500, D), font(40, 400, UIF), font(40, 500, UIF), font(40, 700, UIF)],
  hits: HITS,
  draw(ctx, u) {
    if (u < 3.4) {
      fill(ctx, C.cream); sceneHook(ctx, u);
    } else if (u < 11.3) {
      // push up: the hook leaves through the top as the chat rises from below (both on screen)
      const p = springU(u, 3.4, SPRING.snappy);
      fill(ctx, C.cream);
      if (u < 5) { ctx.save(); ctx.translate(0, -p * H); sceneHook(ctx, u); ctx.restore(); }
      ctx.save(); ctx.translate(0, (1 - p) * H); sceneChat(ctx, u); ctx.restore();
    } else if (u < 12) {
      // the unanswered question grows until it is the whole frame
      fill(ctx, C.cream); sceneChat(ctx, u);
      const g = E.inOutCubic(prog(u, 11.3, 11.95)), b = youBubble(ctx);
      const x = lerp(b.x, -40, g), y = lerp(b.y, -40, g), w = lerp(b.w, W + 80, g), h = lerp(b.h, H + 80, g);
      ctx.save();
      rrect(ctx, x, y, w, h, lerp(50, 0, g)); ctx.fillStyle = C.peach; ctx.fill(); ctx.clip();
      sceneLuar(ctx, u);
      ctx.restore();
    } else if (u < 19.35) {
      fill(ctx, C.peach); sceneLuar(ctx, u);
      // sky closes over the top half and the moon rises: the frame is turning into the tile
      const sk = E.inOutCubic(prog(u, 18.55, 19.05));
      if (sk > 0) {
        ctx.fillStyle = C.sky; ctx.fillRect(0, 0, W, (H / 2) * sk);
        if (u > 19.0) {
          ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, (H / 2) * sk); ctx.clip();
          tile(ctx, CX, H / 2, 2300, springU(u, 19.0, SPRING.bouncy));
          ctx.restore();
          ctx.save(); ctx.beginPath(); ctx.rect(0, H / 2, W, H / 2); ctx.clip();
          tile(ctx, CX, H / 2, 2300, springU(u, 19.0, SPRING.bouncy));
          ctx.restore();
        }
      }
    } else {
      sceneEnd(ctx, u);
    }
  },
});

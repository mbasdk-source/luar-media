// Luar - Erasmus goodbye: pure function of time. window.seek(t) paints frame t (see lib/motion.js).
// Timing is in beats (u) on the grid in beats.json (100 bpm, 0.6 s a beat); docs/shotlist.md is the plan.
import * as M from './lib/motion.js';

const { W, H, FORMAT, E, TAU, prog, lerp, clamp, springU, SPRING, font, fill, rrect, fitSize } = M;

// Brand tokens, as in templates/carousel_new_year.py. Peach is the one accent.
const C = { cream: '#FAF8F4', ink: '#3F3931', muted: '#6F6860', sky: '#D6E8F2', peach: '#F9DCCB', white: '#FFFFFF' };
const D = 'Display', UIF = 'UI';
const S = FORMAT.safe;                         // 9x16: x 72, y 250, w 858, h 1240
const X0 = S.x, XR = S.x + S.w, CX = W / 2;

// Cue times in SECONDS, set against the voice-over's word timings (audio/vo_words.json).
// b() turns them into beats on the 0.6 s grid the springs run on.
const b = (sec) => sec / 0.6;
const CUE = {
  slab: 1.96, answer: 2.02,            // VO "Leaving." 2.08
  grow: [2.92, 3.31], turn: 3.1, crew: 3.16,   // VO "Plan the reunion." 3.20 - 4.40
  turnOut: 4.38,
  l1: 4.58,                            // VO "Luar finds the dates you're all free," 4.64
  l2: 6.54,                            // VO "and the places you can all reach." 6.60
  pill: 8.42, hop: 8.5,                // VO "Then you vote." 8.48 - 9.20
  out: 9.16, pillOut: [9.22, 9.52], crewOut: [9.12, 9.36],
  sky: [9.34, 9.64], moon: 9.61, zoom: 9.82,
  word: 10.27,
  tag1: 10.45,                         // VO "Your friends live everywhere." 9.60 - 11.12
  tag2: 11.38,                         // VO "Meet somewhere." 11.44 - 12.40
  url: 11.85, underline: [12.03, 12.39],
};
// Picture accents: [beat, label, sfx]. No sound effects in this cut: the voice is the only sound.
const HITS = [
  [0, 'hook question', null], [b(CUE.slab), 'leaving slab', null], [b(CUE.grow[1]), 'slab fills the frame', null],
  [b(CUE.l1), 'Luar finds', null], [b(CUE.l2), 'and the places', null], [b(CUE.pill), 'then you vote', null],
  [b(CUE.zoom) + 0.6, 'logo lands', null], [b(CUE.url), 'url', null],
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

// ---------------------------------------------------------------- S1 hook
const PATH = [[84, 392], [470, 120], [905, 276]];             // the flight out: a quadratic arc
const qb = (t, i) => (1 - t) ** 2 * PATH[0][i] + 2 * (1 - t) * t * PATH[1][i] + t * t * PATH[2][i];
const qd = (t, i) => 2 * (1 - t) * (PATH[1][i] - PATH[0][i]) + 2 * t * (PATH[2][i] - PATH[1][i]);
const HOOK = ['The worst', 'part of', 'Erasmus?'], ANSWER = 'Leaving.';
function hookGeom(ctx) {
  const qs = Math.min(176, ...HOOK.map((l) => fit(ctx, l, S.w, 176)));
  const y0 = 590, lh = qs * 1.04;
  const as = fit(ctx, ANSWER, S.w - 76, 160);
  const aw = widthOf(ctx, ANSWER, font(as, 700, D), -0.03 * as);
  const base = y0 + 2 * lh + as * 1.72;
  return { qs, y0, lh, as, base, slab: { x: X0, y: base - as * 1.02, w: aw + 76, h: as * 1.4 } };
}
function hookQuestion(ctx, u) {
  // the plane leaves: a dotted trail and a paper plane at its head
  const q = 0.12 + 0.88 * E.outCubic(prog(u, 0, b(2.9)));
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
  const G = hookGeom(ctx);
  HOOK.forEach((l, i) => riseLine(ctx, l, X0, G.y0 + i * G.lh, G.qs, 700, D, C.ink, u, [-0.45, -0.05, 0.4][i], { gap: 0.14 }));
}
// The answer sits on a peach slab that wipes in from the left, a touch off-level. With g > 0 the
// slab levels out and grows until it is the whole frame; inside(ctx) paints the next scene in it.
function hookAnswer(ctx, u, g = 0, inside = null) {
  const G = hookGeom(ctx), sl = G.slab;
  const ks = springU(u, b(CUE.slab), SPRING.snappy);
  if (ks <= 0) return;
  const rot = -0.035 * (1 - g);
  ctx.save();
  ctx.translate(X0, G.base); ctx.rotate(rot); ctx.translate(-X0, -G.base);
  rrect(ctx, lerp(sl.x, -90, g), lerp(sl.y, -90, g), lerp(sl.w * ks, W + 180, g), lerp(sl.h, H + 180, g), lerp(36, 0, g));
  ctx.fillStyle = C.peach; ctx.fill();
  if (inside) {
    ctx.save(); ctx.clip();
    ctx.translate(X0, G.base); ctx.rotate(-rot); ctx.translate(-X0, -G.base);
    inside(ctx);
    ctx.restore();
  }
  const fade = 1 - prog(g, 0.02, 0.4);
  if (fade > 0) {
    ctx.globalAlpha = fade;
    riseLine(ctx, ANSWER, X0 + 38, G.base, G.as, 700, D, C.ink, u, b(CUE.answer), { gap: 0.12, cfg: SPRING.bouncy });
  }
  ctx.restore();
}

// ---------------------------------------------------------------- S2 plan the reunion: what Luar does
const TURN = ['Plan the', 'reunion.'];
const L1 = ['Luar finds', 'the dates you’re', 'all free'], L2 = ['and the places', 'you can all reach.'];
const CREW = [['M', [C.sky, C.ink]], ['K', [C.ink, C.cream]], ['A', [C.white, C.ink]], ['J', [C.sky, C.ink]], ['S', [C.ink, C.cream]], ['L', [C.white, C.ink]]];
function avatar(ctx, cx, cy, r, letter, [bg, fg]) {
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fillStyle = bg; ctx.fill();
  setFont(ctx, font(r * 0.95, 700, UIF)); ctx.textAlign = 'center'; ctx.fillStyle = fg;
  ctx.fillText(letter, cx, cy + r * 0.34);
  ctx.textAlign = 'left';
}
function sceneLuar(ctx, u) {
  // the crew: six people pop in, and each hops when it is time to vote
  const gone = E.inBack(prog(u, b(CUE.crewOut[0]), b(CUE.crewOut[1])), 1.6);
  CREW.forEach(([l, col], i) => {
    const k = springU(u, b(CUE.crew) + i * 0.09, SPRING.bouncy);
    if (k <= 0 || gone >= 1) return;
    const h0 = b(CUE.hop) + i * 0.12;
    const hop = Math.max(0, Math.sin(Math.PI * prog(u, h0, h0 + 0.7))) * 46;
    const cx = X0 + 46 + i * 108, cy = 400 - hop - gone * 520;
    ctx.save();
    ctx.translate(cx, cy + 46); ctx.scale(lerp(0.3, 1, k), lerp(0.3, 1, k)); ctx.translate(-cx, -(cy + 46));
    ctx.globalAlpha = clamp(k * 3);
    avatar(ctx, cx, cy, 46, l, col);
    ctx.restore();
  });

  // the turn: as big as the hook, then it leaves upward for the answer
  const hs = Math.min(176, ...TURN.map((l) => fit(ctx, l, S.w, 176)));
  if (u < b(CUE.turnOut) + 0.7) TURN.forEach((l, i) => riseLine(ctx, l, X0, 680 + i * hs * 1.04, hs, 700, D, C.ink, u, b(CUE.turn) + i * 0.2, { gap: 0.14, out: b(CUE.turnOut) + i * 0.06 }));

  const size = Math.min(100, ...[...L1, ...L2].map((l) => fit(ctx, l, S.w, 100)));
  const lh = size * 1.15, y0 = 610;
  L1.forEach((l, i) => riseLine(ctx, l, X0, y0 + i * lh, size, 700, D, C.ink, u, b(CUE.l1) + i * 0.18, { gap: 0.09, out: b(CUE.out) + i * 0.05 }));
  L2.forEach((l, i) => riseLine(ctx, l, X0, y0 + (3 + i) * lh + 30, size, 700, D, C.ink, u, b(CUE.l2) + i * 0.18, { gap: 0.09, out: b(CUE.out) + 0.1 + i * 0.05 }));

  // "Then you vote." pops from its left edge; drops away before the sky closes
  const kp = springU(u, b(CUE.pill), SPRING.bouncy);
  if (kp > 0) {
    const pf = font(62, 500, D), label = 'Then you vote.';
    const pw = widthOf(ctx, label, pf, -1.2) + 112, ph = 132;
    const py = y0 + 4 * lh + 30 + 74 + E.inBack(prog(u, b(CUE.pillOut[0]), b(CUE.pillOut[1])), 1.6) * (H - 900);
    ctx.save();
    ctx.translate(X0, py + ph / 2); ctx.scale(lerp(0.4, 1, kp), lerp(0.4, 1, kp)); ctx.translate(-X0, -(py + ph / 2));
    ctx.globalAlpha = clamp(kp * 3);
    rrect(ctx, X0, py, pw, ph, ph / 2); ctx.fillStyle = C.ink; ctx.fill();
    setFont(ctx, pf, -1.2); ctx.fillStyle = C.cream; ctx.fillText(label, X0 + 56, py + 87);
    ctx.letterSpacing = '0px';
    ctx.restore();
  }
}

// ---------------------------------------------------------------- S3 end card
// The frame becomes the logo: sky closes over the top half, the moon rises, and the giant tile
// pulls back (log-space zoom) to the app icon.
const LOCK = { k: 1.5, cy: 606 };                               // tile 432 px, centred on y 606
function sceneEnd(ctx, u) {
  const zp = springU(u, b(CUE.zoom), SPRING.gentle);
  const big = 2300, small = 288 * LOCK.k;
  const size = big * (small / big) ** zp, cy = lerp(H / 2, LOCK.cy, zp);
  fill(ctx, C.cream);
  tile(ctx, CX, cy, size, springU(u, b(CUE.moon), SPRING.bouncy));

  // wordmark rises from behind its own baseline
  const top = LOCK.cy - small / 2;
  const kw = springU(u, b(CUE.word), SPRING.snappy);
  if (kw > 0) {
    ctx.save();
    ctx.beginPath(); ctx.rect(0, top + (582 - 226.8) * LOCK.k - 16, W, (675.4 - 582) * LOCK.k + 32); ctx.clip();
    ctx.translate(0, (1 - kw) * 190);
    ctx.translate(CX, top); ctx.scale(LOCK.k, LOCK.k); ctx.translate(-540, -226.8);
    ctx.fillStyle = C.ink; ctx.fill(WORD);
    ctx.restore();
  }
  const ts = Math.min(62, fitSize(ctx, 'Your friends live everywhere.', 400, UIF, S.w, 62, 0));
  riseLine(ctx, 'Your friends live everywhere.', CX, 1196, ts, 400, UIF, C.ink, u, b(CUE.tag1), { track: 0, gap: 0.08, align: 'center' });
  riseLine(ctx, 'Meet somewhere.', CX, 1196 + ts * 1.3, ts, 400, UIF, C.muted, u, b(CUE.tag2), { track: 0, gap: 0.1, align: 'center' });

  // Join the waitlist · luarapp.com
  const uf = font(52, 500, UIF), a = 'Join the waitlist · ', bb = 'luarapp.com';
  const wa = widthOf(ctx, a, uf), wb = widthOf(ctx, bb, uf), x = CX - (wa + wb) / 2, base = 1424;
  const ku = springU(u, b(CUE.url), SPRING.snappy);
  if (ku > 0) {
    ctx.save();
    ctx.beginPath(); ctx.rect(0, base - 56, W, 84); ctx.clip();
    setFont(ctx, uf);
    ctx.fillStyle = C.muted; ctx.fillText(a, x, base + (1 - ku) * 80);
    ctx.fillStyle = C.ink; ctx.fillText(bb, x + wa, base + (1 - ku) * 80);
    const und = E.outCubic(prog(u, b(CUE.underline[0]), b(CUE.underline[1])));
    ctx.fillRect(x + wa, base + 10, wb * und, 3.5);
    ctx.restore();
  }
}

// ---------------------------------------------------------------- film
M.film({
  fonts: [font(100, 700, D), font(60, 500, D), font(40, 400, UIF), font(40, 500, UIF), font(40, 700, UIF)],
  hits: HITS,
  draw(ctx, u) {
    if (u < b(CUE.grow[1]) + 0.05) {
      // the hook; then the slab under "Leaving." grows until it is the whole frame
      fill(ctx, C.cream); hookQuestion(ctx, u);
      const g = E.inOutCubic(prog(u, b(CUE.grow[0]), b(CUE.grow[1])));
      hookAnswer(ctx, u, g, g > 0 ? (c) => sceneLuar(c, u) : null);
    } else if (u < b(CUE.zoom)) {
      fill(ctx, C.peach); sceneLuar(ctx, u);
      // sky closes over the top half and the moon rises: the frame is turning into the tile
      const sk = E.inOutCubic(prog(u, b(CUE.sky[0]), b(CUE.sky[1])));
      if (sk > 0) {
        ctx.fillStyle = C.sky; ctx.fillRect(0, 0, W, (H / 2) * sk);
        if (u > b(CUE.moon)) {
          const mk = springU(u, b(CUE.moon), SPRING.bouncy);
          ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, (H / 2) * sk); ctx.clip();
          tile(ctx, CX, H / 2, 2300, mk);
          ctx.restore();
          ctx.save(); ctx.beginPath(); ctx.rect(0, H / 2, W, H / 2); ctx.clip();
          tile(ctx, CX, H / 2, 2300, mk);
          ctx.restore();
        }
      }
    } else {
      sceneEnd(ctx, u);
    }
  },
});

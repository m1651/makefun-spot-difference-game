// Scene 1 — Pebblewick Harbor, a sunny fishing village.
// `v` holds the difference ids applied to this panel (empty for postcard A).
import {
  PANEL_W, PANEL_H, skyGradient, circle, ellipse, roundRect, poly, line, text,
  seeded, cloud, sunWithRays, gull, house, cat, barrel, crate, bunting, lampPost,
} from './helpers.js';

function lighthouse(ctx, v) {
  const x = 492;
  // Rocky point.
  poly(ctx, [[428, 316], [462, 272], [520, 268], [556, 316], [572, 316], [572, 340], [428, 340]], '#7d7f92');
  poly(ctx, [[462, 272], [520, 268], [540, 300], [470, 304]], '#9698ab');
  ellipse(ctx, 470, 322, 26, 9, '#66687e');
  ellipse(ctx, 535, 326, 30, 10, '#66687e');
  // Tapered tower with painted bands.
  const band = v.has('lighthouse') ? '#177e7a' : '#d94f3d';
  const bands = ['#fdf6e7', band, '#fdf6e7', band, '#fdf6e7'];
  const topY = 118;
  const botY = 282;
  for (let i = 0; i < bands.length; i++) {
    const y0 = topY + ((botY - topY) / bands.length) * i;
    const y1 = topY + ((botY - topY) / bands.length) * (i + 1);
    const w0 = 21 + i * 3.4;
    const w1 = 21 + (i + 1) * 3.4;
    poly(ctx, [[x - w0, y0], [x + w0, y0], [x + w1, y1], [x - w1, y1]], bands[i]);
  }
  roundRect(ctx, x - 7, 196, 14, 20, 6, '#33404f');
  roundRect(ctx, x - 9, 248, 18, 34, 8, '#5d3a24');
  // Gallery and lamp room.
  roundRect(ctx, x - 30, 108, 60, 10, 3, '#33404f');
  for (let i = -2; i <= 2; i++) line(ctx, x + i * 12, 108, x + i * 12, 94, '#33404f', 2.4);
  roundRect(ctx, x - 17, 78, 34, 32, 3, '#ffe9a8');
  line(ctx, x, 78, x, 110, '#33404f', 3);
  circle(ctx, x, 94, 8, '#fff3c4');
  poly(ctx, [[x - 24, 80], [x, 56], [x + 24, 80]], '#33404f');
  circle(ctx, x, 52, 4.5, '#d94f3d');
}

function sailboat(ctx, x, y, s, sail, stripe) {
  line(ctx, x, y - 86 * s, x, y - 6 * s, '#5d3a24', 4 * s);
  poly(ctx, [[x + 4 * s, y - 84 * s], [x + 4 * s, y - 14 * s], [x + 46 * s, y - 14 * s]], sail);
  poly(ctx, [[x - 4 * s, y - 76 * s], [x - 4 * s, y - 14 * s], [x - 34 * s, y - 14 * s]], '#fdf6e7');
  if (stripe) {
    poly(ctx, [[x + 4 * s, y - 52 * s], [x + 4 * s, y - 34 * s], [x + 27 * s, y - 34 * s], [x + 17 * s, y - 52 * s]], stripe);
  }
  poly(ctx, [[x, y - 86 * s], [x + 20 * s, y - 80 * s], [x, y - 73 * s]], '#d94f3d');
  poly(ctx, [[x - 48 * s, y - 8 * s], [x + 52 * s, y - 8 * s], [x + 36 * s, y + 14 * s], [x - 32 * s, y + 14 * s]], '#8a4b32');
  roundRect(ctx, x - 48 * s, y - 12 * s, 100 * s, 7 * s, 3 * s, '#5d3a24');
  ellipse(ctx, x, y + 24 * s, 52 * s, 6 * s, 'rgba(255,255,255,0.35)');
}

function rowboat(ctx, x, y, s, hull) {
  poly(ctx, [[x - 40 * s, y], [x + 40 * s, y], [x + 26 * s, y + 16 * s], [x - 26 * s, y + 16 * s]], hull);
  roundRect(ctx, x - 40 * s, y - 5 * s, 80 * s, 7 * s, 3 * s, '#5d3a24');
  line(ctx, x + 8 * s, y - 2 * s, x + 38 * s, y - 20 * s, '#7a4a2b', 3.4 * s);
  ellipse(ctx, x, y + 24 * s, 42 * s, 5 * s, 'rgba(255,255,255,0.3)');
}

export function drawHarbor(ctx, v, t) {
  skyGradient(ctx, [[0, '#7ecdf0'], [0.42, '#bfe9f7'], [0.68, '#fdf0d0'], [1, '#fdf0d0']]);

  // Sun — postcard B wears a rosier one.
  if (v.has('sun')) sunWithRays(ctx, 78, 72, 29, '#ff9e7a', '#f2765c', t);
  else sunWithRays(ctx, 78, 72, 29, '#ffd166', '#f4a93b', t);

  const drift = Math.sin(t * 0.12) * 6;
  cloud(ctx, 150 + drift, 116, 0.85);
  if (!v.has('cloud')) cloud(ctx, 208 - drift * 0.6, 56, 0.72);
  cloud(ctx, 392 + drift * 0.8, 62, 0.95);
  cloud(ctx, 520, 150, 0.6, 'rgba(255,255,255,0.8)');

  gull(ctx, 300, 66, 1);
  gull(ctx, 336, 48, 0.8);
  gull(ctx, 268, 92, 0.7);
  if (v.has('gull')) gull(ctx, 356, 96, 0.95, '#2e3d55');

  // Distant headland.
  poly(ctx, [[0, 252], [90, 196], [205, 224], [300, 252], [300, 300], [0, 300]], '#8fc7a8');
  poly(ctx, [[0, 262], [120, 222], [250, 252], [340, 276], [340, 300], [0, 300]], '#6fae8d');

  lighthouse(ctx, v);

  // Village row.
  house(ctx, 18, 308, 76, 82, '#f6d8a8', '#b4552f', { chimney: true });
  house(ctx, 104, 308, 84, 96, '#f9e7c9', v.has('roof') ? '#177e7a' : '#d94f3d', { chimney: true, door: '#177e7a' });
  house(ctx, 198, 308, 72, 76, '#cfe8dd', '#7a4a8c', {});
  house(ctx, 280, 308, 80, 88, '#f3c6b8', '#8a4b32', { chimney: true, window: '#fff3c4' });
  // Smoke curls.
  const rnd = seeded(7);
  for (const [sx, sy] of [[76, 168], [168, 152], [342, 162]]) {
    for (let i = 0; i < 3; i++) {
      circle(ctx, sx + i * 7 + Math.sin(t * 0.8 + i) * 2, sy - i * 13, 6 + i * 3.4, 'rgba(255,255,255,0.75)');
    }
  }
  void rnd;

  // Cafe sign — the menu changes between postcards.
  roundRect(ctx, 36, 246, 112, 32, 6, '#33404f');
  roundRect(ctx, 40, 250, 104, 24, 4, '#fdf6e7');
  text(ctx, v.has('sign') ? 'FISH & PEA' : 'FISH & TEA', 92, 263, 13.5, '#b4552f');

  // Bunting from the cafe roof to a harbour pole; one flag changes colour.
  line(ctx, 452, 316, 452, 178, '#5d3a24', 5);
  circle(ctx, 452, 174, 5, '#d94f3d');
  bunting(ctx, 272, 196, 452, 184, 34,
    ['#d94f3d', '#ffd166', '#177e7a', '#f2765c', '#7a4a8c', '#35b6a4', '#e9a13b'],
    v.has('bunting') ? 3 : -1, '#fdf6e7');

  // Harbour water.
  const water = ctx.createLinearGradient(0, 300, 0, PANEL_H);
  water.addColorStop(0, '#4fb3cf');
  water.addColorStop(1, '#1d7fa8');
  ctx.fillStyle = water;
  ctx.fillRect(0, 302, PANEL_W, PANEL_H - 302);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  const waves = seeded(42);
  for (let i = 0; i < 34; i++) {
    const wx = waves() * PANEL_W;
    const wy = 314 + waves() * 100;
    const wl = 14 + waves() * 26;
    const bob = Math.sin(t * 1.6 + i * 1.7) * 1.6;
    ctx.beginPath();
    ctx.moveTo(wx, wy + bob);
    ctx.quadraticCurveTo(wx + wl / 2, wy - 4 + bob, wx + wl, wy + bob);
    ctx.stroke();
  }
  // Sun glitter path.
  for (let i = 0; i < 9; i++) {
    ellipse(ctx, 78 + Math.sin(i * 2.4 + t) * 16, 318 + i * 12, 20 - i, 3, 'rgba(255,209,102,0.5)');
  }

  sailboat(ctx, 302, 356, 0.92, '#fdf6e7', v.has('sail') ? '#177e7a' : '#d94f3d');
  rowboat(ctx, 128, 348, 0.85, '#177e7a');
  rowboat(ctx, 508, 356, 0.68, '#d94f3d');

  // Foreground dock.
  poly(ctx, [[0, 398], [210, 388], [210, 429], [0, 429]], '#a97a4e');
  poly(ctx, [[362, 392], [572, 384], [572, 429], [362, 429]], '#a97a4e');
  for (let i = 0; i < 6; i++) line(ctx, 0, 402 + i * 6, 210, 392 + i * 6, 'rgba(90,58,32,0.4)', 2);
  for (let i = 0; i < 6; i++) line(ctx, 362, 396 + i * 6, 572, 388 + i * 6, 'rgba(90,58,32,0.4)', 2);
  for (const px of [196, 376]) roundRect(ctx, px, 386, 12, 43, 4, '#7a4a2b');

  // Barrels and crates on the left dock; B gains a barrel.
  barrel(ctx, 40, 414, 1);
  barrel(ctx, 74, 416, 0.92, '#8a5a34');
  if (v.has('barrels')) barrel(ctx, 56, 380, 0.88, '#b57a44');
  crate(ctx, 126, 416, 1);
  crate(ctx, 162, 416, 0.9, '#b98a52');
  crate(ctx, 144, 388, 0.85);
  // Fish crates with a silvery catch.
  for (let i = 0; i < 4; i++) ellipse(ctx, 132 + i * 9, 360, 8, 3.4, '#cfe3ee', -0.4);

  lampPost(ctx, 196, 402, 0.8, false);

  // Harbour cat watching the boats — absent from postcard B.
  if (!v.has('cat')) cat(ctx, 430, 416, 1.05);
  // Coiled rope and a bucket on the right dock.
  ctx.beginPath();
  ctx.arc(512, 410, 16, 0, Math.PI * 2);
  ctx.strokeStyle = '#d9b77c';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(512, 410, 8, 0, Math.PI * 2);
  ctx.stroke();
  poly(ctx, [[538, 392], [560, 392], [556, 414], [542, 414]], '#177e7a');
}

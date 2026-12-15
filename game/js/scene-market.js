// Scene 2 — Lantern Lane Market at dusk, string lights and three stalls.
import {
  PANEL_W, PANEL_H, skyGradient, circle, ellipse, roundRect, poly, line, text,
  seeded, cat, crate, lantern, flower,
} from './helpers.js';

function building(ctx, x, y, w, h, wall, roof, seed, litRatio = 0.65) {
  roundRect(ctx, x, y, w, h, 4, wall);
  poly(ctx, [[x - 6, y + 4], [x + w / 2, y - 30], [x + w + 6, y + 4]], roof);
  const rnd = seeded(seed);
  const cols = Math.max(2, Math.floor(w / 42));
  const rows = Math.max(2, Math.floor(h / 52));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const wx = x + 14 + c * ((w - 28) / Math.max(1, cols - 1 || 1)) - 9;
      const wy = y + 22 + r * 48;
      if (wy + 26 > y + h - 8) continue;
      const lit = rnd() < litRatio;
      roundRect(ctx, wx, wy, 18, 26, 8, lit ? '#ffd98a' : '#3c4468');
      line(ctx, wx + 9, wy, wx + 9, wy + 26, 'rgba(30,26,44,0.5)', 2);
    }
  }
}

function stringLights(ctx, x1, y1, x2, y2, sag, count, t, skipIndex = -1) {
  const midX = (x1 + x2) / 2;
  const midY = Math.max(y1, y2) + sag;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(midX, midY, x2, y2);
  ctx.strokeStyle = 'rgba(20,18,36,0.85)';
  ctx.lineWidth = 2;
  ctx.stroke();
  const palette = ['#ffd166', '#ff8fa3', '#7fe0d4', '#ffb35c', '#c3a6ff'];
  for (let i = 0; i < count; i++) {
    if (i === skipIndex) continue;
    const u = (i + 0.5) / count;
    const bx = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
    const by = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * midY + u * u * y2;
    const twinkle = 0.82 + 0.18 * Math.sin(t * 2.4 + i * 1.9);
    const halo = ctx.createRadialGradient(bx, by + 7, 1, bx, by + 7, 15 * twinkle);
    halo.addColorStop(0, 'rgba(255,214,120,0.75)');
    halo.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(bx, by + 7, 15 * twinkle, 0, Math.PI * 2);
    ctx.fill();
    line(ctx, bx, by, bx, by + 4, 'rgba(20,18,36,0.9)', 2);
    circle(ctx, bx, by + 8, 4.6, palette[i % palette.length]);
    circle(ctx, bx - 1.4, by + 6.4, 1.5, 'rgba(255,255,255,0.85)');
  }
}

function stall(ctx, x, w, awningA, awningB, counter) {
  const topY = 196;
  // Posts and counter.
  line(ctx, x + 8, 392, x + 8, topY + 18, '#5d3a24', 6);
  line(ctx, x + w - 8, 392, x + w - 8, topY + 18, '#5d3a24', 6);
  roundRect(ctx, x, 316, w, 76, 5, counter);
  roundRect(ctx, x - 4, 306, w + 8, 14, 5, '#7a4a2b');
  for (let i = 1; i < 5; i++) line(ctx, x + (w / 5) * i, 322, x + (w / 5) * i, 388, 'rgba(0,0,0,0.22)', 2.4);
  // Striped awning with a scalloped edge.
  const stripes = 7;
  for (let i = 0; i < stripes; i++) {
    const sx = x - 10 + ((w + 20) / stripes) * i;
    const sw = (w + 20) / stripes;
    poly(ctx, [[sx + 8, topY - 34], [sx + sw + 8, topY - 34], [sx + sw, topY + 16], [sx, topY + 16]],
      i % 2 === 0 ? awningA : awningB);
    ctx.beginPath();
    ctx.arc(sx + sw / 2, topY + 16, sw / 2, 0, Math.PI);
    ctx.fillStyle = i % 2 === 0 ? awningA : awningB;
    ctx.fill();
  }
  roundRect(ctx, x - 2, topY - 40, w + 4, 9, 4, '#5d3a24');
}

function fruitPile(ctx, x, y, fruit, leafColor) {
  crate(ctx, x, y + 26, 1.25, '#a97a4e');
  const rows = [[-26, 0], [-9, -3], [9, -3], [26, 0], [-17, -16], [0, -19], [17, -16], [0, -32]];
  for (const [dx, dy] of rows) {
    circle(ctx, x + dx, y + dy, 11, fruit);
    circle(ctx, x + dx - 3.6, y + dy - 3.6, 3.4, 'rgba(255,255,255,0.5)');
    ellipse(ctx, x + dx + 5, y + dy - 10, 5.4, 2.8, leafColor, -0.6);
  }
}

function jar(ctx, x, y, s, fill) {
  roundRect(ctx, x - 11 * s, y - 30 * s, 22 * s, 30 * s, 6 * s, fill);
  roundRect(ctx, x - 12 * s, y - 36 * s, 24 * s, 8 * s, 3 * s, '#8a4b32');
  roundRect(ctx, x - 7 * s, y - 26 * s, 5 * s, 20 * s, 2.5 * s, 'rgba(255,255,255,0.45)');
  circle(ctx, x + 3 * s, y - 12 * s, 4.4 * s, 'rgba(255,255,255,0.5)');
}

export function drawMarket(ctx, v, t) {
  skyGradient(ctx, [[0, '#2c2a55'], [0.4, '#5b4370'], [0.72, '#c96f5a'], [1, '#e89a63']]);

  // Stars.
  const stars = seeded(99);
  for (let i = 0; i < 70; i++) {
    const sx = stars() * PANEL_W;
    const sy = stars() * 190;
    const tw = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.3 + i * 2.1));
    circle(ctx, sx, sy, 1.5, `rgba(255,246,220,${0.75 * tw})`);
  }

  // Moon — crescent on A, full on B.
  const halo = ctx.createRadialGradient(505, 62, 8, 505, 62, 62);
  halo.addColorStop(0, 'rgba(255,240,200,0.55)');
  halo.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(505, 62, 62, 0, Math.PI * 2);
  ctx.fill();
  circle(ctx, 505, 62, 27, '#f7e8c3');
  if (!v.has('moon')) circle(ctx, 519, 54, 23, '#38335f');
  else {
    circle(ctx, 496, 54, 5, '#e4d2a8');
    circle(ctx, 514, 72, 4, '#e4d2a8');
    circle(ctx, 508, 60, 3, '#e4d2a8');
  }

  // Rooftops behind the stalls.
  building(ctx, -8, 118, 138, 190, '#4a3f63', '#332b4a', 11);
  building(ctx, 142, 96, 132, 212, '#5b4670', '#3d3054', 23);
  building(ctx, 300, 108, 126, 200, '#54406b', '#382c50', 37);
  building(ctx, 440, 124, 140, 184, '#463b5e', '#2f2745', 51);

  // The round window — lit gold on A, dark on B.
  circle(ctx, 212, 138, 17, '#2e2745');
  circle(ctx, 212, 138, 13.5, v.has('window') ? '#3c4468' : '#ffd98a');
  line(ctx, 212, 125, 212, 151, 'rgba(30,26,44,0.55)', 2.4);
  line(ctx, 199, 138, 225, 138, 'rgba(30,26,44,0.55)', 2.4);

  // Market banner — one letter changes.
  line(ctx, 150, 30, 150, 78, '#241f3d', 4);
  line(ctx, 422, 30, 422, 78, '#241f3d', 4);
  roundRect(ctx, 156, 34, 260, 42, 9, '#fdf0d0');
  ctx.strokeStyle = '#b4552f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(156, 34, 260, 42, 9);
  ctx.stroke();
  text(ctx, v.has('banner') ? 'LANTERN LAME' : 'LANTERN LANE', 286, 56, 27, '#8f2d20');
  flower(ctx, 176, 55, 0.9, '#d94f3d');
  flower(ctx, 396, 55, 0.9, '#d94f3d');

  // String lights; B is missing one bulb on the left swag.
  stringLights(ctx, -6, 92, 252, 116, 44, 9, t, v.has('bulb') ? 5 : -1);
  stringLights(ctx, 320, 116, 578, 88, 44, 9, t);

  // Cobblestone ground.
  ctx.fillStyle = '#4c3a52';
  ctx.fillRect(0, 388, PANEL_W, PANEL_H - 388);
  const cobbles = seeded(5);
  for (let i = 0; i < 46; i++) {
    ellipse(ctx, cobbles() * PANEL_W, 394 + cobbles() * 30, 13 + cobbles() * 12, 4.6, 'rgba(255,220,180,0.13)');
  }
  ellipse(ctx, 286, 414, 250, 12, 'rgba(255,190,110,0.14)');

  // Three stalls. Left awning changes its stripes on B.
  stall(ctx, 26, 164, v.has('awning') ? '#177e7a' : '#d94f3d', '#fdf0d0', '#7a4a3a');
  stall(ctx, 206, 164, '#7a4a8c', '#fdf0d0', '#6b4632');
  stall(ctx, 386, 164, '#e9a13b', '#fdf0d0', '#7a4a3a');

  // Left stall: bread, cheese wheels, flower buckets, price tag.
  for (let i = 0; i < 4; i++) ellipse(ctx, 62 + i * 26, 296, 15, 9, '#e0aa63', -0.12);
  for (let i = 0; i < 4; i++) line(ctx, 54 + i * 26, 291, 70 + i * 26, 300, 'rgba(140,90,40,0.7)', 2.2);
  circle(ctx, 92, 272, 17, '#f4c95d');
  circle(ctx, 92, 272, 17, 'rgba(0,0,0,0)');
  ctx.beginPath();
  ctx.arc(92, 272, 17, 0, Math.PI * 2);
  ctx.strokeStyle = '#c9932f';
  ctx.lineWidth = 3;
  ctx.stroke();
  circle(ctx, 86, 266, 3.6, '#e0aa3f');
  circle(ctx, 98, 278, 3, '#e0aa3f');
  for (const [fx, fc] of [[140, '#ff8fa3'], [158, '#ffd166'], [176, '#c3a6ff']]) {
    line(ctx, fx, 306, fx, 282, '#3f9e57', 2.6);
    flower(ctx, fx, 276, 1, fc);
  }
  // Price tag on the front crate — 3 becomes 8.
  crate(ctx, 168, 402, 0.95);
  circle(ctx, 180, 366, 14, '#fdf6e7');
  ctx.beginPath();
  ctx.arc(180, 366, 14, 0, Math.PI * 2);
  ctx.strokeStyle = '#b4552f';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  text(ctx, v.has('price') ? '8' : '3', 180, 367, 19, '#8f2d20');

  // Centre stall: fruit pile changes colour; preserve jars lose one.
  fruitPile(ctx, 256, 292, v.has('fruit') ? '#8fce4e' : '#e2483d', '#3f9e57');
  jar(ctx, 318, 308, 1, '#e2762e');
  jar(ctx, 344, 308, 1.08, '#c93b54');
  if (!v.has('jars')) jar(ctx, 331, 272, 0.92, '#e9a13b');
  // Hanging dried herbs.
  for (const hx of [226, 352]) {
    line(ctx, hx, 214, hx, 238, 'rgba(20,18,36,0.8)', 2);
    ellipse(ctx, hx, 252, 9, 17, '#4d8a4a');
    ellipse(ctx, hx - 6, 246, 6, 12, '#5da354', 0.4);
    ellipse(ctx, hx + 6, 246, 6, 12, '#3f7a3c', -0.4);
  }

  // Right stall: bolts of cloth, teapots, lanterns.
  const cloth = ['#177e7a', '#d94f3d', '#7a4a8c', '#e9a13b'];
  cloth.forEach((c, i) => {
    roundRect(ctx, 404 + i * 24, 258, 19, 50, 6, c);
    roundRect(ctx, 404 + i * 24, 258, 19, 9, 4, 'rgba(255,255,255,0.35)');
  });
  for (const [tx, tc] of [[512, '#7fe0d4'], [534, '#ff8fa3']]) {
    ellipse(ctx, tx, 296, 13, 10, tc);
    circle(ctx, tx, 285, 4, '#5d3a24');
    poly(ctx, [[tx + 11, 292], [tx + 21, 286], [tx + 12, 300]], tc);
  }
  lantern(ctx, 420, 244, 0.95, 'rgba(255,190,90,0.55)', '#ffb35c');
  // The big lantern — amber on A, rose on B.
  if (v.has('lantern')) lantern(ctx, 508, 240, 1.18, 'rgba(255,130,160,0.55)', '#ff7d9c');
  else lantern(ctx, 508, 240, 1.18, 'rgba(255,190,90,0.6)', '#ffb35c');
  lantern(ctx, 108, 248, 0.9, 'rgba(255,190,90,0.5)', '#ffd166');

  // Market cat on the left windowsill — gone from postcard B.
  roundRect(ctx, 16, 168, 56, 7, 3, '#332b4a');
  if (!v.has('cat')) cat(ctx, 44, 168, 0.92, '#241f33');
  // Potted plants by the stalls.
  for (const px of [198, 378]) {
    poly(ctx, [[px - 11, 392], [px + 11, 392], [px + 8, 414], [px - 8, 414]], '#b4552f');
    ellipse(ctx, px, 380, 15, 12, '#3f7a3c');
    ellipse(ctx, px - 10, 386, 10, 8, '#4d8a4a');
    ellipse(ctx, px + 10, 386, 10, 8, '#356b33');
  }
}

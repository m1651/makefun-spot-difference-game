// Scene 3 — The Glasshouse Garden, morning light and a fountain.
import {
  PANEL_W, PANEL_H, skyGradient, circle, ellipse, roundRect, poly, line, text,
  seeded, cloud, sunWithRays, tree, flower, gull,
} from './helpers.js';

function glasshouse(ctx, v) {
  const x = 196;
  const w = 190;
  const base = 330;
  const wallTop = 226;
  // Brick base and glass walls.
  roundRect(ctx, x, base - 34, w, 34, 3, '#b4705a');
  for (let i = 0; i < 6; i++) line(ctx, x + 8 + i * 32, base - 34, x + 8 + i * 32, base, 'rgba(90,50,36,0.45)', 2.4);
  ctx.fillStyle = 'rgba(190,232,240,0.72)';
  ctx.fillRect(x + 6, wallTop, w - 12, base - 34 - wallTop);
  // Plants silhouetted inside.
  ellipse(ctx, x + 42, base - 58, 26, 34, 'rgba(63,158,87,0.75)');
  ellipse(ctx, x + 148, base - 54, 24, 30, 'rgba(53,140,74,0.75)');
  ellipse(ctx, x + 95, base - 48, 20, 24, 'rgba(93,183,110,0.7)');
  for (const [fx, fy, fc] of [[x + 34, base - 84, '#ff8fa3'], [x + 56, base - 66, '#ffd166'], [x + 142, base - 80, '#ff8fa3'], [x + 160, base - 60, '#c3a6ff']]) {
    flower(ctx, fx, fy, 0.8, fc);
  }
  // Mullions.
  ctx.strokeStyle = '#f4fbf7';
  ctx.lineWidth = 4;
  for (let i = 0; i <= 5; i++) {
    ctx.beginPath();
    ctx.moveTo(x + 6 + ((w - 12) / 5) * i, wallTop);
    ctx.lineTo(x + 6 + ((w - 12) / 5) * i, base - 34);
    ctx.stroke();
  }
  line(ctx, x + 6, (wallTop + base - 34) / 2, x + w - 6, (wallTop + base - 34) / 2, '#f4fbf7', 4);
  // Pitched glass roof with a finial.
  poly(ctx, [[x - 4, wallTop + 4], [x + w / 2, 148], [x + w + 4, wallTop + 4]], 'rgba(205,240,246,0.8)');
  ctx.strokeStyle = '#f4fbf7';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(x - 4, wallTop + 4);
  ctx.lineTo(x + w / 2, 148);
  ctx.lineTo(x + w + 4, wallTop + 4);
  ctx.stroke();
  for (const k of [0.25, 0.5, 0.75]) {
    line(ctx, x + w * k, wallTop - (wallTop - 148) * (1 - Math.abs(k - 0.5) * 2), x + w * k, wallTop + 2, '#f4fbf7', 3);
  }
  line(ctx, x + w / 2, 148, x + w / 2, 132, '#7a8a94', 4);
  circle(ctx, x + w / 2, 128, 6, '#e9a13b');
  // Door — open on postcard B, shut on A.
  const doorX = x + w / 2 - 21;
  if (v.has('door')) {
    roundRect(ctx, doorX, base - 96, 42, 96, 16, '#2e4a3a');
    poly(ctx, [[doorX + 42, base - 96], [doorX + 66, base - 84], [doorX + 66, base - 6], [doorX + 42, base]], 'rgba(150,210,220,0.9)');
    ctx.strokeStyle = '#f4fbf7';
    ctx.lineWidth = 3.4;
    ctx.strokeRect(doorX + 44, base - 88, 20, 76);
  } else {
    roundRect(ctx, doorX, base - 96, 42, 96, 16, 'rgba(170,225,235,0.92)');
    ctx.strokeStyle = '#f4fbf7';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.roundRect(doorX, base - 96, 42, 96, 16);
    ctx.stroke();
    line(ctx, doorX + 21, base - 96, doorX + 21, base, '#f4fbf7', 3);
    circle(ctx, doorX + 33, base - 46, 3.4, '#e9a13b');
  }
  // Sign over the door.
  roundRect(ctx, x + w / 2 - 52, wallTop - 26, 104, 24, 7, '#2e4a3a');
  text(ctx, 'GLASSHOUSE', x + w / 2, wallTop - 13, 14.5, '#ffe9bd');
}

function sunflower(ctx, x, groundY, h) {
  line(ctx, x, groundY, x + 3, groundY - h, '#3f7a3c', 5);
  ellipse(ctx, x - 13, groundY - h * 0.45, 15, 7, '#4d8a4a', -0.55);
  ellipse(ctx, x + 16, groundY - h * 0.62, 15, 7, '#3f7a3c', 0.55);
  const cx = x + 3;
  const cy = groundY - h - 12;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    ellipse(ctx, cx + Math.cos(a) * 19, cy + Math.sin(a) * 19, 11, 5.4, '#ffc93c', a);
  }
  circle(ctx, cx, cy, 15, '#7a4a2b');
  const seeds = seeded(Math.floor(x));
  for (let i = 0; i < 16; i++) {
    const a = seeds() * Math.PI * 2;
    const r = seeds() * 11;
    circle(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r, 1.8, '#5d3a24');
  }
}

function butterfly(ctx, x, y, s, wing, t, phase) {
  const flap = 0.55 + 0.45 * Math.abs(Math.sin(t * 7 + phase));
  const bobY = Math.sin(t * 2.2 + phase) * 4;
  ellipse(ctx, x - 10 * s * flap, y + bobY - 4 * s, 11 * s * flap, 7.5 * s, wing, -0.55);
  ellipse(ctx, x + 10 * s * flap, y + bobY - 4 * s, 11 * s * flap, 7.5 * s, wing, 0.55);
  ellipse(ctx, x - 8 * s * flap, y + bobY + 5 * s, 8 * s * flap, 6 * s, wing, 0.5);
  ellipse(ctx, x + 8 * s * flap, y + bobY + 5 * s, 8 * s * flap, 6 * s, wing, -0.5);
  ellipse(ctx, x, y + bobY, 3 * s, 10 * s, '#3a3a4a');
  line(ctx, x, y + bobY - 9 * s, x - 7 * s, y + bobY - 17 * s, '#3a3a4a', 1.8);
  line(ctx, x, y + bobY - 9 * s, x + 7 * s, y + bobY - 17 * s, '#3a3a4a', 1.8);
}

function fountain(ctx, v, t) {
  const x = 286;
  const y = 392;
  ellipse(ctx, x, y + 22, 86, 17, '#9db8c4');
  ellipse(ctx, x, y + 18, 78, 14, '#5db8d6');
  ellipse(ctx, x - 30, y + 16, 26, 4.6, 'rgba(255,255,255,0.65)');
  ellipse(ctx, x + 34, y + 21, 20, 4, 'rgba(255,255,255,0.5)');
  roundRect(ctx, x - 9, y - 44, 18, 58, 6, '#b9cdd6');
  ellipse(ctx, x, y - 42, 34, 9, '#9db8c4');
  ellipse(ctx, x, y - 45, 29, 7, '#5db8d6');
  roundRect(ctx, x - 5, y - 70, 10, 26, 4, '#b9cdd6');
  circle(ctx, x, y - 76, 8, '#9db8c4');
  // Water arcs — B's fountain sprays higher and wider.
  const spread = v.has('fountain') ? 62 : 40;
  const height = v.has('fountain') ? 58 : 34;
  ctx.strokeStyle = 'rgba(160,225,250,0.95)';
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  for (const dir of [-1, -0.45, 0.45, 1]) {
    ctx.beginPath();
    ctx.moveTo(x, y - 80);
    ctx.quadraticCurveTo(x + dir * spread * 0.55, y - 80 - height, x + dir * spread, y + 12);
    ctx.stroke();
  }
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + t * 0.7;
    circle(ctx, x + Math.cos(a) * (spread * 0.82), y + 12 + Math.sin(a * 3) * 2.4, 2.4, 'rgba(255,255,255,0.9)');
  }
}

export function drawGarden(ctx, v, t) {
  skyGradient(ctx, [[0, '#8fd8f2'], [0.45, '#cdeffd'], [0.75, '#fdf3d8'], [1, '#fdf3d8']]);
  sunWithRays(ctx, 516, 58, 25, '#ffd166', '#f4a93b', t);
  const drift = Math.sin(t * 0.1) * 7;
  cloud(ctx, 300 + drift, 52, 0.8);
  cloud(ctx, 96 - drift * 0.5, 42, 0.65);
  gull(ctx, 410, 96, 0.75, '#5d7a94');

  // Rolling lawn.
  poly(ctx, [[0, 262], [150, 232], [330, 254], [572, 238], [572, 429], [0, 429]], '#7cc46a');
  poly(ctx, [[0, 330], [200, 306], [420, 326], [572, 314], [572, 429], [0, 429]], '#5da854');
  const grass = seeded(31);
  ctx.strokeStyle = 'rgba(46,110,52,0.55)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 60; i++) {
    const gx = grass() * PANEL_W;
    const gy = 320 + grass() * 104;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + 3, gy - 8 - grass() * 6);
    ctx.stroke();
  }

  // Apple tree — its fruit turns golden on postcard B.
  tree(ctx, 92, 336, 1.28, '#3f9e57');
  const apples = [[58, 196], [92, 178], [126, 198], [70, 232], [112, 234], [92, 214], [44, 222], [140, 224]];
  for (const [ax, ay] of apples) {
    circle(ctx, ax, ay, 8.6, v.has('apples') ? '#f4b63c' : '#e2483d');
    circle(ctx, ax - 2.8, ay - 2.8, 2.6, 'rgba(255,255,255,0.6)');
    ellipse(ctx, ax + 6, ay - 8, 5.4, 2.8, '#2e7a42', -0.5);
  }
  // Fallen apples and a basket.
  circle(ctx, 58, 348, 7, v.has('apples') ? '#f4b63c' : '#e2483d');
  circle(ctx, 132, 352, 7, v.has('apples') ? '#f4b63c' : '#e2483d');
  poly(ctx, [[76, 356], [112, 356], [104, 382], [84, 382]], '#b98a52');
  ctx.beginPath();
  ctx.arc(94, 356, 18, Math.PI, Math.PI * 2);
  ctx.strokeStyle = '#8a5a34';
  ctx.lineWidth = 3.4;
  ctx.stroke();
  circle(ctx, 86, 354, 7.4, v.has('apples') ? '#f4b63c' : '#e2483d');
  circle(ctx, 102, 354, 7.4, v.has('apples') ? '#f4b63c' : '#e2483d');

  glasshouse(ctx, v);

  // Sunflowers — B grows an extra tall one.
  sunflower(ctx, 452, 352, 104);
  sunflower(ctx, 492, 356, 82);
  if (v.has('sunflower')) sunflower(ctx, 528, 358, 128);
  else sunflower(ctx, 528, 358, 62);

  // Picket fence with a birdhouse whose roof changes colour.
  for (let i = 0; i < 9; i++) {
    const fx = 8 + i * 21;
    poly(ctx, [[fx, 316], [fx + 7, 306], [fx + 14, 316], [fx + 14, 352], [fx, 352]], '#fdf6e7');
  }
  line(ctx, 4, 326, 186, 326, '#e8dcc2', 5);
  line(ctx, 4, 342, 186, 342, '#e8dcc2', 5);
  roundRect(ctx, 36, 262, 34, 40, 4, '#f2c894');
  poly(ctx, [[30, 266], [53, 242], [76, 266]], v.has('birdhouse') ? '#177e7a' : '#d94f3d');
  circle(ctx, 53, 282, 8.6, '#5d3a24');
  line(ctx, 53, 296, 53, 306, '#8a5a34', 3.6);
  ellipse(ctx, 53, 294, 7, 5.4, '#5db8d6');
  circle(ctx, 58, 288, 4.2, '#5db8d6');

  // Flower bed — pink blooms become violet on B.
  ellipse(ctx, 196, 366, 74, 20, '#6b4632');
  ellipse(ctx, 196, 360, 70, 17, '#7d543a');
  const bed = seeded(17);
  const bloom = v.has('flowers') ? '#9a6ae0' : '#ff7d9c';
  for (let i = 0; i < 15; i++) {
    const fx = 140 + bed() * 112;
    const fy = 344 + bed() * 26;
    line(ctx, fx, fy + 12, fx, fy + 2, '#3f7a3c', 2.4);
    flower(ctx, fx, fy, 0.95, i % 3 === 0 ? '#ffd166' : bloom);
  }

  // Stepping-stone path — one stone is missing on B.
  const stones = [[404, 356], [428, 376], [404, 398], [440, 412]];
  stones.forEach(([sx, sy], i) => {
    if (v.has('stone') && i === 1) return;
    ellipse(ctx, sx, sy, 21, 8.6, '#cfd8dc');
    ellipse(ctx, sx - 5, sy - 2.4, 12, 4.4, '#e8f0f2');
  });

  // Beehive — gains a stripe on B.
  const hiveX = 486;
  const hiveY = 414;
  roundRect(ctx, hiveX - 24, hiveY - 8, 48, 8, 3, '#8a5a34');
  const hiveBands = v.has('beehive') ? 5 : 4;
  for (let i = 0; i < hiveBands; i++) {
    const w = 46 - i * 6;
    roundRect(ctx, hiveX - w / 2, hiveY - 12 - (i + 1) * 13, w, 14, 7, i % 2 ? '#f4b63c' : '#ffd166');
  }
  ellipse(ctx, hiveX, hiveY - 16, 9, 5, '#5d3a24');
  for (let i = 0; i < 3; i++) {
    const bx = hiveX - 38 + Math.sin(t * 2.6 + i * 2.2) * 12;
    const by = hiveY - 44 + Math.cos(t * 3.1 + i * 1.7) * 9;
    ellipse(ctx, bx, by, 5.4, 4.2, '#f4b63c');
    line(ctx, bx - 1.6, by - 4, bx - 1.6, by + 4, '#3a3a4a', 2.2);
    ellipse(ctx, bx, by - 6, 4.6, 2.8, 'rgba(255,255,255,0.8)', -0.4);
  }

  fountain(ctx, v, t);

  // Watering can — red on A, teal on B.
  const can = v.has('can') ? '#177e7a' : '#d94f3d';
  roundRect(ctx, 128, 388, 42, 30, 7, can);
  poly(ctx, [[128, 396], [104, 378], [110, 370], [132, 386]], can);
  ellipse(ctx, 106, 372, 8, 5.4, can, -0.7);
  ctx.beginPath();
  ctx.arc(150, 388, 17, Math.PI, Math.PI * 2);
  ctx.strokeStyle = can;
  ctx.lineWidth = 5;
  ctx.stroke();
  roundRect(ctx, 140, 380, 20, 9, 4, 'rgba(0,0,0,0.2)');

  // Butterflies — B has an extra violet one.
  butterfly(ctx, 160, 120, 1, '#ff8fa3', t, 0.4);
  butterfly(ctx, 424, 150, 0.9, '#5db8d6', t, 2.1);
  if (v.has('butterfly')) butterfly(ctx, 462, 96, 1.05, '#9a6ae0', t, 4.2);

  // Terracotta pots flanking the fountain path.
  for (const [px, pc] of [[196, '#ff7d9c'], [376, '#ffd166']]) {
    poly(ctx, [[px - 14, 404], [px + 14, 404], [px + 10, 426], [px - 10, 426]], '#b4552f');
    roundRect(ctx, px - 15, 398, 30, 8, 3, '#c96a45');
    ellipse(ctx, px, 390, 16, 11, '#3f7a3c');
    flower(ctx, px - 8, 384, 0.85, pc);
    flower(ctx, px + 7, 380, 0.85, pc);
    flower(ctx, px + 1, 392, 0.75, '#fdf6e7');
  }
  // Toadstools by the fence.
  for (const [mx, ms] of [[168, 1], [186, 0.7]]) {
    roundRect(ctx, mx - 3.4 * ms, 414 - 10 * ms, 6.8 * ms, 12 * ms, 3 * ms, '#fdf0d0');
    ctx.beginPath();
    ctx.arc(mx, 414 - 10 * ms, 11 * ms, Math.PI, Math.PI * 2);
    ctx.fillStyle = '#d94f3d';
    ctx.fill();
    circle(ctx, mx - 4 * ms, 414 - 15 * ms, 2 * ms, '#fdf6e7');
    circle(ctx, mx + 4.4 * ms, 414 - 13 * ms, 1.7 * ms, '#fdf6e7');
  }
}

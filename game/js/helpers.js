// Drawing primitives shared by every postcard scene.
// All scenes are painted in a 572 x 429 logical space.
export const PANEL_W = 572;
export const PANEL_H = 429;

export function skyGradient(ctx, stops) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, fill, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = 800, family = 'Georgia, serif') {
  ctx.font = `${weight} ${size}px ${family}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}

// Deterministic pseudo-random from a seed, so both panels match exactly.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function cloud(ctx, x, y, s, fill = 'rgba(255,255,255,0.95)') {
  ellipse(ctx, x, y, 34 * s, 15 * s, fill);
  ellipse(ctx, x - 24 * s, y + 5 * s, 24 * s, 12 * s, fill);
  ellipse(ctx, x + 26 * s, y + 5 * s, 26 * s, 12 * s, fill);
  ellipse(ctx, x + 2 * s, y - 10 * s, 24 * s, 14 * s, fill);
}

export function sunWithRays(ctx, x, y, r, core, ray, t = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(t * 0.4) * 0.04);
  ctx.strokeStyle = ray;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * (r + 7), Math.sin(a) * (r + 7));
    ctx.lineTo(Math.cos(a) * (r + 19), Math.sin(a) * (r + 19));
    ctx.stroke();
  }
  ctx.restore();
  circle(ctx, x, y, r, core);
  circle(ctx, x - r * 0.32, y - r * 0.32, r * 0.55, 'rgba(255,255,255,0.28)');
}

export function gull(ctx, x, y, s, color = '#3d4a63') {
  ctx.beginPath();
  ctx.arc(x - 9 * s, y, 9 * s, Math.PI * 1.12, Math.PI * 1.92);
  ctx.arc(x + 9 * s, y, 9 * s, Math.PI * 1.08, Math.PI * 1.88);
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.6 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function tree(ctx, x, groundY, s, leaf = '#3f9e57', trunk = '#7a4a2b') {
  roundRect(ctx, x - 6 * s, groundY - 62 * s, 12 * s, 62 * s, 5 * s, trunk);
  circle(ctx, x, groundY - 96 * s, 40 * s, leaf);
  circle(ctx, x - 32 * s, groundY - 72 * s, 29 * s, leaf);
  circle(ctx, x + 32 * s, groundY - 72 * s, 29 * s, leaf);
  circle(ctx, x - 14 * s, groundY - 112 * s, 24 * s, 'rgba(255,255,255,0.16)');
}

export function house(ctx, x, groundY, w, h, wall, roof, opts = {}) {
  const top = groundY - h;
  roundRect(ctx, x, top, w, h, 3, wall);
  poly(ctx, [[x - 8, top + 4], [x + w / 2, top - h * 0.52], [x + w + 8, top + 4]], roof);
  if (opts.chimney) roundRect(ctx, x + w * 0.72, top - h * 0.5, 13, 30, 2, '#9a5b4f');
  const win = opts.window || '#ffe9a8';
  roundRect(ctx, x + w * 0.14, top + h * 0.24, w * 0.24, h * 0.3, 3, win);
  roundRect(ctx, x + w * 0.62, top + h * 0.24, w * 0.24, h * 0.3, 3, win);
  line(ctx, x + w * 0.26, top + h * 0.24, x + w * 0.26, top + h * 0.54, 'rgba(46,42,58,0.45)', 2);
  line(ctx, x + w * 0.74, top + h * 0.24, x + w * 0.74, top + h * 0.54, 'rgba(46,42,58,0.45)', 2);
  roundRect(ctx, x + w * 0.4, groundY - h * 0.42, w * 0.2, h * 0.42, 8, opts.door || '#6b4632');
  circle(ctx, x + w * 0.55, groundY - h * 0.2, 2.6, '#ffd166');
}

export function cat(ctx, x, y, s, fur = '#3a3a4a') {
  // Sitting cat, side view, tail curled round its paws.
  ellipse(ctx, x, y - 13 * s, 15 * s, 16 * s, fur);
  circle(ctx, x + 3 * s, y - 34 * s, 11 * s, fur);
  poly(ctx, [[x - 6 * s, y - 42 * s], [x - 3 * s, y - 53 * s], [x + 2 * s, y - 43 * s]], fur);
  poly(ctx, [[x + 6 * s, y - 44 * s], [x + 11 * s, y - 54 * s], [x + 14 * s, y - 42 * s]], fur);
  ctx.beginPath();
  ctx.arc(x + 2 * s, y - 4 * s, 17 * s, Math.PI * 0.05, Math.PI * 0.95);
  ctx.strokeStyle = fur;
  ctx.lineWidth = 6 * s;
  ctx.lineCap = 'round';
  ctx.stroke();
  circle(ctx, x + 7 * s, y - 35 * s, 1.9 * s, '#ffd166');
  ellipse(ctx, x - 2 * s, y - 16 * s, 7 * s, 10 * s, 'rgba(255,255,255,0.14)');
}

export function barrel(ctx, x, y, s, body = '#a06a3c') {
  roundRect(ctx, x - 15 * s, y - 38 * s, 30 * s, 38 * s, 7 * s, body);
  ellipse(ctx, x, y - 38 * s, 15 * s, 5 * s, '#c08a52');
  line(ctx, x - 15 * s, y - 28 * s, x + 15 * s, y - 28 * s, '#6b4632', 3.4 * s);
  line(ctx, x - 15 * s, y - 10 * s, x + 15 * s, y - 10 * s, '#6b4632', 3.4 * s);
  line(ctx, x - 5 * s, y - 37 * s, x - 5 * s, y - 1 * s, 'rgba(0,0,0,0.16)', 2 * s);
  line(ctx, x + 6 * s, y - 37 * s, x + 6 * s, y - 1 * s, 'rgba(0,0,0,0.16)', 2 * s);
}

export function crate(ctx, x, y, s, fill = '#c9975c') {
  roundRect(ctx, x - 19 * s, y - 30 * s, 38 * s, 30 * s, 3 * s, fill);
  ctx.strokeStyle = 'rgba(90,58,32,0.75)';
  ctx.lineWidth = 2.4 * s;
  ctx.strokeRect(x - 19 * s, y - 30 * s, 38 * s, 30 * s);
  line(ctx, x - 19 * s, y - 15 * s, x + 19 * s, y - 15 * s, 'rgba(90,58,32,0.6)', 2 * s);
}

export function flower(ctx, x, y, s, petal, center = '#ffd166') {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 6 * s, y + Math.sin(a) * 6 * s, 5.4 * s, 4 * s, petal, a);
  }
  circle(ctx, x, y, 3.6 * s, center);
}

export function lantern(ctx, x, y, s, glow, body) {
  line(ctx, x, y - 30 * s, x, y - 15 * s, 'rgba(30,26,44,0.8)', 2 * s);
  const halo = ctx.createRadialGradient(x, y, 2, x, y, 34 * s);
  halo.addColorStop(0, glow);
  halo.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(x, y, 34 * s, 0, Math.PI * 2);
  ctx.fill();
  ellipse(ctx, x, y, 14 * s, 17 * s, body);
  ctx.strokeStyle = 'rgba(90,40,20,0.55)';
  ctx.lineWidth = 1.6 * s;
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(2, 14 * s * Math.cos(k * 1.2)), 17 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  roundRect(ctx, x - 7 * s, y - 20 * s, 14 * s, 5 * s, 2 * s, '#5d3a24');
  roundRect(ctx, x - 7 * s, y + 15 * s, 14 * s, 5 * s, 2 * s, '#5d3a24');
  line(ctx, x, y + 20 * s, x, y + 30 * s, '#d94f3d', 2.6 * s);
}

export function bunting(ctx, x1, y1, x2, y2, sag, colors, flipIndex = -1, flipColor = '#ffffff') {
  const midX = (x1 + x2) / 2;
  const midY = Math.max(y1, y2) + sag;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo(midX, midY, x2, y2);
  ctx.strokeStyle = 'rgba(46,42,58,0.65)';
  ctx.lineWidth = 2;
  ctx.stroke();
  const n = colors.length;
  for (let i = 0; i < n; i++) {
    const t0 = (i + 0.12) / n;
    const t1 = (i + 0.88) / n;
    const tm = (t0 + t1) / 2;
    const pt = (t) => [
      (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * midX + t * t * x2,
      (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * midY + t * t * y2,
    ];
    const [ax, ay] = pt(t0);
    const [bx, by] = pt(t1);
    const [mx, my] = pt(tm);
    poly(ctx, [[ax, ay], [bx, by], [mx, my + 21]], i === flipIndex ? flipColor : colors[i]);
  }
}

export function lampPost(ctx, x, groundY, s, lit = true) {
  line(ctx, x, groundY, x, groundY - 86 * s, '#33404f', 5 * s);
  line(ctx, x, groundY - 86 * s, x + 16 * s, groundY - 92 * s, '#33404f', 4 * s);
  if (lit) {
    const halo = ctx.createRadialGradient(x + 19 * s, groundY - 86 * s, 2, x + 19 * s, groundY - 86 * s, 30 * s);
    halo.addColorStop(0, 'rgba(255,214,120,0.85)');
    halo.addColorStop(1, 'rgba(255,214,120,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(x + 19 * s, groundY - 86 * s, 30 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  circle(ctx, x + 19 * s, groundY - 86 * s, 7 * s, lit ? '#ffe3a1' : '#9fb4c4');
  poly(ctx, [[x + 10 * s, groundY - 92 * s], [x + 28 * s, groundY - 92 * s], [x + 19 * s, groundY - 102 * s]], '#33404f');
}

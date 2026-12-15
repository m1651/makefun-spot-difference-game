// The Twin Postcards — game state, input, HUD, markers and the hunt itself.
import { PANEL_W, PANEL_H } from './helpers.js';
import { SCENES, SCENE_ORDER, DIFFICULTIES } from './scenes.js';
import {
  setSoundEnabled, playClick, playFound, playMistake, playHint, playTick, playWin, playLose,
} from './audio.js';

const $ = (id) => document.getElementById(id);
const panels = [
  { canvas: $('panel-left'), wrap: $('wrap-left'), side: 'A' },
  { canvas: $('panel-right'), wrap: $('wrap-right'), side: 'B' },
];
for (const p of panels) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  p.canvas.width = PANEL_W * dpr;
  p.canvas.height = PANEL_H * dpr;
  p.ctx = p.canvas.getContext('2d');
  p.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

const state = {
  sceneId: 'harbor',
  difficultyId: 'classic',
  active: [],            // difference objects in play this round
  found: new Map(),      // id -> performance timestamp of the find
  score: 0,
  mistakes: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  streak: 0,
  lastFindAt: -Infinity,
  timeLeft: 240,
  running: false,
  paused: false,
  over: false,
  hintId: null,
  hintUntil: 0,
  ripples: [],           // mistake X marks {side,x,y,at}
  popups: [],            // floating score text {side,x,y,text,at}
  confetti: [],
  cursor: { side: 'A', x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  sound: true,
  staged: false,
  frozenAt: null,
  lastTickSecond: -1,
};

const scene = () => SCENES[state.sceneId];
const difficulty = () => DIFFICULTIES[state.difficultyId];
const remaining = () => state.active.length - state.found.size;
const now = () => (state.frozenAt !== null ? state.frozenAt : performance.now());

function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

let toastTimer = null;
function toast(message, bad = false) {
  const el = $('toast');
  el.textContent = message;
  el.className = bad ? 'show bad' : 'show';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = ''; }, 2400);
}

function startRound(sceneId = state.sceneId, difficultyId = state.difficultyId) {
  state.sceneId = sceneId;
  state.difficultyId = difficultyId;
  const d = difficulty();
  state.active = scene().differences.slice(0, d.count);
  state.found = new Map();
  state.score = 0;
  state.mistakes = 0;
  state.hintsLeft = d.hints;
  state.hintsUsed = 0;
  state.streak = 0;
  state.lastFindAt = -Infinity;
  state.timeLeft = d.seconds;
  state.running = true;
  state.paused = false;
  state.over = false;
  state.hintId = null;
  state.ripples = [];
  state.popups = [];
  state.confetti = [];
  state.lastTickSecond = -1;
  $('overlay').hidden = true;
  $('pause-btn').textContent = 'Pause';
  syncHud();
}

function syncHud() {
  $('remaining-count').textContent = String(remaining());
  $('found-count').textContent = `${state.found.size} of ${state.active.length} found`;
  $('scene-name').textContent = `${scene().name} · ${difficulty().name}`;
  $('timer-text').textContent = formatTime(state.timeLeft);
  const frac = Math.max(0, Math.min(1, state.timeLeft / difficulty().seconds));
  $('timer-bar').style.width = `${frac * 100}%`;
  const low = state.timeLeft <= 30 && state.running && !state.over;
  $('timer-text').className = low ? 'low' : '';
  $('timer-bar').className = low ? 'low' : '';
  $('score-text').textContent = String(state.score);
  $('mistakes-text').textContent = `Mistakes ${state.mistakes}`;
  $('hints-left').textContent = `×${state.hintsLeft}`;
  $('hint-btn').disabled = state.hintsLeft <= 0 || state.over;
  const dots = $('progress-dots');
  dots.innerHTML = '';
  for (const diff of state.active) {
    const dot = document.createElement('span');
    dot.className = state.found.has(diff.id) ? 'dot found' : 'dot';
    dot.title = state.found.has(diff.id) ? diff.label : 'Still hiding…';
    dots.appendChild(dot);
  }
  for (const id of SCENE_ORDER) $(`tab-${id}`).classList.toggle('active', id === state.sceneId);
  for (const id of Object.keys(DIFFICULTIES)) $(`diff-${id}`).classList.toggle('active', id === state.difficultyId);
  const label = $('streak-label');
  if (state.over) label.textContent = remaining() === 0 ? 'Postcard pair complete!' : 'Out of time — the twins keep their secrets.';
  else if (state.streak >= 2) {
    label.textContent = `Streak ×${state.streak} — keep the chain alive!`;
    label.className = 'hot';
    return;
  } else if (state.found.size === 0) label.textContent = 'Click either picture where the twins disagree';
  else label.textContent = `${remaining()} still hiding…`;
  label.className = '';
}

function markAt(side, x, y) {
  if (!state.running || state.paused || state.over) return;
  const scale = difficulty().hitScale;
  const already = state.active.find((d) => state.found.has(d.id)
    && Math.hypot(d.x - x, d.y - y) <= d.r * scale);
  if (already) {
    toast(`Already found — ${already.label.toLowerCase()}.`);
    return;
  }
  const hit = state.active.find((d) => !state.found.has(d.id)
    && Math.hypot(d.x - x, d.y - y) <= d.r * scale);
  if (hit) {
    const t = now();
    state.streak = t - state.lastFindAt < 9000 ? state.streak + 1 : 1;
    state.lastFindAt = t;
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    state.found.set(hit.id, t);
    if (state.hintId === hit.id) state.hintId = null;
    state.popups.push({ side, x: hit.x, y: hit.y - hit.r - 6, text: `+${gained}`, at: t });
    playFound(state.streak - 1);
    toast(`Found it — ${hit.label.toLowerCase()}! ${remaining()} to go.`);
    if (remaining() === 0) winRound();
  } else {
    state.mistakes += 1;
    state.streak = 0;
    const penalty = difficulty().mistakeSeconds;
    if (penalty > 0) state.timeLeft = Math.max(0, state.timeLeft - penalty);
    state.ripples.push({ side, x, y, at: now() });
    const wrap = side === 'A' ? panels[0].wrap : panels[1].wrap;
    wrap.classList.remove('shake');
    void wrap.offsetWidth;
    wrap.classList.add('shake');
    playMistake();
    toast(penalty > 0 ? `No difference there — ${penalty} seconds gone.` : 'No difference there — keep looking.', true);
    if (state.timeLeft <= 0) loseRound();
  }
  syncHud();
}

function useHint() {
  if (!state.running || state.paused || state.over || state.hintsLeft <= 0) return;
  const hiding = state.active.filter((d) => !state.found.has(d.id));
  if (!hiding.length) return;
  const pick = hiding[Math.floor(Math.random() * hiding.length)];
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 40);
  state.hintId = pick.id;
  state.hintUntil = now() + 2800;
  playHint();
  toast('A hint rings on both postcards…');
  syncHud();
}

function starsEarned() {
  let stars = 3;
  if (state.mistakes >= 3 || state.hintsUsed >= 2) stars -= 1;
  if (state.timeLeft < difficulty().seconds * 0.12) stars -= 1;
  return Math.max(1, stars);
}

function showOverlay(won) {
  const stars = won ? starsEarned() : 0;
  $('overlay-stars').innerHTML = [1, 2, 3]
    .map((i) => `<span class="${i <= stars ? '' : 'dim'}">★</span>`).join('');
  $('overlay-title').textContent = won ? 'Every difference found!' : 'Out of time!';
  $('overlay-text').textContent = won
    ? `${scene().name} — the twins have no secrets left. ${scene().blurb}`
    : `${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden in ${scene().name}.`;
  $('overlay-stats').innerHTML = [
    [`${state.found.size}/${state.active.length}`, 'Found'],
    [String(state.score), 'Score'],
    [formatTime(state.timeLeft), 'Time left'],
    [String(state.mistakes), 'Mistakes'],
  ].map(([v, k]) => `<div class="stat"><b>${v}</b><span>${k}</span></div>`).join('');
  const idx = SCENE_ORDER.indexOf(state.sceneId);
  $('overlay-next').textContent = idx === SCENE_ORDER.length - 1 ? 'Back to the harbor' : 'Next postcard';
  $('overlay').hidden = false;
}

function winRound() {
  state.over = true;
  state.running = false;
  const bonus = Math.ceil(state.timeLeft) * 2;
  state.score += bonus;
  state.popups.push({ side: 'A', x: PANEL_W / 2, y: 70, text: `Time bonus +${bonus}`, at: now() });
  spawnConfetti();
  playWin();
  setTimeout(() => showOverlay(true), state.staged ? 0 : 900);
  syncHud();
}

function loseRound() {
  state.over = true;
  state.running = false;
  state.timeLeft = 0;
  playLose();
  showOverlay(false);
  syncHud();
}

function spawnConfetti() {
  const colors = ['#d94f3d', '#ffd166', '#177e7a', '#ff8fa3', '#7a4a8c', '#35b6a4'];
  state.confetti = Array.from({ length: 130 }, (_, i) => ({
    x: (i * 173) % PANEL_W,
    y: -20 - ((i * 97) % 260),
    vx: ((i * 37) % 41) - 20,
    vy: 55 + ((i * 53) % 70),
    size: 5 + ((i * 29) % 6),
    rot: (i * 0.7) % Math.PI,
    vr: ((i * 41) % 30) / 10 - 1.5,
    color: colors[i % colors.length],
    at: now(),
  }));
}

// ---------- painting ----------
function drawMarker(ctx, diff, t) {
  const foundAt = state.found.get(diff.id);
  const age = Math.min(1, (t - foundAt) / 320);
  const pop = 1 + Math.sin(age * Math.PI) * 0.22;
  const r = diff.r * 0.8 * pop;
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.95)';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
  ctx.strokeStyle = '#2e9e5b';
  ctx.lineWidth = 4;
  ctx.stroke();
  // Check badge at the ring's shoulder.
  const bx = diff.x + r * 0.74;
  const by = diff.y - r * 0.74;
  ctx.beginPath();
  ctx.arc(bx, by, 12.5, 0, Math.PI * 2);
  ctx.fillStyle = '#2e9e5b';
  ctx.fill();
  ctx.lineWidth = 2.6;
  ctx.strokeStyle = '#ffffff';
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 5.5, by + 0.5);
  ctx.lineTo(bx - 1.5, by + 4.5);
  ctx.lineTo(bx + 6, by - 4.5);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
}

function drawPanel(panel, tSeconds, tMs) {
  const { ctx, side } = panel;
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  const applied = side === 'B' ? new Set(state.active.map((d) => d.id)) : new Set();
  scene().draw(ctx, applied, tSeconds);

  if (state.paused && !state.over) {
    ctx.fillStyle = 'rgba(46,42,58,0.55)';
    ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    ctx.font = '800 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffe9bd';
    ctx.fillText('Paused', PANEL_W / 2, PANEL_H / 2);
    return;
  }

  for (const diff of state.active) {
    if (state.found.has(diff.id)) drawMarker(ctx, diff, tMs);
  }

  if (state.hintId && tMs < state.hintUntil) {
    const diff = state.active.find((d) => d.id === state.hintId);
    if (diff) {
      const pulse = 1 + Math.sin(tMs / 160) * 0.13;
      ctx.beginPath();
      ctx.arc(diff.x, diff.y, diff.r * 1.05 * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = '#e9a13b';
      ctx.lineWidth = 4.5;
      ctx.setLineDash([11, 8]);
      ctx.lineDashOffset = -tMs / 28;
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  state.ripples = state.ripples.filter((r) => tMs - r.at < 650);
  for (const r of state.ripples) {
    if (r.side !== side) continue;
    const age = (tMs - r.at) / 650;
    ctx.globalAlpha = 1 - age;
    ctx.strokeStyle = '#d94f3d';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    const s = 11 + age * 7;
    ctx.beginPath();
    ctx.moveTo(r.x - s, r.y - s);
    ctx.lineTo(r.x + s, r.y + s);
    ctx.moveTo(r.x + s, r.y - s);
    ctx.lineTo(r.x - s, r.y + s);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  state.popups = state.popups.filter((p) => tMs - p.at < 1400);
  for (const p of state.popups) {
    if (p.side !== side) continue;
    const age = (tMs - p.at) / 1400;
    ctx.globalAlpha = 1 - age * age;
    ctx.font = '800 24px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.lineWidth = 5;
    ctx.strokeStyle = 'rgba(46,42,58,0.85)';
    const y = p.y - age * 42;
    ctx.strokeText(p.text, p.x, y);
    ctx.fillStyle = '#ffd166';
    ctx.fillText(p.text, p.x, y);
    ctx.globalAlpha = 1;
  }

  if (state.confetti.length) {
    const elapsed = (tMs - state.confetti[0].at) / 1000;
    for (const c of state.confetti) {
      const y = c.y + c.vy * elapsed;
      if (y > PANEL_H + 24) continue;
      ctx.save();
      ctx.translate(c.x + Math.sin(elapsed * 2.4 + c.rot) * 14 + c.vx * elapsed * 0.3, y);
      ctx.rotate(c.rot + c.vr * elapsed);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.size / 2, -c.size / 4, c.size, c.size / 2);
      ctx.restore();
    }
  }

  if (state.cursor.visible && state.cursor.side === side && !state.over) {
    const { x, y } = state.cursor;
    ctx.strokeStyle = '#d94f3d';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x, y, 17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 25, y); ctx.lineTo(x - 9, y);
    ctx.moveTo(x + 9, y); ctx.lineTo(x + 25, y);
    ctx.moveTo(x, y - 25); ctx.lineTo(x, y - 9);
    ctx.moveTo(x, y + 9); ctx.lineTo(x, y + 25);
    ctx.stroke();
    ctx.fillStyle = '#d94f3d';
    ctx.beginPath();
    ctx.arc(x, y, 2.6, 0, Math.PI * 2);
    ctx.fill();
  }
}

let lastFrame = performance.now();
function frame(tMs) {
  const dt = Math.min(0.1, (tMs - lastFrame) / 1000);
  lastFrame = tMs;
  if (state.running && !state.paused && !state.over && !state.staged) {
    state.timeLeft -= dt;
    const whole = Math.ceil(state.timeLeft);
    if (whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) playTick();
      syncHud();
    }
    if (state.timeLeft <= 0) loseRound();
  }
  const tSeconds = state.staged ? 2.4 : tMs / 1000;
  const drawMs = state.staged ? state.frozenAt : tMs;
  for (const panel of panels) drawPanel(panel, tSeconds, drawMs);
  requestAnimationFrame(frame);
}

// ---------- input ----------
function panelPoint(panel, event) {
  const rect = panel.canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}
for (const panel of panels) {
  panel.canvas.addEventListener('pointerdown', (event) => {
    const { x, y } = panelPoint(panel, event);
    state.cursor = { side: panel.side, x, y, visible: false };
    markAt(panel.side, x, y);
  });
  panel.canvas.addEventListener('focus', () => {
    state.cursor.side = panel.side;
  });
}

function togglePause() {
  if (state.over || !state.running) return;
  state.paused = !state.paused;
  $('pause-btn').textContent = state.paused ? 'Resume' : 'Pause';
  playClick();
}

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 42 : 15;
  const moves = {
    arrowleft: [-step, 0], arrowright: [step, 0], arrowup: [0, -step], arrowdown: [0, step],
    a: [-step, 0], d: [step, 0], w: [0, -step], s: [0, step],
  };
  if (moves[key]) {
    event.preventDefault();
    state.cursor.visible = true;
    state.cursor.x = Math.max(8, Math.min(PANEL_W - 8, state.cursor.x + moves[key][0]));
    state.cursor.y = Math.max(8, Math.min(PANEL_H - 8, state.cursor.y + moves[key][1]));
  } else if (key === 'enter' || key === ' ') {
    if (document.activeElement?.tagName === 'BUTTON') return;
    event.preventDefault();
    state.cursor.visible = true;
    markAt(state.cursor.side, state.cursor.x, state.cursor.y);
  } else if (key === 'tab') {
    state.cursor.side = state.cursor.side === 'A' ? 'B' : 'A';
    state.cursor.visible = true;
  } else if (key === 'h') useHint();
  else if (key === 'p') togglePause();
  else if (key === 'r') { playClick(); startRound(); }
  else if (key === 'm') $('sound-btn').click();
  else if (['1', '2', '3'].includes(key)) { playClick(); startRound(SCENE_ORDER[Number(key) - 1]); }
});

for (const id of SCENE_ORDER) {
  $(`tab-${id}`).addEventListener('click', () => { playClick(); startRound(id); });
}
for (const id of Object.keys(DIFFICULTIES)) {
  $(`diff-${id}`).addEventListener('click', () => { playClick(); startRound(state.sceneId, id); });
}
$('hint-btn').addEventListener('click', useHint);
$('pause-btn').addEventListener('click', togglePause);
$('restart-btn').addEventListener('click', () => { playClick(); startRound(); });
$('sound-btn').addEventListener('click', () => {
  state.sound = !state.sound;
  setSoundEnabled(state.sound);
  $('sound-btn').textContent = state.sound ? 'Sound on' : 'Sound off';
  if (state.sound) playClick();
});
$('overlay-next').addEventListener('click', () => {
  playClick();
  const idx = SCENE_ORDER.indexOf(state.sceneId);
  startRound(SCENE_ORDER[(idx + 1) % SCENE_ORDER.length]);
});
$('overlay-replay').addEventListener('click', () => { playClick(); startRound(); });

// ---------- staged stills (shareable links / screenshots) ----------
// e.g. #scene=market&found=3&time=142&score=350&hint=1 freezes a mid-hunt moment.
function applyStaging() {
  const params = new URLSearchParams(location.hash.slice(1));
  if (!params.has('scene') && !params.has('found')) return false;
  const sceneId = SCENES[params.get('scene')] ? params.get('scene') : 'harbor';
  const diffId = DIFFICULTIES[params.get('difficulty')] ? params.get('difficulty') : 'classic';
  state.staged = true;
  state.frozenAt = 100000;
  startRound(sceneId, diffId);
  const foundCount = Math.min(state.active.length, Math.max(0, Number(params.get('found')) || 0));
  for (let i = 0; i < foundCount; i++) state.found.set(state.active[i].id, state.frozenAt - 5000);
  state.score = Number(params.get('score')) || foundCount * 100;
  state.mistakes = Number(params.get('mistakes')) || 0;
  state.streak = Number(params.get('streak')) || 0;
  if (params.has('time')) state.timeLeft = Number(params.get('time'));
  if (params.get('hint') === '1') {
    const hiding = state.active.filter((d) => !state.found.has(d.id));
    if (hiding.length) {
      state.hintId = hiding[0].id;
      state.hintUntil = state.frozenAt + 60000;
      state.hintsLeft = Math.max(0, state.hintsLeft - 1);
      state.hintsUsed = 1;
    }
  }
  if (foundCount >= state.active.length) {
    state.over = true;
    state.running = false;
    spawnConfetti();
    for (const c of state.confetti) { c.at = state.frozenAt - 1400; }
    showOverlay(true);
  }
  syncHud();
  return true;
}

if (!applyStaging()) startRound('harbor', 'classic');
requestAnimationFrame(frame);

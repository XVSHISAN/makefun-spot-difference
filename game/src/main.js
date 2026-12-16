// Double Take — spot the difference.
// Two near-identical hand-drawn scenes sit side by side; click either picture
// where they disagree. Found differences get a ring on both pictures, the
// counter tracks how many remain, wrong clicks cost time, and three hints
// per level pulse one unfound spot. Keys: 1-4 pick a level, H hint,
// R restart, M mute, N next level after a win.
import { LEVELS, W, H } from './scenes.js';
import { foundSound, wrongSound, hintSound, clickSound, winSound, setMuted, isMuted } from './audio.js';

const $ = (id) => document.getElementById(id);
const panels = [$('panelA'), $('panelB')];
const ctxs = panels.map((p) => p.getContext('2d'));
const DPR = Math.min(window.devicePixelRatio || 1, 2);
for (const p of panels) {
  p.width = W * DPR;
  p.height = H * DPR;
}

const state = {
  level: 0,
  found: new Set(),
  mistakes: 0,
  hints: 3,
  streak: 0,
  startedAt: 0,
  elapsed: 0,
  penalty: 0,
  running: false,
  won: false,
  hintAt: -1,
  hintUntil: 0,
  wrongAt: null, // {panel, x, y, until}
  toast: '',
  toastUntil: 0,
  score: 0,
  best: JSON.parse(localStorage.getItem('double-take-best') || '{}'),
};

function level() { return LEVELS[state.level]; }
function remaining() { return level().diffs.length - state.found.size; }
function nowSec() {
  return state.elapsed + (state.running ? (performance.now() - state.startedAt) / 1000 : 0) + state.penalty;
}
function fmt(sec) {
  const s = Math.floor(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function startLevel(i, keepScore = false) {
  state.level = i;
  state.found = new Set();
  state.mistakes = 0;
  state.hints = 3;
  state.streak = 0;
  state.elapsed = 0;
  state.penalty = 0;
  state.won = false;
  state.hintAt = -1;
  state.wrongAt = null;
  if (!keepScore) state.score = 0;
  state.startedAt = performance.now();
  state.running = true;
  $('winCard').hidden = true;
  document.querySelectorAll('.levelBtn').forEach((b, j) => b.classList.toggle('active', j === i));
  setToast(`${level().name} — ${level().blurb}`, 4200);
  syncHud();
  draw();
}

function setToast(msg, ms = 2600) {
  state.toast = msg;
  state.toastUntil = performance.now() + ms;
  $('toast').textContent = msg;
  $('toast').classList.add('show');
}

function syncHud() {
  const total = level().diffs.length;
  $('counter').textContent = `${state.found.size} / ${total} found · ${remaining()} to go`;
  $('levelName').textContent = `Level ${state.level + 1} · ${level().name}`;
  $('mistakes').textContent = `✕ ${state.mistakes}`;
  $('score').textContent = `★ ${state.score}`;
  $('hintBtn').textContent = `💡 Hint (${state.hints})`;
  $('hintBtn').disabled = state.hints <= 0 || state.won;
  const dots = $('dots');
  dots.innerHTML = '';
  for (let i = 0; i < total; i++) {
    const s = document.createElement('span');
    s.className = 'dot' + (i < state.found.size ? ' on' : '');
    dots.appendChild(s);
  }
  const best = state.best[level().id];
  $('best').textContent = best ? `Best ${fmt(best)}` : '';
}

function ring(c, x, y, r, t, colour) {
  const pulse = 1 + Math.sin(t / 260) * 0.045;
  c.beginPath();
  c.arc(x, y, r * pulse, 0, Math.PI * 2);
  c.strokeStyle = colour;
  c.lineWidth = 4.5;
  c.shadowColor = 'rgba(0,0,0,0.45)';
  c.shadowBlur = 5;
  c.stroke();
  c.shadowBlur = 0;
  c.beginPath();
  c.arc(x, y, r * pulse + 5, 0, Math.PI * 2);
  c.strokeStyle = 'rgba(255,255,255,0.85)';
  c.lineWidth = 1.8;
  c.stroke();
}

function draw() {
  const t = performance.now();
  for (let v = 0; v < 2; v++) {
    const c = ctxs[v];
    c.setTransform(DPR, 0, 0, DPR, 0, 0);
    c.clearRect(0, 0, W, H);
    level().draw(c, v);
    // Found markers on both pictures.
    for (const i of state.found) {
      const d = level().diffs[i];
      ring(c, d.x, d.y, Math.max(24, d.r * 0.82), t, '#37d67a');
      c.beginPath();
      c.moveTo(d.x - 8, d.y);
      c.lineTo(d.x - 2.5, d.y + 6);
      c.lineTo(d.x + 9, d.y - 7);
      c.strokeStyle = '#37d67a';
      c.lineWidth = 4;
      c.lineCap = 'round';
      c.lineJoin = 'round';
      c.stroke();
    }
    // Hint pulse.
    if (state.hintAt >= 0 && t < state.hintUntil && !state.found.has(state.hintAt)) {
      const d = level().diffs[state.hintAt];
      const k = ((t % 900) / 900);
      c.beginPath();
      c.arc(d.x, d.y, 14 + k * 46, 0, Math.PI * 2);
      c.strokeStyle = `rgba(255,209,102,${0.95 - k * 0.8})`;
      c.lineWidth = 4;
      c.stroke();
      ring(c, d.x, d.y, 26, t, '#ffd166');
    }
    // Wrong-click X.
    if (state.wrongAt && state.wrongAt.panel === v && t < state.wrongAt.until) {
      const { x, y } = state.wrongAt;
      const shake = Math.sin(t / 28) * 2.5;
      c.strokeStyle = '#ff5964';
      c.lineWidth = 6;
      c.lineCap = 'round';
      c.beginPath();
      c.moveTo(x - 13 + shake, y - 13);
      c.lineTo(x + 13 + shake, y + 13);
      c.moveTo(x + 13 + shake, y - 13);
      c.lineTo(x - 13 + shake, y + 13);
      c.stroke();
    }
  }
}

function panelPoint(ev, panel) {
  const rect = panel.getBoundingClientRect();
  return {
    x: ((ev.clientX - rect.left) / rect.width) * W,
    y: ((ev.clientY - rect.top) / rect.height) * H,
  };
}

function onClick(v) {
  return (ev) => {
    if (state.won) return;
    const { x, y } = panelPoint(ev, panels[v]);
    const diffs = level().diffs;
    let hit = -1;
    let bestDist = Infinity;
    diffs.forEach((d, i) => {
      if (state.found.has(i)) return;
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist <= d.r && dist < bestDist) { hit = i; bestDist = dist; }
    });
    if (hit >= 0) {
      state.found.add(hit);
      state.streak += 1;
      const gained = 100 + state.streak * 10;
      state.score += gained;
      foundSound(state.streak);
      setToast(`✓ ${diffs[hit].label}  (+${gained})`);
      if (state.hintAt === hit) state.hintAt = -1;
      if (remaining() === 0) win();
    } else {
      // Clicking an already-found spot is free; anything else costs 5 seconds.
      const onFound = diffs.some((d, i) => state.found.has(i) && Math.hypot(x - d.x, y - d.y) <= d.r);
      if (!onFound) {
        state.mistakes += 1;
        state.streak = 0;
        state.penalty += 5;
        state.wrongAt = { panel: v, x, y, until: performance.now() + 650 };
        wrongSound();
        setToast('✕ Not a difference — +5s', 1500);
      }
    }
    syncHud();
    draw();
  };
}

function win() {
  state.won = true;
  state.running = false;
  state.elapsed = nowSec();
  const timeBonus = Math.max(0, 600 - Math.floor(state.elapsed) * 2);
  const hintBonus = state.hints * 50;
  state.score += timeBonus + hintBonus;
  const id = level().id;
  if (!state.best[id] || state.elapsed < state.best[id]) {
    state.best[id] = Math.floor(state.elapsed);
    localStorage.setItem('double-take-best', JSON.stringify(state.best));
  }
  const stars = state.mistakes === 0 && state.hints === 3 ? 3 : state.mistakes <= 3 ? 2 : 1;
  $('winStars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('winText').textContent =
    `${level().name} cleared in ${fmt(state.elapsed)} with ${state.mistakes} mistake${state.mistakes === 1 ? '' : 's'}. ` +
    `Time bonus +${timeBonus}, unused hints +${hintBonus}. Score ${state.score}.`;
  $('nextBtn').textContent = state.level < LEVELS.length - 1 ? 'Next level →' : 'Play again ↺';
  $('winCard').hidden = false;
  winSound();
  syncHud();
}

function useHint() {
  if (state.hints <= 0 || state.won || remaining() === 0) return;
  const open = level().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  state.hintAt = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = performance.now() + 2600;
  state.hints -= 1;
  state.score = Math.max(0, state.score - 40);
  hintSound();
  setToast('💡 Look where the gold rings pulse…', 2000);
  syncHud();
  draw();
}

panels.forEach((p, v) => p.addEventListener('pointerdown', onClick(v)));
$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => { clickSound(); startLevel(state.level, true); });
$('nextBtn').addEventListener('click', () => {
  clickSound();
  startLevel(state.level < LEVELS.length - 1 ? state.level + 1 : 0, state.level < LEVELS.length - 1);
});
$('muteBtn').addEventListener('click', () => {
  setMuted(!isMuted());
  $('muteBtn').textContent = isMuted() ? '🔇' : '🔊';
});
document.querySelectorAll('.levelBtn').forEach((b, i) =>
  b.addEventListener('click', () => { clickSound(); startLevel(i); }));

window.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  if (k >= '1' && k <= String(LEVELS.length)) startLevel(Number(k) - 1);
  else if (k === 'h') useHint();
  else if (k === 'r') startLevel(state.level, true);
  else if (k === 'm') $('muteBtn').click();
  else if (k === 'n' && state.won) $('nextBtn').click();
});

// Clock + animation loop (markers pulse, hint rings expand).
function frame() {
  $('timer').textContent = `⏱ ${fmt(nowSec())}`;
  if (performance.now() > state.toastUntil) $('toast').classList.remove('show');
  draw();
  requestAnimationFrame(frame);
}

// Screenshot staging: ?shot=1..4 starts that level and plays real clicks on
// the first few differences, so the frame shows markers, the counter and
// several differences still unfound — exactly as mid-game looks.
const params = new URLSearchParams(location.search);
const shot = Number(params.get('shot'));
if (shot >= 1 && shot <= LEVELS.length) {
  startLevel(shot - 1);
  const preFound = [3, 4, 3, 5][shot - 1];
  for (let i = 0; i < preFound; i++) {
    state.found.add(i);
    state.streak += 1;
    state.score += 100 + state.streak * 10;
  }
  state.elapsed = [47, 83, 65, 112][shot - 1];
  state.startedAt = performance.now();
  state.mistakes = shot - 1;
  setToast(`✓ ${level().diffs[preFound - 1].label}`, 60000);
  syncHud();
  draw();
} else {
  startLevel(0);
}
requestAnimationFrame(frame);

// Four original scenes, each drawn twice. `variant` 0 is the reference picture and
// variant 1 is the twin with the level's differences applied. Every difference is
// listed with the centre and radius a click must land in, in panel coordinates
// (the panel is W x H logical pixels; the renderer scales it to fit).

export const W = 560;
export const H = 520;

// Deterministic pseudo-random stream so both twins share every incidental detail.
function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}
function circ(c, x, y, r, fill) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}
function line(c, x1, y1, x2, y2, stroke, width = 2) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.lineCap = 'round';
  c.stroke();
}
function text(c, str, x, y, size, fill, weight = 700, align = 'center', font = 'Georgia, serif') {
  c.fillStyle = fill;
  c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}
function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [at, col] of stops) g.addColorStop(at, col);
  return g;
}
function star(c, x, y, r, fill, rot = -Math.PI / 2) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}
function cat(c, x, y, s, body, stripe) {
  // Sitting cat, side view, tail curled round its paws.
  ell(c, x, y, 26 * s, 20 * s, body);
  circ(c, x + 16 * s, y - 22 * s, 15 * s, body);
  poly(c, [[x + 5 * s, y - 32 * s], [x + 9 * s, y - 46 * s], [x + 16 * s, y - 34 * s]], body);
  poly(c, [[x + 20 * s, y - 34 * s], [x + 28 * s, y - 45 * s], [x + 29 * s, y - 30 * s]], body);
  c.beginPath();
  c.arc(x - 4 * s, y + 8 * s, 30 * s, Math.PI * 0.15, Math.PI * 0.95);
  c.strokeStyle = body;
  c.lineWidth = 9 * s;
  c.lineCap = 'round';
  c.stroke();
  for (let i = 0; i < 3; i++) line(c, x - 12 * s + i * 9 * s, y - 14 * s, x - 9 * s + i * 9 * s, y - 2 * s, stripe, 3.4 * s);
  circ(c, x + 21 * s, y - 24 * s, 2.4 * s, '#26303a');
  line(c, x + 27 * s, y - 16 * s, x + 38 * s, y - 18 * s, '#26303a55', 1.4 * s);
  line(c, x + 27 * s, y - 13 * s, x + 38 * s, y - 11 * s, '#26303a55', 1.4 * s);
}
function bird(c, x, y, s, col) {
  c.beginPath();
  c.arc(x - 9 * s, y, 9 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.arc(x + 9 * s, y, 9 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.strokeStyle = col;
  c.lineWidth = 2.6 * s;
  c.lineCap = 'round';
  c.stroke();
}

// ---------------------------------------------------------------- bookshop
function bookshop(c, v) {
  const d = v === 1;
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#f3dfC2'], [1, '#e8c9a0']]);
  c.fillRect(0, 0, W, H);
  // Wallpaper dots
  const r0 = rng(11);
  c.fillStyle = '#d9b48355';
  for (let i = 0; i < 90; i++) circ(c, r0() * W, r0() * 380, 2.2, '#d9b48355');
  // Floor
  c.fillStyle = '#9a6a44';
  c.fillRect(0, 404, W, H - 404);
  for (let x = -40; x < W; x += 64) line(c, x, 404, x + 26, H, '#7d5433', 3);
  line(c, 0, 404, W, 404, '#7d5433', 4);
  // Rug
  ell(c, 292, 468, 168, 40, '#a8402f');
  ell(c, 292, 468, 140, 31, '#c0563c');
  ell(c, 292, 468, 104, 21, '#a8402f');
  for (let i = 0; i < 9; i++) star(c, 196 + i * 24, 468, 6, '#e9c46a');

  // Window with evening sky (difference: a bird crosses the moon in the twin)
  rr(c, 34, 44, 150, 196, 10); c.fillStyle = '#5b4632'; c.fill();
  rr(c, 44, 54, 130, 176, 6);
  c.fillStyle = grad(c, 0, 54, 0, 230, [[0, '#2e4a73'], [1, '#7d9bbd']]);
  c.fill();
  c.save();
  rr(c, 44, 54, 130, 176, 6); c.clip();
  const rs = rng(7);
  for (let i = 0; i < 26; i++) circ(c, 48 + rs() * 122, 58 + rs() * 110, 1.6, '#ffffffcc');
  circ(c, 138, 96, 24, '#f6e7bd');
  circ(c, 130, 90, 20, '#37557f');
  poly(c, [[44, 230], [86, 178], [122, 208], [150, 186], [174, 230]], '#22344f');
  for (const [wx, wy] of [[96, 206], [132, 214], [66, 216]]) { c.fillStyle = '#ffd97a'; c.fillRect(wx, wy, 7, 9); }
  if (d) bird(c, 138, 96, 1.15, '#1c2b40');
  c.restore();
  line(c, 109, 54, 109, 230, '#5b4632', 7);
  line(c, 44, 142, 174, 142, '#5b4632', 7);
  c.fillStyle = '#6d543c'; c.fillRect(28, 238, 162, 10);
  // Plant on the sill (difference: one flower fewer in the twin)
  poly(c, [[66, 238], [74, 212], [102, 212], [110, 238]], '#b5542f');
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    ell(c, 88 + Math.cos(a) * 22, 202 + Math.sin(a) * 20, 13, 6, i % 2 ? '#4e7d4a' : '#5d9157', a);
  }
  const flowers = d ? [[70, 188], [104, 186]] : [[70, 188], [88, 178], [104, 186]];
  for (const [fx, fy] of flowers) { circ(c, fx, fy, 7, '#e56b8c'); circ(c, fx, fy, 3, '#ffd166'); }

  // Bookshelves
  const spineCols = ['#a8402f', '#2e6f73', '#e0a458', '#5b5ea6', '#7d9b76', '#c0563c', '#38618c', '#d9b483'];
  function shelf(x, y, w, rows, seed, recolorAt) {
    c.fillStyle = '#6d4a2f';
    c.fillRect(x - 6, y - 8, w + 12, rows * 58 + 14);
    const r = rng(seed);
    for (let row = 0; row < rows; row++) {
      const sy = y + row * 58;
      c.fillStyle = '#54382a';
      c.fillRect(x, sy, w, 46);
      let bx = x + 5;
      let idx = 0;
      while (bx < x + w - 14) {
        const bw = 11 + r() * 10;
        const bh = 32 + r() * 11;
        let col = spineCols[Math.floor(r() * spineCols.length)];
        if (recolorAt && row === recolorAt[0] && idx === recolorAt[1]) col = d ? '#f2d13d' : '#2e6f73';
        c.fillStyle = col;
        c.fillRect(bx, sy + 46 - bh, bw - 2, bh);
        c.fillStyle = '#ffffff33';
        c.fillRect(bx, sy + 46 - bh + 5, bw - 2, 3);
        bx += bw;
        idx++;
      }
      c.fillStyle = '#7d5433';
      c.fillRect(x - 4, sy + 46, w + 8, 7);
    }
  }
  shelf(216, 52, 196, 4, 23, [1, 4]); // difference: one spine turns yellow
  shelf(440, 52, 96, 4, 41, null);
  // Ladder leaning on the tall shelf
  line(c, 398, 404, 436, 96, '#8a6238', 7);
  line(c, 428, 404, 462, 96, '#8a6238', 7);
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    line(c, 398 + 38 * t + 4, 380 - 260 * t, 428 + 34 * t - 2, 380 - 260 * t, '#a87c4c', 6);
  }

  // Clock (difference: the hands tell a different time)
  circ(c, 482, 330, 34, '#5b4632');
  circ(c, 482, 330, 28, '#fdf6e3');
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    line(c, 482 + Math.cos(a) * 23, 330 + Math.sin(a) * 23, 482 + Math.cos(a) * 26, 330 + Math.sin(a) * 26, '#5b4632', 2);
  }
  const hourA = d ? -Math.PI / 2 + 2.6 : -Math.PI / 2 + 1.05;
  const minA = d ? -Math.PI / 2 + 5.2 : -Math.PI / 2 + 3.65;
  line(c, 482, 330, 482 + Math.cos(hourA) * 15, 330 + Math.sin(hourA) * 15, '#26303a', 4.5);
  line(c, 482, 330, 482 + Math.cos(minA) * 22, 330 + Math.sin(minA) * 22, '#26303a', 3);
  circ(c, 482, 330, 3.4, '#a8402f');

  // Poster (difference: the big star is missing in the twin)
  rr(c, 52, 278, 104, 128, 4); c.fillStyle = '#fdf6e3'; c.fill();
  c.strokeStyle = '#5b4632'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#2e4a73'; c.fillRect(60, 286, 88, 62);
  if (!d) star(c, 104, 317, 22, '#ffd166');
  else circ(c, 104, 317, 15, '#f6e7bd');
  text(c, 'STORY', 104, 364, 19, '#5b4632');
  text(c, 'NIGHT', 104, 386, 19, '#a8402f');

  // Reading table, lamp (difference: shade colour), teapot and cup
  ell(c, 300, 402, 108, 14, '#00000022');
  c.fillStyle = '#7d5433';
  c.fillRect(216, 356, 168, 12);
  c.fillRect(230, 368, 10, 38);
  c.fillRect(360, 368, 10, 38);
  line(c, 258, 356, 258, 306, '#3c4653', 6);
  poly(c, [[232, 308], [284, 308], [270, 272], [246, 272]], d ? '#2e6f73' : '#e0a458');
  ell(c, 258, 312, 30, 7, d ? '#256065' : '#c98f45');
  if (!d) { const g = c.createRadialGradient(258, 318, 4, 258, 318, 64); g.addColorStop(0, '#ffd97a66'); g.addColorStop(1, '#ffd97a00'); c.fillStyle = g; circ(c, 258, 318, 64, g); }
  // Open book
  poly(c, [[296, 356], [326, 346], [326, 330], [296, 340]], '#fdf6e3');
  poly(c, [[356, 356], [326, 346], [326, 330], [356, 340]], '#f3e5c8');
  for (let i = 0; i < 3; i++) {
    line(c, 302, 344 - i * 0 + i * 4, 320, 338 + i * 4, '#b8a888', 2);
    line(c, 332, 338 + i * 4, 350, 344 + i * 4, '#b8a888', 2);
  }
  // Teapot and cup (difference: the cup is gone in the twin)
  ell(c, 196, 344, 20, 15, '#38618c');
  poly(c, [[178, 340], [162, 330], [176, 350]], '#38618c');
  c.beginPath(); c.arc(214, 342, 10, -1.2, 1.2); c.strokeStyle = '#38618c'; c.lineWidth = 5; c.stroke();
  circ(c, 196, 328, 5, '#2b4c6d');
  if (!d) {
    rr(c, 222, 342, 24, 15, 4); c.fillStyle = '#e56b8c'; c.fill();
    c.beginPath(); c.arc(248, 349, 6, -1.2, 1.2); c.strokeStyle = '#e56b8c'; c.lineWidth = 4; c.stroke();
    ell(c, 234, 360, 17, 4, '#fdf6e3');
  }
  // Stack of books by the table
  const stack = [['#a8402f', 0], ['#2e6f73', -16], ['#e0a458', -31]];
  for (const [col, dy] of stack) { rr(c, 404, 388 + dy, 58, 15, 3); c.fillStyle = col; c.fill(); c.fillStyle = '#fdf6e3'; c.fillRect(410, 392 + dy, 46, 3); }
  // Cat on the rug (difference: ginger in one, grey in the twin)
  cat(c, 150, 452, 1.05, d ? '#8d99ae' : '#e08a3c', d ? '#6b7686' : '#c06f2a');
  // Hanging bulbs
  for (const hx of [150, 300, 452]) {
    line(c, hx, 0, hx, 26, '#5b4632', 3);
    circ(c, hx, 34, 9, '#ffd97a');
    circ(c, hx, 34, 15, '#ffd97a33');
  }
  // Sign (difference: OPEN becomes CLOSED)
  rr(c, 438, 386, 96, 34, 6); c.fillStyle = '#26303a'; c.fill();
  text(c, d ? 'CLOSED' : 'OPEN', 486, 404, 19, d ? '#e56b8c' : '#8fe3b0', 800, 'center', 'Verdana, sans-serif');
}

// ------------------------------------------------------------------ harbor
function harbor(c, v) {
  const d = v === 1;
  c.fillStyle = grad(c, 0, 0, 0, 300, [[0, '#8ec9e8'], [0.7, '#cfe9f5'], [1, '#fdeecb']]);
  c.fillRect(0, 0, W, 300);
  // Sun (difference: a cloud covers half of it in the twin)
  circ(c, 92, 78, 40, '#ffd166');
  circ(c, 92, 78, 52, '#ffd16633');
  function cloud(x, y, s) {
    ell(c, x, y, 44 * s, 20 * s, '#ffffff');
    ell(c, x - 30 * s, y + 6 * s, 30 * s, 15 * s, '#ffffff');
    ell(c, x + 32 * s, y + 6 * s, 32 * s, 16 * s, '#f4f9fc');
  }
  cloud(240, 66, 1);
  cloud(452, 52, 0.8);
  if (d) cloud(112, 84, 0.95);
  // Gulls (difference: one gull fewer in the twin)
  bird(c, 330, 96, 1.1, '#33566e');
  bird(c, 386, 70, 0.85, '#33566e');
  if (!d) bird(c, 196, 128, 0.95, '#33566e');
  bird(c, 500, 118, 0.8, '#33566e');
  // Distant hills
  poly(c, [[0, 300], [0, 252], [90, 218], [190, 254], [280, 300]], '#7fae8e');
  poly(c, [[330, 300], [430, 232], [560, 262], [560, 300]], '#6b9c7d');
  // Sea
  c.fillStyle = grad(c, 0, 296, 0, H, [[0, '#3d8fb5'], [1, '#1f5f83']]);
  c.fillRect(0, 296, W, H - 296);
  const rw = rng(31);
  for (let i = 0; i < 46; i++) {
    const wx = rw() * W;
    const wy = 308 + rw() * 150;
    const wl = 16 + rw() * 30;
    c.beginPath();
    c.arc(wx, wy, wl / 2, Math.PI * 1.08, Math.PI * 1.55);
    c.strokeStyle = '#ffffff55';
    c.lineWidth = 2.4;
    c.stroke();
  }
  // Lighthouse on its rock (difference: the middle stripe changes colour)
  poly(c, [[452, 330], [486, 292], [528, 292], [548, 330]], '#5d6b76');
  poly(c, [[478, 296], [486, 168], [514, 168], [522, 296]], '#fdf6e3');
  poly(c, [[483, 248], [485, 216], [515, 216], [517, 248]], '#d64541');
  poly(c, [[487, 196], [488, 172], [512, 172], [513, 196]], d ? '#38618c' : '#d64541');
  rr(c, 494, 258, 13, 20, 6); c.fillStyle = '#26303a'; c.fill();
  c.fillStyle = '#26303a'; c.fillRect(482, 150, 36, 20);
  rr(c, 490, 153, 20, 14, 3); c.fillStyle = '#ffd97a'; c.fill();
  poly(c, [[478, 150], [500, 128], [522, 150]], '#d64541');
  // Sailboat (difference: sail colour)
  function boat(x, y, s, sail, flag) {
    line(c, x, y - 96 * s, x, y, '#5b4632', 4 * s);
    poly(c, [[x + 4 * s, y - 92 * s], [x + 4 * s, y - 8 * s], [x + 52 * s, y - 8 * s]], sail);
    poly(c, [[x - 4 * s, y - 80 * s], [x - 4 * s, y - 8 * s], [x - 38 * s, y - 8 * s]], '#fdf6e3');
    if (flag) poly(c, [[x, y - 96 * s], [x + 26 * s, y - 89 * s], [x, y - 82 * s]], flag);
    poly(c, [[x - 52 * s, y], [x + 58 * s, y], [x + 40 * s, y + 22 * s], [x - 34 * s, y + 22 * s]], '#8a4b2f');
    c.fillStyle = '#a8402f'; c.fillRect(x - 52 * s, y, 110 * s, 7 * s);
    ell(c, x, y + 30 * s, 52 * s, 6 * s, '#ffffff33');
  }
  boat(150, 356, 1.05, d ? '#7d5ba6' : '#e56b8c', '#ffd166');
  boat(356, 330, 0.72, '#fdf6e3', d ? null : '#2e6f73'); // difference: flag missing
  // Fishing boat with cabin (difference: cabin window lit or dark)
  poly(c, [[238, 442], [368, 442], [344, 474], [262, 474]], '#2e6f73');
  c.fillStyle = '#fdf6e3'; c.fillRect(282, 402, 52, 42);
  rr(c, 292, 412, 16, 16, 3); c.fillStyle = d ? '#33424f' : '#ffd97a'; c.fill();
  rr(c, 314, 412, 14, 16, 3); c.fillStyle = '#9fd4e8'; c.fill();
  line(c, 262, 442, 262, 386, '#5b4632', 5);
  line(c, 262, 390, 330, 404, '#5b4632', 3);
  circ(c, 262, 382, 6, '#ffd97a');
  for (let i = 0; i < 4; i++) circ(c, 262 + i * 26, 456, 6, '#fdf6e3');
  // Buoy (difference: colour)
  poly(c, [[452, 448], [470, 410], [488, 448]], d ? '#2e9e6b' : '#e4572e');
  c.fillStyle = '#fdf6e3'; c.fillRect(461, 428, 18, 8);
  ell(c, 470, 452, 26, 6, '#ffffff44');
  // Dock in the foreground with crates and a cat
  c.fillStyle = '#8a6238';
  c.fillRect(0, 478, 250, 14);
  for (let x = 8; x < 250; x += 42) c.fillRect(x, 478, 10, 42);
  for (let x = 0; x < 250; x += 36) line(c, x, 478, x, 492, '#6d4a2f', 3);
  // Crates (difference: apples on top in one picture)
  rr(c, 30, 438, 46, 42, 3); c.fillStyle = '#b07d4f'; c.fill();
  line(c, 30, 438, 76, 480, '#8a6238', 4); line(c, 76, 438, 30, 480, '#8a6238', 4);
  rr(c, 82, 452, 40, 30, 3); c.fillStyle = '#c08c58'; c.fill();
  line(c, 82, 452, 122, 482, '#8a6238', 4);
  if (!d) for (const ax of [40, 54, 67]) { circ(c, ax, 434, 8, '#d64541'); line(c, ax, 427, ax + 3, 420, '#4e7d4a', 2.5); }
  // Barrels and rope
  rr(c, 150, 440, 34, 42, 8); c.fillStyle = '#7d5433'; c.fill();
  line(c, 150, 452, 184, 452, '#5b4632', 4); line(c, 150, 468, 184, 468, '#5b4632', 4);
  c.beginPath(); c.arc(212, 466, 15, 0, Math.PI * 2); c.strokeStyle = '#d9b483'; c.lineWidth = 6; c.stroke();
  c.beginPath(); c.arc(212, 466, 7, 0, Math.PI * 2); c.stroke();
  cat(c, 116, 430, 0.72, '#3c4653', '#26303a');
}

// ------------------------------------------------------------- night market
function market(c, v) {
  const d = v === 1;
  c.fillStyle = grad(c, 0, 0, 0, H, [[0, '#1d2440'], [0.62, '#3a3560'], [1, '#57406b']]);
  c.fillRect(0, 0, W, H);
  const r = rng(53);
  for (let i = 0; i < 70; i++) circ(c, r() * W, r() * 210, 1.5, '#ffffffbb');
  if (!d) star(c, 486, 58, 11, '#ffd166'); // difference: bright star missing
  circ(c, 74, 66, 30, '#f6e7bd');
  if (!d) circ(c, 62, 58, 26, '#232a4a'); // difference: crescent becomes full moon
  // Rooftops silhouette
  poly(c, [[0, 210], [0, 150], [70, 118], [140, 150], [210, 122], [300, 156], [380, 124], [470, 152], [560, 128], [560, 210]], '#252b4d');
  const rw2 = rng(61);
  for (let i = 0; i < 22; i++) { c.fillStyle = rw2() > 0.4 ? '#ffd97a' : '#3a4370'; c.fillRect(14 + rw2() * 530, 150 + rw2() * 48, 9, 12); }
  // Street
  c.fillStyle = '#4a3a5e';
  c.fillRect(0, 430, W, H - 430);
  for (let x = 0; x < W; x += 70) ell(c, x + 34, 478, 30, 9, '#5d4a74');
  ell(c, 280, 452, 240, 26, '#ffd97a14');

  function stall(x, awningA, awningB, sign, signCol) {
    c.fillStyle = '#6d4a2f';
    c.fillRect(x, 300, 150, 132);
    c.fillStyle = '#54382a';
    c.fillRect(x + 8, 316, 134, 74);
    // goods: jars and bowls
    const cols = ['#e56b8c', '#ffd166', '#7d9b76', '#e0a458', '#9fd4e8'];
    for (let i = 0; i < 5; i++) {
      rr(c, x + 16 + i * 26, 344, 19, 30, 5); c.fillStyle = cols[i]; c.fill();
      c.fillStyle = '#fdf6e3'; c.fillRect(x + 16 + i * 26, 344, 19, 7);
    }
    c.fillStyle = '#8a6238';
    c.fillRect(x - 6, 392, 162, 14);
    // awning with scalloped edge
    for (let i = 0; i < 6; i++) {
      c.fillStyle = i % 2 ? awningA : awningB;
      poly(c, [[x - 12 + i * 29, 300], [x + 4 + i * 29, 258], [x + 33 + i * 29, 258], [x + 17 + i * 29, 300]], c.fillStyle);
      circ(c, x + 2 + i * 29, 302, 14, i % 2 ? awningA : awningB);
    }
    rr(c, x + 38, 222, 74, 34, 7); c.fillStyle = '#26303a'; c.fill();
    c.strokeStyle = signCol; c.lineWidth = 2.5; c.stroke();
    text(c, sign, x + 75, 240, 20, signCol, 800, 'center', 'Verdana, sans-serif');
  }
  stall(26, '#d64541', '#fdf6e3', 'NOODLES', '#ffd166');
  stall(384, '#2e6f73', '#fdf6e3', d ? 'TEA' : 'CAKES', '#8fe3b0'); // difference: sign word

  // Centre cart with steamer baskets (difference: steam curls)
  c.fillStyle = '#7d5433';
  c.fillRect(216, 356, 128, 62);
  circ(c, 240, 432, 17, '#26303a'); circ(c, 240, 432, 7, '#8d99ae');
  circ(c, 322, 432, 17, '#26303a'); circ(c, 322, 432, 7, '#8d99ae');
  for (let i = 0; i < 3; i++) {
    ell(c, 252, 348 - i * 17, 34, 11, '#d9b483');
    ell(c, 252, 343 - i * 17, 34, 10, '#e8c9a0');
  }
  ell(c, 252, 296, 30, 9, '#c8a06e');
  if (!d) {
    for (const sx of [236, 252, 268]) {
      c.beginPath();
      c.moveTo(sx, 284);
      c.bezierCurveTo(sx - 9, 266, sx + 9, 254, sx, 236);
      c.strokeStyle = '#ffffffaa';
      c.lineWidth = 4;
      c.lineCap = 'round';
      c.stroke();
    }
  }
  // Bowls stack (difference: one bowl fewer)
  const bowls = d ? 3 : 4;
  for (let i = 0; i < bowls; i++) {
    c.beginPath();
    c.arc(318, 350 - i * 13, 19, 0.15 * Math.PI, 0.85 * Math.PI);
    c.fillStyle = i % 2 ? '#38618c' : '#e56b8c';
    c.fill();
  }
  // Umbrella over the cart (difference: colour)
  poly(c, [[196, 268], [280, 196], [364, 268], [322, 252], [280, 268], [238, 252]], d ? '#7d5ba6' : '#e4572e');
  line(c, 280, 196, 280, 356, '#5b4632', 5);
  circ(c, 280, 192, 6, '#ffd166');

  // Lantern strings (difference: one lantern changes colour)
  function lanternString(y0, sag, seed, recolorAt) {
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      pts.push([t * W, y0 + Math.sin(t * Math.PI) * sag]);
    }
    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (const p of pts) c.lineTo(p[0], p[1]);
    c.strokeStyle = '#141a30';
    c.lineWidth = 2.5;
    c.stroke();
    const cols = ['#e4572e', '#ffd166', '#e56b8c', '#7d9b76', '#9fd4e8'];
    for (let i = 0; i < 9; i++) {
      const t = (i + 0.5) / 9;
      const x = t * W;
      const y = y0 + Math.sin(t * Math.PI) * sag;
      let col = cols[(i + seed) % cols.length];
      if (recolorAt === i) col = d ? '#38618c' : '#e4572e';
      line(c, x, y, x, y + 10, '#141a30', 2);
      ell(c, x, y + 24, 13, 15, col);
      ell(c, x, y + 24, 19, 20, col + '2e');
      line(c, x - 8, y + 14, x - 8, y + 34, '#00000022', 2);
      line(c, x + 8, y + 14, x + 8, y + 34, '#00000022', 2);
      line(c, x, y + 39, x, y + 48, '#ffd166', 2.5);
    }
  }
  lanternString(96, 34, 0, 6);
  lanternString(150, 26, 2, -1);

  // People: a couple of shoppers and a child with a balloon (difference: balloon gone)
  function person(x, y, s, coat, hat) {
    circ(c, x, y - 52 * s, 13 * s, '#f2c49b');
    if (hat) { ell(c, x, y - 60 * s, 18 * s, 6 * s, hat); rr(c, x - 11 * s, y - 76 * s, 22 * s, 15 * s, 5 * s); c.fillStyle = hat; c.fill(); }
    poly(c, [[x - 16 * s, y], [x - 11 * s, y - 40 * s], [x + 11 * s, y - 40 * s], [x + 16 * s, y]], coat);
    line(c, x - 12 * s, y - 34 * s, x - 22 * s, y - 12 * s, coat, 8 * s);
    line(c, x + 12 * s, y - 34 * s, x + 22 * s, y - 14 * s, coat, 8 * s);
  }
  person(150, 486, 1.05, '#38618c', '#ffd166');
  person(196, 490, 0.95, '#a8402f', null);
  person(430, 488, 1.0, '#2e6f73', '#e56b8c');
  person(478, 492, 0.68, '#e0a458', null);
  if (!d) {
    line(c, 492, 452, 512, 404, '#fdf6e3', 1.8);
    ell(c, 514, 382, 19, 24, '#e56b8c');
    poly(c, [[510, 404], [518, 404], [514, 412]], '#c94f78');
    ell(c, 507, 372, 6, 9, '#ffffff66', -0.4);
  }
  cat(c, 330, 486, 0.66, '#e8e3d8', '#b8b0a0');
}

// ------------------------------------------------------------ cabin garden
function cabin(c, v) {
  const d = v === 1;
  c.fillStyle = grad(c, 0, 0, 0, 320, [[0, '#a8d8f0'], [1, '#eaf6fd']]);
  c.fillRect(0, 0, W, 330);
  circ(c, 492, 66, 34, '#ffd166');
  circ(c, 492, 66, 46, '#ffd16630');
  function cloud(x, y, s) {
    ell(c, x, y, 42 * s, 18 * s, '#ffffff');
    ell(c, x - 28 * s, y + 6 * s, 28 * s, 14 * s, '#ffffff');
    ell(c, x + 30 * s, y + 6 * s, 30 * s, 15 * s, '#f4f9fc');
  }
  cloud(120, 62, 1);
  cloud(330, 44, 0.75);
  bird(c, 220, 96, 0.9, '#33566e');
  bird(c, 268, 76, 0.7, '#33566e');
  // Mountains (difference: snow cap on the middle peak)
  poly(c, [[-20, 320], [110, 150], [240, 320]], '#7d9bbd');
  poly(c, [[150, 320], [300, 118], [450, 320]], '#6889ad');
  poly(c, [[380, 320], [490, 176], [580, 320]], '#7d9bbd');
  poly(c, [[82, 190], [110, 150], [138, 190], [122, 178], [110, 192], [96, 178]], '#ffffff');
  if (!d) poly(c, [[262, 168], [300, 118], [338, 168], [318, 152], [300, 170], [282, 152]], '#ffffff');
  poly(c, [[464, 210], [490, 176], [516, 210], [502, 198], [490, 212], [476, 198]], '#ffffff');
  // Meadow
  c.fillStyle = grad(c, 0, 316, 0, H, [[0, '#8fce7a'], [1, '#5da653']]);
  c.fillRect(0, 316, W, H - 316);
  const rg = rng(71);
  for (let i = 0; i < 90; i++) { const gx = rg() * W; const gy = 334 + rg() * 178; line(c, gx, gy, gx + 3, gy - 9, '#4e9448', 2); line(c, gx + 5, gy, gx + 8, gy - 7, '#57a34f', 2); }

  // Pines
  function pine(x, y, s, apples) {
    c.fillStyle = '#6d4a2f';
    c.fillRect(x - 5 * s, y - 26 * s, 10 * s, 28 * s);
    for (let i = 0; i < 3; i++) {
      const wdt = (58 - i * 14) * s;
      const ty = y - 22 * s - i * 34 * s;
      poly(c, [[x - wdt / 2, ty], [x, ty - 52 * s], [x + wdt / 2, ty]], i % 2 ? '#3e7d4e' : '#35704a');
    }
    if (apples) for (const [ax, ay] of [[-16, -52], [12, -66], [-6, -88], [18, -40]]) circ(c, x + ax * s, y + ay * s, 5.5 * s, '#d64541');
  }
  pine(52, 392, 1.15, false);
  pine(516, 398, 1.25, false);
  pine(462, 372, 0.85, !d); // difference: apples on this pine

  // Cabin
  c.fillStyle = '#a8763e';
  c.fillRect(150, 300, 220, 128);
  for (let y = 316; y < 428; y += 18) line(c, 150, y, 370, y, '#8a6238', 3);
  poly(c, [[132, 304], [260, 216], [388, 304]], '#8a4b2f');
  poly(c, [[132, 304], [260, 216], [388, 304], [368, 304], [260, 232], [152, 304]], '#a85a38');
  // Chimney and smoke (difference: smoke puffs missing)
  c.fillStyle = '#8d6e63';
  c.fillRect(318, 222, 30, 52);
  c.fillStyle = '#6d554b';
  c.fillRect(313, 216, 40, 10);
  if (!d) {
    ell(c, 336, 198, 15, 12, '#ffffffcc');
    ell(c, 352, 176, 20, 15, '#ffffffaa');
    ell(c, 374, 150, 26, 18, '#ffffff80');
  }
  // Door and windows (difference: curtain colour)
  rr(c, 238, 348, 46, 80, 8); c.fillStyle = '#5b4632'; c.fill();
  circ(c, 274, 390, 4, '#ffd166');
  rr(c, 248, 358, 26, 26, 4); c.fillStyle = '#ffd97a'; c.fill();
  function window_(x, curtain) {
    rr(c, x, 330, 52, 52, 5); c.fillStyle = '#5b4632'; c.fill();
    rr(c, x + 5, 335, 42, 42, 3); c.fillStyle = '#bfe3f2'; c.fill();
    poly(c, [[x + 5, 335], [x + 22, 335], [x + 16, 377], [x + 5, 377]], curtain);
    poly(c, [[x + 47, 335], [x + 30, 335], [x + 36, 377], [x + 47, 377]], curtain);
    line(c, x + 26, 335, x + 26, 377, '#5b4632', 4);
    c.fillStyle = '#7d5433'; c.fillRect(x - 3, 382, 58, 8);
    for (let i = 0; i < 4; i++) { circ(c, x + 8 + i * 13, 378, 6, ['#e56b8c', '#ffd166', '#e4572e', '#e56b8c'][i]); }
  }
  window_(168, d ? '#7d5ba6' : '#e56b8c');
  window_(302, '#e56b8c');
  // Path of stepping stones (difference: one stone missing)
  const stones = [[262, 444], [252, 468], [266, 492], [250, 514]];
  stones.forEach(([sx, sy], i) => {
    if (d && i === 1) return;
    ell(c, sx, sy, 26 - i * -2, 10, '#cfc8ba');
    ell(c, sx, sy - 2, 20, 7, '#e3ddd0');
  });
  // Fence
  for (let x = 8; x < 140; x += 26) { c.fillStyle = '#e8e3d8'; c.fillRect(x, 408, 9, 44); poly(c, [[x, 408], [x + 4.5, 398], [x + 9, 408]], '#e8e3d8'); }
  line(c, 4, 420, 140, 420, '#d8d2c4', 6);
  line(c, 4, 440, 140, 440, '#d8d2c4', 6);
  for (let x = 392; x < 552; x += 26) { c.fillStyle = '#e8e3d8'; c.fillRect(x, 408, 9, 44); poly(c, [[x, 408], [x + 4.5, 398], [x + 9, 408]], '#e8e3d8'); }
  line(c, 388, 420, 556, 420, '#d8d2c4', 6);
  line(c, 388, 440, 556, 440, '#d8d2c4', 6);
  // Laundry line (difference: the shirt changes colour)
  line(c, 388, 330, 516, 318, '#5b4632', 2.5);
  poly(c, [[404, 328], [404, 362], [430, 362], [430, 328], [424, 322], [410, 322]], d ? '#38618c' : '#fdf6e3');
  poly(c, [[442, 326], [442, 356], [466, 356], [466, 326]], '#e56b8c');
  poly(c, [[476, 324], [476, 350], [496, 350], [496, 324]], '#ffd166');
  // Pond with ducks (difference: one duckling fewer)
  ell(c, 108, 486, 88, 30, '#7cc4e8');
  ell(c, 108, 482, 76, 24, '#9fd4f2');
  function duck(x, y, s) {
    ell(c, x, y, 17 * s, 11 * s, '#fdf6e3');
    circ(c, x + 13 * s, y - 9 * s, 8 * s, '#fdf6e3');
    poly(c, [[x + 19 * s, y - 10 * s], [x + 28 * s, y - 7 * s], [x + 19 * s, y - 5 * s]], '#e0a458');
    circ(c, x + 15 * s, y - 11 * s, 1.8 * s, '#26303a');
    poly(c, [[x - 16 * s, y - 2 * s], [x - 24 * s, y - 10 * s], [x - 10 * s, y + 4 * s]], '#f3e5c8');
  }
  duck(84, 484, 1);
  duck(126, 494, 0.62);
  if (!d) duck(152, 484, 0.55);
  // Flower beds (difference: tulip colour in the right bed)
  const rf = rng(83);
  for (let i = 0; i < 26; i++) {
    const fx = 16 + rf() * 150;
    const fy = 452 + rf() * 56;
    line(c, fx, fy + 10, fx, fy, '#3e7d4e', 2.5);
    circ(c, fx, fy - 3, 5.5, ['#e56b8c', '#ffd166', '#ffffff'][i % 3]);
  }
  for (let i = 0; i < 22; i++) {
    const fx = 396 + rf() * 148;
    const fy = 456 + rf() * 52;
    line(c, fx, fy + 10, fx, fy, '#3e7d4e', 2.5);
    circ(c, fx, fy - 3, 5.5, d ? '#7d5ba6' : '#e4572e');
  }
  // Cat asleep by the door
  cat(c, 330, 442, 0.8, '#e08a3c', '#c06f2a');
  // Butterflies
  for (const [bx, by, col] of [[120, 300, '#e56b8c'], [430, 272, '#7d5ba6']]) {
    ell(c, bx - 8, by, 9, 6, col, -0.5);
    ell(c, bx + 8, by, 9, 6, col, 0.5);
    line(c, bx, by - 6, bx, by + 7, '#26303a', 3);
  }
}

export const LEVELS = [
  {
    id: 'bookshop',
    name: 'The Corner Bookshop',
    blurb: 'Story night is coming. The twin shop has quietly rearranged itself.',
    draw: bookshop,
    diffs: [
      { x: 138, y: 96, r: 34, label: 'A bird crosses the moon' },
      { x: 88, y: 184, r: 30, label: 'A flower vanished from the sill' },
      { x: 285, y: 132, r: 34, label: 'One book spine turned yellow' },
      { x: 482, y: 330, r: 40, label: 'The clock tells another time' },
      { x: 104, y: 317, r: 38, label: 'The poster star became a moon' },
      { x: 258, y: 292, r: 38, label: 'The lamp shade changed colour' },
      { x: 234, y: 350, r: 30, label: 'The teacup is gone' },
      { x: 150, y: 448, r: 44, label: 'The cat changed its coat' },
      { x: 486, y: 404, r: 46, label: 'The sign flipped to CLOSED' },
    ],
  },
  {
    id: 'harbor',
    name: 'Harbour Morning',
    blurb: 'Salt air, gulls, and one boat that is not quite itself.',
    draw: harbor,
    diffs: [
      { x: 106, y: 82, r: 46, label: 'A cloud drifted over the sun' },
      { x: 196, y: 126, r: 32, label: 'A gull flew away' },
      { x: 500, y: 184, r: 34, label: 'A lighthouse stripe changed' },
      { x: 176, y: 312, r: 48, label: 'The big sail changed colour' },
      { x: 366, y: 262, r: 34, label: 'The little flag is missing' },
      { x: 300, y: 420, r: 30, label: 'The cabin window went dark' },
      { x: 470, y: 428, r: 36, label: 'The buoy changed colour' },
      { x: 54, y: 432, r: 36, label: 'The apples are gone' },
    ],
  },
  {
    id: 'market',
    name: 'Night Market',
    blurb: 'Lanterns, noodles, and a crowd that keeps shifting.',
    draw: market,
    diffs: [
      { x: 486, y: 58, r: 32, label: 'The bright star went out' },
      { x: 459, y: 240, r: 46, label: 'The stall sign changed its word' },
      { x: 252, y: 262, r: 40, label: 'The steam stopped curling' },
      { x: 318, y: 322, r: 34, label: 'One bowl is missing' },
      { x: 280, y: 232, r: 52, label: 'The umbrella changed colour' },
      { x: 404, y: 148, r: 36, label: 'A lantern changed colour' },
      { x: 514, y: 382, r: 40, label: 'The balloon floated away' },
      { x: 70, y: 62, r: 40, label: 'The moon changed its phase' },
    ],
  },
  {
    id: 'cabin',
    name: 'Cabin in the Pines',
    blurb: 'A quiet garden, ducks on the pond, washing on the line.',
    draw: cabin,
    diffs: [
      { x: 300, y: 146, r: 44, label: 'The snow cap melted' },
      { x: 462, y: 308, r: 44, label: 'The apples left the pine' },
      { x: 352, y: 176, r: 48, label: 'The chimney smoke is gone' },
      { x: 194, y: 356, r: 40, label: 'The curtains changed colour' },
      { x: 252, y: 468, r: 36, label: 'A stepping stone is missing' },
      { x: 417, y: 342, r: 36, label: 'The shirt changed colour' },
      { x: 152, y: 484, r: 34, label: 'A duckling paddled off' },
      { x: 470, y: 482, r: 52, label: 'The tulips changed colour' },
    ],
  },
];


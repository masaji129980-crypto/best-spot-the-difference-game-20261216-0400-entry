// The three pictures of Twin Frames, each drawn in code on a 560 by 420 canvas.
// draw(ctx, changed) paints the scene; `changed` is the set of difference ids that are
// switched on, so the right-hand panel (all of them on) differs from the left (none on).
// Every difference is one small, fair change: a colour, a missing object, a moved part.
import { PIC_WIDTH, PIC_HEIGHT } from './config.js';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function circle(ctx, x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
}

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
}

function line(ctx, x1, y1, x2, y2) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

// ---------------------------------------------------------------------------
// Level 1 — Café Corner (easy): a morning café terrace under a striped awning.
// ---------------------------------------------------------------------------
function drawCafe(ctx, changed) {
  // Sky and building wall.
  ctx.fillStyle = '#ffe9b8';
  ctx.fillRect(0, 0, PIC_WIDTH, 150);
  ctx.fillStyle = '#f7d9a0';
  ctx.fillRect(0, 150, PIC_WIDTH, 150);
  ctx.fillStyle = '#e8c98f';
  ctx.fillRect(0, 296, PIC_WIDTH, 4);
  // Pavement.
  ctx.fillStyle = '#d9c1a3';
  ctx.fillRect(0, 300, PIC_WIDTH, 120);
  ctx.fillStyle = '#cbb28c';
  for (let x = 0; x < PIC_WIDTH; x += 70) ctx.fillRect(x, 300, 2, 120);

  // Birds in the sky (one fewer when changed).
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  const birds = changed.has('birds') ? [[430, 34], [478, 22]] : [[430, 34], [478, 22], [505, 44]];
  for (const [bx, by] of birds) {
    ctx.beginPath();
    ctx.moveTo(bx - 9, by);
    ctx.quadraticCurveTo(bx - 3, by - 7, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 7, bx + 9, by);
    ctx.stroke();
  }

  // Striped awning with a scalloped edge (one stripe changes colour).
  const stripeColors = ['#e8543f', '#fff3d6'];
  for (let i = 0; i < 8; i += 1) {
    let color = stripeColors[i % 2];
    if (i === 3 && changed.has('awning-stripe')) color = '#2f8f7a';
    ctx.fillStyle = color;
    ctx.fillRect(i * 70, 55, 70, 55);
  }
  ctx.fillStyle = '#b23a2a';
  ctx.fillRect(0, 55, PIC_WIDTH, 6);
  for (let i = 0; i < 8; i += 1) {
    ctx.fillStyle = stripeColors[i % 2] === '#e8543f' ? '#e8543f' : '#fff3d6';
    if (i === 3 && changed.has('awning-stripe')) ctx.fillStyle = '#2f8f7a';
    circle(ctx, i * 70 + 35, 112, 12);
    ctx.fill();
  }

  // Shop window with a flower pot on its sill (the pot vanishes when changed).
  ctx.fillStyle = '#7a4a2b';
  ctx.fillRect(56, 146, 152, 138);
  ctx.fillStyle = '#bfe3ee';
  ctx.fillRect(66, 156, 132, 118);
  ctx.fillStyle = '#8fd0e8';
  ctx.fillRect(66, 156, 132, 40);
  ctx.strokeStyle = '#7a4a2b';
  ctx.lineWidth = 6;
  line(ctx, 132, 156, 132, 274);
  line(ctx, 66, 215, 198, 215);
  ctx.fillStyle = '#a86a3f';
  ctx.fillRect(56, 284, 152, 10);
  if (!changed.has('window-flower')) {
    ctx.fillStyle = '#c96f3f';
    ctx.beginPath();
    ctx.moveTo(112, 262);
    ctx.lineTo(152, 262);
    ctx.lineTo(146, 284);
    ctx.lineTo(118, 284);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e8543f';
    circle(ctx, 124, 252, 8); ctx.fill();
    circle(ctx, 140, 248, 8); ctx.fill();
    circle(ctx, 132, 240, 8); ctx.fill();
    ctx.fillStyle = '#3f8f4f';
    ellipse(ctx, 118, 258, 8, 4); ctx.fill();
    ellipse(ctx, 146, 258, 8, 4); ctx.fill();
  }

  // Menu board on the wall: OPEN becomes SHUT.
  ctx.fillStyle = '#3d2b1f';
  rr(ctx, 428, 160, 96, 110, 8);
  ctx.fill();
  ctx.fillStyle = '#fff3d6';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(changed.has('menu-word') ? 'SHUT' : 'OPEN', 476, 200);
  ctx.font = '15px Georgia, serif';
  ctx.fillText('coffee · cake', 476, 232);
  ctx.fillText('7 — 6 daily', 476, 254);

  // Round café table with two cups (steam rises from one cup only when unchanged).
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(272, 330, 10, 70);
  ctx.fillStyle = '#8a5a35';
  ellipse(ctx, 277, 400, 42, 8); ctx.fill();
  ctx.fillStyle = '#fff3d6';
  ellipse(ctx, 277, 330, 92, 16); ctx.fill();
  ctx.strokeStyle = '#d9c1a3';
  ctx.lineWidth = 2;
  ellipse(ctx, 277, 330, 92, 16); ctx.stroke();
  // Left cup (blue) and right cup (red).
  ctx.fillStyle = '#3f7fb8';
  rr(ctx, 228, 296, 34, 28, 5); ctx.fill();
  ctx.fillStyle = '#2f5f8a';
  ellipse(ctx, 245, 296, 17, 5); ctx.fill();
  ctx.fillStyle = '#e8543f';
  rr(ctx, 292, 296, 34, 28, 5); ctx.fill();
  ctx.fillStyle = '#b23a2a';
  ellipse(ctx, 309, 296, 17, 5); ctx.fill();
  if (!changed.has('cup-steam')) {
    ctx.strokeStyle = 'rgba(120, 110, 100, 0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(240, 288);
    ctx.quadraticCurveTo(234, 276, 242, 266);
    ctx.quadraticCurveTo(248, 258, 242, 250);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(252, 288);
    ctx.quadraticCurveTo(258, 276, 250, 266);
    ctx.stroke();
  }
  // A small plate with a croissant.
  ctx.fillStyle = '#fff3d6';
  ellipse(ctx, 277, 318, 20, 6); ctx.fill();
  ctx.fillStyle = '#d9a05a';
  ellipse(ctx, 277, 314, 13, 6); ctx.fill();

  // Cat sitting on a chair (its tail curls up, or lies flat when changed).
  ctx.fillStyle = '#7a4a2b';
  ctx.fillRect(424, 356, 8, 44);
  ctx.fillRect(500, 356, 8, 44);
  ctx.fillRect(420, 348, 92, 10);
  ctx.fillStyle = '#8a5a35';
  ctx.fillRect(420, 330, 92, 10);
  ctx.fillStyle = '#e8a34c';
  ellipse(ctx, 466, 316, 30, 26); ctx.fill();
  circle(ctx, 466, 282, 18); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(452, 270); ctx.lineTo(456, 252); ctx.lineTo(464, 268); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(470, 268); ctx.lineTo(478, 252); ctx.lineTo(482, 270); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3d2b1f';
  circle(ctx, 460, 280, 2.5); ctx.fill();
  circle(ctx, 472, 280, 2.5); ctx.fill();
  ctx.strokeStyle = '#e8a34c';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (changed.has('cat-tail')) {
    ctx.moveTo(492, 330);
    ctx.lineTo(520, 336);
  } else {
    ctx.moveTo(492, 330);
    ctx.quadraticCurveTo(512, 322, 510, 300);
  }
  ctx.stroke();

  // Bicycle leaning at the left (its bell vanishes when changed).
  ctx.strokeStyle = '#3d2b1f';
  ctx.lineWidth = 4;
  line(ctx, 60, 380, 130, 380);
  ctx.strokeStyle = '#2f5f8a';
  ctx.lineWidth = 5;
  line(ctx, 52, 352, 96, 392);
  line(ctx, 96, 392, 138, 352);
  line(ctx, 96, 392, 96, 352);
  line(ctx, 52, 352, 96, 352);
  line(ctx, 96, 352, 138, 352);
  ctx.fillStyle = '#2f5f8a';
  ctx.fillRect(48, 344, 18, 6);
  ctx.fillRect(132, 344, 18, 6);
  ctx.strokeStyle = '#3d2b1f';
  ctx.lineWidth = 3;
  circle(ctx, 52, 392, 16); ctx.stroke();
  circle(ctx, 138, 392, 16); ctx.stroke();
  if (!changed.has('bike-bell')) {
    ctx.fillStyle = '#e8c33f';
    circle(ctx, 128, 340, 6); ctx.fill();
    ctx.strokeStyle = '#b23a2a';
    ctx.lineWidth = 2;
    circle(ctx, 128, 340, 6); ctx.stroke();
  }
}

// ---------------------------------------------------------------------------
// Level 2 — Orchard Picnic (medium): a picnic under an apple tree, kite above.
// ---------------------------------------------------------------------------
function drawOrchard(ctx, changed) {
  // Sky, sun, hills and grass.
  ctx.fillStyle = '#a8d8f0';
  ctx.fillRect(0, 0, PIC_WIDTH, 260);
  ctx.fillStyle = '#ffd94d';
  circle(ctx, 500, 52, 30); ctx.fill();
  ctx.fillStyle = '#f7b733';
  circle(ctx, 500, 52, 22); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ellipse(ctx, 140, 48, 52, 16); ctx.fill();
  ellipse(ctx, 190, 56, 40, 13); ctx.fill();
  if (!changed.has('cloud')) {
    ellipse(ctx, 348, 44, 30, 10); ctx.fill();
    ellipse(ctx, 372, 50, 22, 8); ctx.fill();
  }
  ctx.fillStyle = '#8fbf6f';
  ellipse(ctx, 120, 300, 260, 70); ctx.fill();
  ctx.fillStyle = '#7fb35f';
  ellipse(ctx, 480, 310, 260, 70); ctx.fill();
  ctx.fillStyle = '#6da34f';
  ctx.fillRect(0, 300, PIC_WIDTH, 120);

  // Kite with a tail (one bow fewer when changed).
  ctx.fillStyle = '#e8543f';
  ctx.beginPath();
  ctx.moveTo(452, 84); ctx.lineTo(492, 108); ctx.lineTo(452, 132); ctx.lineTo(418, 106);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2f8f7a';
  ctx.beginPath();
  ctx.moveTo(452, 132); ctx.lineTo(470, 152); ctx.lineTo(438, 152);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3d2b1f';
  ctx.lineWidth = 2;
  line(ctx, 452, 132, 430, 190);
  const bows = changed.has('kite-bow') ? [[446, 150], [438, 172]] : [[446, 150], [438, 172], [432, 192]];
  ctx.fillStyle = '#e8c33f';
  for (const [bx, by] of bows) {
    ctx.beginPath();
    ctx.moveTo(bx, by - 6); ctx.lineTo(bx + 7, by); ctx.lineTo(bx, by + 6); ctx.lineTo(bx - 7, by);
    ctx.closePath(); ctx.fill();
  }

  // Apple tree on the left.
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(118, 190, 26, 120);
  ctx.fillStyle = '#7a5a3a';
  ctx.fillRect(96, 210, 70, 14);
  ctx.fillStyle = '#4f9e4a';
  circle(ctx, 130, 120, 78); ctx.fill();
  circle(ctx, 70, 160, 52); ctx.fill();
  circle(ctx, 196, 160, 52); ctx.fill();
  ctx.fillStyle = '#3f8f4f';
  circle(ctx, 130, 160, 60); ctx.fill();
  // Apples: one is missing when changed.
  ctx.fillStyle = '#e83f3f';
  const apples = [[96, 108], [150, 88], [178, 132], [118, 150], [88, 168], [168, 176]];
  const shown = changed.has('apple') ? apples.slice(0, 5) : apples;
  for (const [ax, ay] of shown) { circle(ctx, ax, ay, 9); ctx.fill(); }
  ctx.fillStyle = '#7a2a2a';
  for (const [ax, ay] of shown) { ctx.fillRect(ax - 1, ay - 14, 2, 6); }

  // Picnic blanket with a basket, a sandwich and a butterfly.
  ctx.fillStyle = '#e8543f';
  ctx.beginPath();
  ctx.moveTo(210, 330); ctx.lineTo(360, 330); ctx.lineTo(380, 405); ctx.lineTo(190, 405);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fff3d6';
  for (let i = 0; i < 4; i += 1) {
    ctx.fillRect(222 + i * 36, 330, 18, 75);
  }
  ctx.fillStyle = '#e8543f';
  ctx.fillRect(190, 360, 190, 12);
  // Basket (its handle stands up, or folds down when changed).
  ctx.fillStyle = '#a86a3f';
  rr(ctx, 286, 330, 56, 34, 6); ctx.fill();
  ctx.strokeStyle = '#7a4a2b';
  ctx.lineWidth = 3;
  line(ctx, 292, 344, 336, 344);
  line(ctx, 292, 354, 336, 354);
  ctx.strokeStyle = '#6b4a2f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  if (changed.has('basket-handle')) {
    ctx.moveTo(292, 332); ctx.quadraticCurveTo(314, 318, 336, 332);
  } else {
    ctx.moveTo(292, 332); ctx.quadraticCurveTo(314, 300, 336, 332);
  }
  ctx.stroke();
  // Sandwich on the blanket (gone when changed).
  if (!changed.has('sandwich')) {
    ctx.fillStyle = '#f7d9a0';
    ctx.beginPath();
    ctx.moveTo(232, 372); ctx.lineTo(262, 372); ctx.lineTo(247, 392);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#4f9e4a';
    ctx.beginPath();
    ctx.moveTo(236, 374); ctx.lineTo(258, 374); ctx.lineTo(247, 388);
    ctx.closePath(); ctx.fill();
  }
  // Butterfly (orange wings turn purple when changed).
  ctx.fillStyle = changed.has('butterfly') ? '#8a5ad6' : '#f08a1d';
  ellipse(ctx, 128, 246, 12, 8); ctx.fill();
  ellipse(ctx, 150, 246, 12, 8); ctx.fill();
  ellipse(ctx, 128, 260, 9, 6); ctx.fill();
  ellipse(ctx, 150, 260, 9, 6); ctx.fill();
  ctx.fillStyle = '#3d2b1f';
  ctx.fillRect(137, 242, 4, 22);

  // Dog lying on the grass (its collar changes colour).
  ctx.fillStyle = '#c98f5a';
  ellipse(ctx, 448, 356, 52, 24); ctx.fill();
  circle(ctx, 498, 340, 20); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(488, 324); ctx.lineTo(492, 306); ctx.lineTo(500, 322); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(502, 322); ctx.lineTo(510, 306); ctx.lineTo(512, 324); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3d2b1f';
  circle(ctx, 504, 336, 2.5); ctx.fill();
  ellipse(ctx, 404, 360, 22, 10); ctx.fill();
  ctx.strokeStyle = changed.has('dog-collar') ? '#3f7fb8' : '#e83f3f';
  ctx.lineWidth = 6;
  line(ctx, 478, 352, 488, 366);
  ctx.fillStyle = '#e8c33f';
  circle(ctx, 483, 360, 4); ctx.fill();
  // Grass tufts and daisies.
  ctx.strokeStyle = '#4f8f3f';
  ctx.lineWidth = 2;
  for (const [gx, gy] of [[40, 392], [520, 392], [90, 408], [360, 408]]) {
    line(ctx, gx, gy, gx - 4, gy - 10);
    line(ctx, gx + 4, gy, gx + 8, gy - 10);
  }
  ctx.fillStyle = '#ffffff';
  for (const [dx, dy] of [[60, 340], [530, 320], [210, 300]]) {
    circle(ctx, dx, dy, 4); ctx.fill();
  }
  ctx.fillStyle = '#e8c33f';
  for (const [dx, dy] of [[60, 340], [530, 320], [210, 300]]) {
    circle(ctx, dx, dy, 2); ctx.fill();
  }
}

// ---------------------------------------------------------------------------
// Level 3 — Bookshop Nook (hard): a bookshop window at dusk, small details.
// ---------------------------------------------------------------------------
function drawBookshop(ctx, changed) {
  // Dusk wall, floor and window frame.
  ctx.fillStyle = '#2c3a5e';
  ctx.fillRect(0, 0, PIC_WIDTH, 420);
  ctx.fillStyle = '#3a4a72';
  ctx.fillRect(0, 0, PIC_WIDTH, 30);
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(0, 330, PIC_WIDTH, 90);
  ctx.fillStyle = '#5a3a24';
  for (let x = 0; x < PIC_WIDTH; x += 90) ctx.fillRect(x, 330, 3, 90);
  ctx.fillStyle = '#1d2a4a';
  ctx.fillRect(20, 20, 520, 300);

  // Wall clock (hands at 3 o'clock, or at 6 when changed).
  ctx.fillStyle = '#fff3d6';
  circle(ctx, 92, 84, 34); ctx.fill();
  ctx.strokeStyle = '#3d2b1f';
  ctx.lineWidth = 4;
  circle(ctx, 92, 84, 34); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(92, 84); ctx.lineTo(92, 64); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(92, 84);
  if (changed.has('clock-hands')) ctx.lineTo(92, 104); else ctx.lineTo(112, 84);
  ctx.stroke();
  ctx.fillStyle = '#3d2b1f';
  circle(ctx, 92, 84, 3); ctx.fill();

  // Bookshelves with rows of books (one spine changes colour).
  ctx.fillStyle = '#7a4a2b';
  ctx.fillRect(160, 60, 220, 10);
  ctx.fillRect(160, 150, 220, 10);
  ctx.fillRect(160, 240, 220, 10);
  ctx.fillRect(160, 60, 10, 190);
  ctx.fillRect(370, 60, 10, 190);
  const spineColors = ['#e8543f', '#3f7fb8', '#e8c33f', '#2f8f7a', '#8a5ad6', '#f08a1d'];
  for (let row = 0; row < 3; row += 1) {
    const y = 96 + row * 90;
    for (let i = 0; i < 9; i += 1) {
      let color = spineColors[(i + row * 2) % spineColors.length];
      if (row === 1 && i === 4 && changed.has('book-spine')) color = '#e83f3f';
      if (row === 1 && i === 4 && !changed.has('book-spine')) color = '#2f8f4a';
      ctx.fillStyle = color;
      const lean = i === 7 ? -6 : 0;
      ctx.fillRect(176 + i * 21 + lean, y, 16, 52);
    }
  }

  // Hanging lamp (lit with a warm glow, or dark when changed).
  ctx.strokeStyle = '#1d2a4a';
  ctx.lineWidth = 3;
  line(ctx, 470, 20, 470, 66);
  ctx.fillStyle = '#3d2b1f';
  ctx.beginPath();
  ctx.moveTo(446, 96); ctx.lineTo(494, 96); ctx.lineTo(482, 66); ctx.lineTo(458, 66);
  ctx.closePath(); ctx.fill();
  if (!changed.has('lamp-glow')) {
    const glow = ctx.createRadialGradient(470, 110, 6, 470, 110, 90);
    glow.addColorStop(0, 'rgba(255, 220, 120, 0.55)');
    glow.addColorStop(1, 'rgba(255, 220, 120, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(380, 20, 180, 200);
    ctx.fillStyle = '#ffe9a8';
    circle(ctx, 470, 104, 12); ctx.fill();
  } else {
    ctx.fillStyle = '#8a8a7a';
    circle(ctx, 470, 104, 12); ctx.fill();
  }

  // Poster on the right wall: READ becomes REED.
  ctx.fillStyle = '#f7d9a0';
  rr(ctx, 424, 170, 108, 76, 6); ctx.fill();
  ctx.strokeStyle = '#b23a2a';
  ctx.lineWidth = 3;
  ctx.strokeRect(430, 176, 96, 64);
  ctx.fillStyle = '#b23a2a';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(changed.has('poster-word') ? 'REED' : 'READ', 478, 206);
  ctx.font = '13px Georgia, serif';
  ctx.fillText('a book a day', 478, 230);

  // Desk with a globe (tilts the other way when changed), a teapot and a plant.
  ctx.fillStyle = '#8a5a35';
  ctx.fillRect(60, 300, 440, 14);
  ctx.fillRect(76, 314, 12, 40);
  ctx.fillRect(472, 314, 12, 40);
  // Globe.
  ctx.fillStyle = '#3d2b1f';
  ctx.fillRect(196, 296, 8, 8);
  ctx.save();
  ctx.translate(200, 272);
  ctx.rotate(changed.has('globe-tilt') ? 0.35 : -0.35);
  ctx.fillStyle = '#3f7fb8';
  circle(ctx, 0, 0, 26); ctx.fill();
  ctx.fillStyle = '#4f9e4a';
  ctx.beginPath();
  ctx.arc(0, 0, 26, -1.2, 0.4);
  ctx.lineTo(0, 0);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, 26, 1.6, 2.6);
  ctx.lineTo(0, 0);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // Teapot with steam (steam gone when changed).
  ctx.fillStyle = '#2f8f7a';
  ellipse(ctx, 150, 282, 26, 18); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(124, 278); ctx.quadraticCurveTo(104, 272, 108, 258); ctx.lineTo(122, 266);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2f8f7a';
  ctx.fillRect(168, 272, 10, 12);
  ctx.fillStyle = '#267a68';
  ellipse(ctx, 150, 266, 12, 5); ctx.fill();
  if (!changed.has('teapot-steam')) {
    ctx.strokeStyle = 'rgba(230, 230, 230, 0.8)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(146, 258);
    ctx.quadraticCurveTo(140, 246, 148, 236);
    ctx.stroke();
  }
  // Cat asleep on a pile of books (one ear folds when changed).
  ctx.fillStyle = '#e8543f';
  ctx.fillRect(330, 282, 70, 10);
  ctx.fillStyle = '#3f7fb8';
  ctx.fillRect(336, 272, 58, 10);
  ctx.fillStyle = '#e8c33f';
  ctx.fillRect(342, 262, 46, 10);
  ctx.fillStyle = '#5a4632';
  ellipse(ctx, 366, 250, 34, 12); ctx.fill();
  circle(ctx, 392, 240, 12); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(384, 232); ctx.lineTo(386, 220); ctx.lineTo(392, 230); ctx.closePath(); ctx.fill();
  if (changed.has('cat-ear')) {
    ctx.beginPath();
    ctx.moveTo(398, 230); ctx.lineTo(406, 234); ctx.lineTo(398, 238); ctx.closePath(); ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(398, 230); ctx.lineTo(402, 218); ctx.lineTo(406, 230); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#1d2a4a';
  circle(ctx, 396, 240, 1.8); ctx.fill();
  ctx.strokeStyle = '#5a4632';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(336, 252); ctx.quadraticCurveTo(322, 258, 326, 268);
  ctx.stroke();
  // Potted plant on the floor.
  ctx.fillStyle = '#c96f3f';
  ctx.beginPath();
  ctx.moveTo(516, 380); ctx.lineTo(544, 380); ctx.lineTo(540, 410); ctx.lineTo(520, 410);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3f8f4f';
  ctx.lineWidth = 4;
  line(ctx, 530, 380, 530, 352);
  line(ctx, 530, 366, 516, 350);
  line(ctx, 530, 360, 544, 344);
}

// ---------------------------------------------------------------------------
// The level list: name, flavour line, time limit, draw function, differences.
// Each difference: id, picture coordinates, click radius, hint text.
// ---------------------------------------------------------------------------
export const SCENES = [
  {
    id: 'cafe-corner',
    name: 'Café Corner',
    subtitle: 'A quiet morning on the terrace',
    difficulty: 'Easy',
    timeLimit: 150,
    draw: drawCafe,
    diffs: [
      { id: 'awning-stripe', x: 300, y: 85, r: 30, hint: 'Look at the awning stripes' },
      { id: 'window-flower', x: 132, y: 256, r: 30, hint: 'Something is missing from the window' },
      { id: 'cup-steam', x: 245, y: 268, r: 30, hint: 'One cup is no longer steaming' },
      { id: 'cat-tail', x: 500, y: 318, r: 30, hint: 'The cat holds its tail differently' },
      { id: 'bike-bell', x: 128, y: 340, r: 24, hint: 'Check the bicycle handlebars' },
      { id: 'birds', x: 505, y: 44, r: 26, hint: 'Count the birds in the sky' },
      { id: 'menu-word', x: 476, y: 192, r: 30, hint: 'Read the menu board again' },
    ],
  },
  {
    id: 'orchard-picnic',
    name: 'Orchard Picnic',
    subtitle: 'Apples, a kite and a sleepy dog',
    difficulty: 'Medium',
    timeLimit: 120,
    draw: drawOrchard,
    diffs: [
      { id: 'apple', x: 168, y: 176, r: 26, hint: 'Count the apples on the tree' },
      { id: 'kite-bow', x: 432, y: 192, r: 24, hint: 'Follow the kite tail to its end' },
      { id: 'dog-collar', x: 483, y: 360, r: 24, hint: 'The dog wears a different collar' },
      { id: 'basket-handle', x: 314, y: 312, r: 26, hint: 'The picnic basket handle moved' },
      { id: 'butterfly', x: 139, y: 252, r: 26, hint: 'A butterfly changed its wings' },
      { id: 'cloud', x: 360, y: 46, r: 28, hint: 'A small cloud drifted away' },
      { id: 'sandwich', x: 247, y: 380, r: 26, hint: 'Something vanished from the blanket' },
    ],
  },
  {
    id: 'bookshop-nook',
    name: 'Bookshop Nook',
    subtitle: 'Dusk in the old bookshop window',
    difficulty: 'Hard',
    timeLimit: 90,
    draw: drawBookshop,
    diffs: [
      { id: 'clock-hands', x: 100, y: 92, r: 28, hint: 'What time does the clock show?' },
      { id: 'book-spine', x: 268, y: 200, r: 24, hint: 'One book spine changed colour' },
      { id: 'lamp-glow', x: 470, y: 104, r: 28, hint: 'The hanging lamp went dark' },
      { id: 'globe-tilt', x: 200, y: 272, r: 28, hint: 'The globe leans the other way' },
      { id: 'cat-ear', x: 400, y: 226, r: 22, hint: 'The sleeping cat folded an ear' },
      { id: 'poster-word', x: 478, y: 198, r: 28, hint: 'Read the poster one more time' },
      { id: 'teapot-steam', x: 147, y: 246, r: 24, hint: 'The teapot stopped steaming' },
    ],
  },
];

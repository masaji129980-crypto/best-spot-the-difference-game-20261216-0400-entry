// Everything Twin Frames paints: the header, the two picture panels with their
// found-markers and hint ring, the remaining counter, and the title, pause,
// level-clear, time-up and win screens over the game.
import { LEFT_PANEL_X, PANEL_HEIGHT, PANEL_WIDTH, PANEL_Y, RIGHT_PANEL_X, STAGE_HEIGHT, STAGE_WIDTH } from './config.js';
import { SCENES } from './scenes.js';
import { currentScene, remainingCount } from './state.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_CLEAR = 'clear';
export const SCREEN_OVER = 'over';
export const SCREEN_WIN = 'win';

const INK = '#3d2b1f';
const PAPER = '#fff8e7';
const ACCENT = '#e8543f';
const GOLD = '#e8c33f';

function formatTime(seconds) {
  const total = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  let lastFoundKey = '';
  let lastFoundAt = 0;

  function drawHeader(game, best) {
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 0, STAGE_WIDTH, 96);
    ctx.fillStyle = INK;
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('Twin Frames', 40, 44);
    ctx.font = '16px Georgia, serif';
    ctx.fillStyle = '#7a5a3a';
    ctx.fillText('Spot the difference — two pictures, seven changes', 40, 72);
    const scene = currentScene(game);
    ctx.textAlign = 'right';
    ctx.fillStyle = INK;
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillText(`Level ${game.levelIndex + 1} · ${scene.name} · ${scene.difficulty}`, 1240, 36);
    ctx.font = '18px Georgia, serif';
    ctx.fillStyle = game.timeLeft <= 15 && game.timeLeft > 0 ? ACCENT : '#7a5a3a';
    ctx.fillText(`⏱ ${formatTime(game.timeLeft)}    ★ ${game.score}    Best ${best}`, 1240, 68);
    ctx.fillStyle = '#d9c1a3';
    ctx.fillRect(0, 94, STAGE_WIDTH, 2);
  }

  function drawPanelFrame(x, label, found) {
    ctx.fillStyle = '#fff3d6';
    ctx.fillRect(x - 6, PANEL_Y - 6, PANEL_WIDTH + 12, PANEL_HEIGHT + 12);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 3;
    ctx.strokeRect(x - 6, PANEL_Y - 6, PANEL_WIDTH + 12, PANEL_HEIGHT + 12);
    ctx.fillStyle = INK;
    ctx.font = 'bold 20px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(label, x + 2, PANEL_Y - 14);
    if (found) {
      ctx.textAlign = 'right';
      ctx.fillStyle = '#3f8f4f';
      ctx.fillText('✓ found', x + PANEL_WIDTH - 2, PANEL_Y - 14);
    }
  }

  function drawMarker(x, y, pop) {
    const r = 26 + pop * 6;
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#fff3d6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(x, y, r + 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - 8, y);
    ctx.lineTo(x - 2, y + 6);
    ctx.lineTo(x + 9, y - 7);
    ctx.stroke();
  }

  function drawMiss(x, y) {
    ctx.strokeStyle = ACCENT;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x - 12, y - 12);
    ctx.lineTo(x + 12, y + 12);
    ctx.moveTo(x + 12, y - 12);
    ctx.lineTo(x - 12, y + 12);
    ctx.stroke();
  }

  function drawHintRing(diff, pulse) {
    const r = 30 + Math.sin(pulse * 6) * 5;
    ctx.strokeStyle = '#3f7fb8';
    ctx.lineWidth = 4;
    ctx.setLineDash([8, 6]);
    ctx.beginPath();
    ctx.arc(diff.x, diff.y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function drawFooter(game, screen) {
    ctx.fillStyle = PAPER;
    ctx.fillRect(0, 560, STAGE_WIDTH, 240);
    ctx.fillStyle = '#d9c1a3';
    ctx.fillRect(0, 560, STAGE_WIDTH, 2);
    const remaining = remainingCount(game);
    const scene = currentScene(game);
    ctx.textAlign = 'center';
    ctx.fillStyle = remaining === 0 ? '#3f8f4f' : INK;
    ctx.font = 'bold 40px Georgia, serif';
    ctx.fillText(
      remaining === 0 ? 'All 7 differences found!' : `${remaining} difference${remaining === 1 ? '' : 's'} left to find`,
      STAGE_WIDTH / 2,
      622,
    );
    ctx.fillStyle = '#7a5a3a';
    ctx.font = '19px Georgia, serif';
    const dots = scene.diffs.map((diff) => (game.found.has(diff.id) ? '●' : '○')).join('  ');
    ctx.fillText(dots, STAGE_WIDTH / 2, 660);
    ctx.font = '17px Georgia, serif';
    const hintText = game.hint
      ? `Hint: ${game.hint.diff.hint}`
      : screen === SCREEN_PLAY
        ? 'Click a difference on either picture · H hint · P pause · R restart · 1/2/3 change level'
        : 'Click or press Space to start';
    ctx.fillText(hintText, STAGE_WIDTH / 2, 696);
    ctx.fillStyle = INK;
    ctx.font = 'bold 18px Georgia, serif';
    ctx.fillText(
      `Hints left: ${'✦'.repeat(game.hintsLeft)}${'·'.repeat(3 - game.hintsLeft)}      Misses: ${game.misses} (−${3}s each)      ${scene.subtitle}`,
      STAGE_WIDTH / 2,
      734,
    );
  }

  function overlay(title, lines, accent) {
    ctx.fillStyle = 'rgba(30, 20, 12, 0.62)';
    ctx.fillRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
    ctx.fillStyle = PAPER;
    const w = 720;
    const h = 150 + lines.length * 38;
    const x = (STAGE_WIDTH - w) / 2;
    const y = (STAGE_HEIGHT - h) / 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 18);
    ctx.fill();
    ctx.strokeStyle = accent || GOLD;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = INK;
    ctx.font = 'bold 44px Georgia, serif';
    ctx.fillText(title, STAGE_WIDTH / 2, y + 72);
    ctx.font = '21px Georgia, serif';
    ctx.fillStyle = '#5a4632';
    lines.forEach((text, i) => ctx.fillText(text, STAGE_WIDTH / 2, y + 118 + i * 38));
  }

  function draw(game, screen, best, now) {
    ctx.clearRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
    ctx.fillStyle = '#f2e3c6';
    ctx.fillRect(0, 0, STAGE_WIDTH, STAGE_HEIGHT);
    drawHeader(game, best);

    const scene = currentScene(game);
    const changed = new Set(scene.diffs.map((diff) => diff.id));
    // The panel mats go down first: their fill would cover the pictures after.
    drawPanelFrame(LEFT_PANEL_X, 'A · Original', false);
    drawPanelFrame(RIGHT_PANEL_X, 'B · Changed', false);
    // Left picture: the original. Right picture: every difference applied.
    ctx.save();
    ctx.translate(LEFT_PANEL_X, PANEL_Y);
    scene.draw(ctx, new Set());
    ctx.restore();
    ctx.save();
    ctx.translate(RIGHT_PANEL_X, PANEL_Y);
    scene.draw(ctx, changed);
    ctx.restore();

    // Gold rings on every difference found, on both pictures.
    for (const diff of scene.diffs) {
      if (!game.found.has(diff.id)) continue;
      const key = `${game.levelIndex}:${diff.id}`;
      const pop = key === lastFoundKey ? Math.max(0, 1 - (now - lastFoundAt) / 400) : 0;
      if (game.lastEvent && game.lastEvent.type === 'found' && game.lastEvent.x === diff.x && key !== lastFoundKey) {
        lastFoundKey = key;
        lastFoundAt = now;
      }
      drawMarker(LEFT_PANEL_X + diff.x, PANEL_Y + diff.y, pop);
      drawMarker(RIGHT_PANEL_X + diff.x, PANEL_Y + diff.y, pop);
    }
    // A red X where the last click missed, on the picture it landed in.
    if (game.lastEvent && game.lastEvent.type === 'miss') {
      drawMiss(LEFT_PANEL_X + game.lastEvent.x, PANEL_Y + game.lastEvent.y);
      drawMiss(RIGHT_PANEL_X + game.lastEvent.x, PANEL_Y + game.lastEvent.y);
    }
    // A pulsing blue ring while a hint is showing.
    if (game.hint) {
      drawHintRing(
        { x: LEFT_PANEL_X + game.hint.diff.x, y: PANEL_Y + game.hint.diff.y },
        now / 1000,
      );
      drawHintRing(
        { x: RIGHT_PANEL_X + game.hint.diff.x, y: PANEL_Y + game.hint.diff.y },
        now / 1000,
      );
    }

    drawFooter(game, screen);

    if (screen === SCREEN_TITLE) {
      overlay('Twin Frames', [
        'Two pictures, seven hidden changes. Find them all before time runs out.',
        'Click a difference on either picture — a gold ring marks each find.',
        'Three levels: Café Corner, Orchard Picnic, Bookshop Nook.',
        'Click or press Space to start · H for a hint',
      ]);
    } else if (screen === SCREEN_PAUSED) {
      overlay('Paused', ['Take a breath — the timer is waiting too.', 'Press P or click to carry on.'], '#3f7fb8');
    } else if (screen === SCREEN_CLEAR) {
      const next = game.levelIndex + 1 < SCENES.length ? SCENES[game.levelIndex + 1].name : 'the finish';
      overlay('Level clear!', [
        `${scene.name} — all 7 differences found. Score ${game.score}.`,
        game.levelIndex + 1 < SCENES.length
          ? `Press N or click for the next level: ${next}.`
          : 'Press N or click to see your final score.',
      ], '#3f8f4f');
    } else if (screen === SCREEN_OVER) {
      overlay('Out of time', [
        `${scene.name}: you found ${game.found.size} of 7 differences.`,
        'Press R or click to try this level again.',
      ], ACCENT);
    } else if (screen === SCREEN_WIN) {
      overlay('You found them all!', [
        `All 21 differences across three scenes. Final score ${game.score}.`,
        `Misses: ${game.misses}. Best score ${best}.`,
        'Press R or click to play again.',
      ]);
    }
  }

  return { draw };
}

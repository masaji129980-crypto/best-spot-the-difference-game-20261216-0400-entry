// Boot and the one loop: input is read every frame, the timer advances in fixed
// 1/60 s steps, and the renderer paints what is there. The game moves between
// six screens: title, play, paused, level clear, out of time, and win.
//
// ?shot=cover|play|win stages that scene instead of running the loop, paints it
// twice and sets window.__shotReady for a screenshot.
import { BEST_KEY, STEP } from './config.js';
import { createGame, clickAt, nextLevel, startLevel, tick, useHint, RESULT_FOUND, RESULT_MISS } from './state.js';
import { ACTION_CONFIRM, ACTION_HINT, ACTION_LEVEL1, ACTION_LEVEL2, ACTION_LEVEL3, ACTION_NEXT, ACTION_PAUSE, ACTION_RESTART, createInput } from './input.js';
import { ensureAudio, playFound, playHint, playLevelClear, playMiss } from './audio.js';
import { createRenderer, SCREEN_CLEAR, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall is dropped. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const game = createGame();
const renderer = createRenderer(canvas);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, game);
  let painted = 0;
  function paint() {
    renderer.draw(game, scene.screen, scene.best, performance.now());
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas);
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear the screen changes.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    ensureAudio();
    startLevel(game, 0);
    accumulator = 0;
    screen = SCREEN_PLAY;
    announce('Playing Café Corner. Find 7 differences.');
  }

  function levelCleared() {
    playLevelClear();
    screen = SCREEN_CLEAR;
    announce(`Level clear. All 7 differences found. Score ${game.score}.`);
  }

  function timeUp() {
    screen = SCREEN_OVER;
    announce(`Out of time. You found ${game.found.size} of 7 differences.`);
  }

  function gameWon() {
    screen = SCREEN_WIN;
    if (game.score > best) {
      best = game.score;
      saveBest(best);
    }
    announce(`You found them all. Final score ${game.score}.`);
  }

  function handleClicks() {
    for (const click of input.takeClicks()) {
      if (screen !== SCREEN_PLAY) continue;
      ensureAudio();
      const result = clickAt(game, click.x, click.y);
      if (result === RESULT_FOUND) {
        playFound();
        if (game.levelDone) levelCleared();
        else announce(`Found one. ${game.found.size} of 7.`);
      } else if (result === RESULT_MISS) {
        playMiss();
        announce('Not a difference. Three seconds lost.');
      }
    }
  }

  function handleActions() {
    const actions = input.takeActions();
    if (actions & ACTION_CONFIRM) {
      if (screen === SCREEN_TITLE || screen === SCREEN_OVER || screen === SCREEN_WIN) startGame();
      else if (screen === SCREEN_CLEAR) {
        if (!nextLevel(game)) gameWon();
        else {
          screen = SCREEN_PLAY;
          announce(`Playing level ${game.levelIndex + 1}.`);
        }
      } else if (screen === SCREEN_PAUSED) {
        screen = SCREEN_PLAY;
        announce('Playing.');
      }
    }
    if (actions & ACTION_NEXT && screen === SCREEN_CLEAR) {
      if (!nextLevel(game)) gameWon();
      else {
        screen = SCREEN_PLAY;
        announce(`Playing level ${game.levelIndex + 1}.`);
      }
    }
    if (actions & ACTION_HINT && screen === SCREEN_PLAY) {
      const diff = useHint(game);
      if (diff) {
        playHint();
        announce(`Hint: ${diff.hint}`);
      }
    }
    if (actions & ACTION_RESTART && (screen === SCREEN_PLAY || screen === SCREEN_OVER || screen === SCREEN_WIN || screen === SCREEN_CLEAR)) {
      startLevel(game, game.levelIndex);
      screen = SCREEN_PLAY;
      announce('Level restarted.');
    }
    if (actions & ACTION_PAUSE && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    } else if (actions & ACTION_PAUSE && screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
      announce('Playing.');
    }
    if (screen === SCREEN_PLAY || screen === SCREEN_TITLE) {
      if (actions & ACTION_LEVEL1) { startLevel(game, 0); screen = SCREEN_PLAY; }
      if (actions & ACTION_LEVEL2) { startLevel(game, 1); screen = SCREEN_PLAY; }
      if (actions & ACTION_LEVEL3) { startLevel(game, 2); screen = SCREEN_PLAY; }
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    handleClicks();
    if (screen === SCREEN_PLAY) {
      while (accumulator >= STEP) {
        tick(game, STEP);
        accumulator -= STEP;
        if (game.timeUp) {
          timeUp();
          break;
        }
      }
    } else {
      accumulator = 0;
    }
    renderer.draw(game, screen, best, now);
  }

  // Leaving the tab pauses a running game rather than letting the timer run unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  announce('Twin Frames, spot the difference. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();

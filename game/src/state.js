// The play state of Twin Frames: which level is open, what is found, the timer,
// hints, misses and the score. Pure logic, no drawing, so the screenshot stager
// and the live game share exactly the same rules.
import { HINTS_PER_LEVEL, MISS_PENALTY_SECONDS, POINTS_PER_FIND } from './config.js';
import { SCENES } from './scenes.js';

export const RESULT_FOUND = 'found';
export const RESULT_MISS = 'miss';
export const RESULT_ALREADY = 'already';
export const RESULT_DONE = 'done';

export function createGame() {
  return {
    levelIndex: 0,
    found: new Set(),
    hintsLeft: HINTS_PER_LEVEL,
    hint: null, // { diff, until } while a hint ring is showing
    timeLeft: SCENES[0].timeLimit,
    score: 0,
    misses: 0,
    finds: 0,
    levelDone: false,
    gameWon: false,
    timeUp: false,
    lastEvent: null, // { type, x, y } of the latest click, for the marker pop
    elapsed: 0,
  };
}

export function currentScene(game) {
  return SCENES[game.levelIndex];
}

export function remainingCount(game) {
  return currentScene(game).diffs.length - game.found.size;
}

/** Start (or restart) a level: fresh finds, fresh hints, a full timer. */
export function startLevel(game, index) {
  game.levelIndex = index;
  game.found = new Set();
  game.hintsLeft = HINTS_PER_LEVEL;
  game.hint = null;
  game.timeLeft = SCENES[index].timeLimit;
  game.levelDone = false;
  game.timeUp = false;
  game.lastEvent = null;
}

/**
 * A click at picture coordinates (x, y) inside either panel. Returns one of the
 * RESULT_* values; on a find the difference id lands in `found` and the score
 * grows, on a miss the timer loses MISS_PENALTY_SECONDS.
 */
export function clickAt(game, x, y) {
  if (game.levelDone || game.timeUp || game.gameWon) return RESULT_DONE;
  const scene = currentScene(game);
  for (const diff of scene.diffs) {
    const dx = x - diff.x;
    const dy = y - diff.y;
    if (dx * dx + dy * dy > diff.r * diff.r) continue;
    if (game.found.has(diff.id)) {
      game.lastEvent = { type: RESULT_ALREADY, x: diff.x, y: diff.y };
      return RESULT_ALREADY;
    }
    game.found.add(diff.id);
    game.finds += 1;
    game.score += POINTS_PER_FIND + Math.max(0, Math.floor(game.timeLeft));
    game.lastEvent = { type: RESULT_FOUND, x: diff.x, y: diff.y };
    if (game.found.size === scene.diffs.length) {
      game.levelDone = true;
      game.score += Math.floor(game.timeLeft) * 5;
    }
    return RESULT_FOUND;
  }
  game.misses += 1;
  game.timeLeft = Math.max(0, game.timeLeft - MISS_PENALTY_SECONDS);
  game.lastEvent = { type: RESULT_MISS, x, y };
  if (game.timeLeft === 0) game.timeUp = true;
  return RESULT_MISS;
}

/** Spend one hint: reveal a random difference that is still unfound. */
export function useHint(game) {
  if (game.levelDone || game.timeUp || game.gameWon || game.hintsLeft <= 0) return null;
  const scene = currentScene(game);
  const unfound = scene.diffs.filter((diff) => !game.found.has(diff.id));
  if (unfound.length === 0) return null;
  const diff = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintsLeft -= 1;
  game.hint = { diff, until: game.elapsed + 3 };
  return diff;
}

/** Advance the timer; sets timeUp when it runs out. */
export function tick(game, dt) {
  if (game.levelDone || game.timeUp || game.gameWon) return;
  game.elapsed += dt;
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  if (game.hint && game.elapsed > game.hint.until) game.hint = null;
  if (game.timeLeft === 0) game.timeUp = true;
}

/** Move to the next level, or finish the game after the last one. */
export function nextLevel(game) {
  if (game.levelIndex + 1 >= SCENES.length) {
    game.gameWon = true;
    return false;
  }
  startLevel(game, game.levelIndex + 1);
  return true;
}

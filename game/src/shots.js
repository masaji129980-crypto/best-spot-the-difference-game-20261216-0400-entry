// The screenshot scenes behind ?shot=cover|play|win. Each one plays the real
// rules forward from a fresh game by clicking real difference coordinates, so the
// frame is what a short game really looks like: gold rings on the differences
// found, several still unfound, and the counter showing how many remain.
import { clickAt, currentScene, startLevel } from './state.js';
import { SCREEN_PLAY, SCREEN_WIN } from './render.js';

/** Click the named differences of the current level, in order. */
function findDiffs(game, ids) {
  const scene = currentScene(game);
  for (const id of ids) {
    const diff = scene.diffs.find((d) => d.id === id);
    if (diff) clickAt(game, diff.x, diff.y);
  }
}

/**
 * Set `game` to the named scene (cover, play or win; any other name is cover)
 * and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, game) {
  if (name === 'play') {
    // Level 2 mid-hunt: three found, four still to find.
    startLevel(game, 1);
    findDiffs(game, ['apple', 'kite-bow', 'dog-collar']);
    game.timeLeft = 86;
    return { screen: SCREEN_PLAY, best: 0 };
  }
  if (name === 'win') {
    // Level 3 finished: all seven found, the win screen over the game.
    startLevel(game, 2);
    findDiffs(game, ['clock-hands', 'book-spine', 'lamp-glow', 'globe-tilt', 'cat-ear', 'poster-word', 'teapot-steam']);
    game.gameWon = true;
    game.timeLeft = 34;
    return { screen: SCREEN_WIN, best: game.score };
  }
  // Cover: the first level mid-hunt, two found, five still to find.
  startLevel(game, 0);
  findDiffs(game, ['awning-stripe', 'birds']);
  game.timeLeft = 118;
  return { screen: SCREEN_PLAY, best: 0 };
}

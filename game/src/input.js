// Mouse and keyboard input for Twin Frames.
// Clicks are reported in picture coordinates of the panel they land in, or null
// when they land outside both pictures; keys are reported as named actions.
import { LEFT_PANEL_X, PANEL_HEIGHT, PANEL_WIDTH, PANEL_Y, RIGHT_PANEL_X, STAGE_HEIGHT, STAGE_WIDTH } from './config.js';

export const ACTION_CONFIRM = 1;
export const ACTION_HINT = 2;
export const ACTION_NEXT = 4;
export const ACTION_RESTART = 8;
export const ACTION_PAUSE = 16;
export const ACTION_LEVEL1 = 32;
export const ACTION_LEVEL2 = 64;
export const ACTION_LEVEL3 = 128;

/** Convert a client point to stage coordinates using the canvas's own box. */
function toStage(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * STAGE_WIDTH,
    y: ((clientY - rect.top) / rect.height) * STAGE_HEIGHT,
  };
}

/** Which picture panel a stage point is in, and its coordinates inside it. */
export function panelAt(x, y) {
  if (y < PANEL_Y || y > PANEL_Y + PANEL_HEIGHT) return null;
  if (x >= LEFT_PANEL_X && x <= LEFT_PANEL_X + PANEL_WIDTH) {
    return { panel: 'left', x: x - LEFT_PANEL_X, y: y - PANEL_Y };
  }
  if (x >= RIGHT_PANEL_X && x <= RIGHT_PANEL_X + PANEL_WIDTH) {
    return { panel: 'right', x: x - RIGHT_PANEL_X, y: y - PANEL_Y };
  }
  return null;
}

export function createInput(canvas) {
  const clicks = [];
  let actions = 0;
  let hover = null;

  canvas.addEventListener('click', (event) => {
    const point = toStage(canvas, event.clientX, event.clientY);
    const panel = panelAt(point.x, point.y);
    if (panel) clicks.push(panel);
    else actions |= ACTION_CONFIRM;
  });
  canvas.addEventListener('mousemove', (event) => {
    const point = toStage(canvas, event.clientX, event.clientY);
    hover = panelAt(point.x, point.y);
  });
  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    if (event.code === 'Space' || event.code === 'Enter') actions |= ACTION_CONFIRM;
    else if (event.code === 'KeyH') actions |= ACTION_HINT;
    else if (event.code === 'KeyN') actions |= ACTION_NEXT;
    else if (event.code === 'KeyR') actions |= ACTION_RESTART;
    else if (event.code === 'Escape' || event.code === 'KeyP') actions |= ACTION_PAUSE;
    else if (event.code === 'Digit1') actions |= ACTION_LEVEL1;
    else if (event.code === 'Digit2') actions |= ACTION_LEVEL2;
    else if (event.code === 'Digit3') actions |= ACTION_LEVEL3;
  });

  return {
    takeClicks() {
      return clicks.splice(0, clicks.length);
    },
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    hover() {
      return hover;
    },
  };
}

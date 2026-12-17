// Shared constants for Twin Frames, a spot-the-difference game.
// The canvas is a fixed 1280 by 800 stage; the page scales it to the window.
export const STAGE_WIDTH = 1280;
export const STAGE_HEIGHT = 800;

// One picture panel, in stage coordinates.
export const PANEL_WIDTH = 560;
export const PANEL_HEIGHT = 420;
export const PANEL_Y = 118;
export const LEFT_PANEL_X = 40;
export const RIGHT_PANEL_X = 680;

// The picture itself, in its own 560 by 420 coordinates.
export const PIC_WIDTH = 560;
export const PIC_HEIGHT = 420;

export const BEST_KEY = 'twin-frames.best';
export const STEP = 1 / 60;
export const MISS_PENALTY_SECONDS = 3;
export const HINTS_PER_LEVEL = 3;
export const POINTS_PER_FIND = 100;

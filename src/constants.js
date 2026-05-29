export const FIELD_SIZE = 20;
export const CELL_SIZE = 28;
export const FIELD_BORDER_SIZE = 20;
export const SNAKE_START_LENGTH = 3;
export const GAME_TICK_MS = 140;
export const MIN_GAME_TICK_MS = 60;
export const SPEED_MODE_FACTOR = 0.9;
export const BEST_SCORE_STORAGE_KEY = 'snake-pixi-best-score';

export const BOARD_SIZE_PX = FIELD_SIZE * CELL_SIZE;
export const CANVAS_SIZE_PX = BOARD_SIZE_PX + FIELD_BORDER_SIZE * 2;

export const GAME_STATES = Object.freeze({
  MENU: 'menu',
  PLAYING: 'playing',
  GAME_OVER: 'game-over',
  CLOSED: 'closed',
});

export const DIRECTIONS = Object.freeze({
  UP: Object.freeze({ x: 0, y: -1, name: 'up' }),
  DOWN: Object.freeze({ x: 0, y: 1, name: 'down' }),
  LEFT: Object.freeze({ x: -1, y: 0, name: 'left' }),
  RIGHT: Object.freeze({ x: 1, y: 0, name: 'right' }),
});

export const MODE_OPTIONS = Object.freeze([
  { id: 'classic', label: 'Classic', implemented: true },
  { id: 'god', label: 'God mode', implemented: true },
  { id: 'walls', label: 'Walls', implemented: true },
  { id: 'portal', label: 'Portal', implemented: true },
  { id: 'speed', label: 'Speed', implemented: true },
]);

export const PIXI_COLORS = Object.freeze({
  FRAME: 0x885323,
  BOARD: 0x7a7a7a,
  SNAKE_HEAD: 0x4f942c,
  SNAKE_BODY: 0x6aad3f,
  FOOD: 0xc43b30,
  WALL: 0x532117,
});

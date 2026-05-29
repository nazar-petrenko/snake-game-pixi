import { DIRECTIONS } from '../constants.js';

const KEY_TO_DIRECTION = Object.freeze({
  ArrowUp: DIRECTIONS.UP,
  ArrowDown: DIRECTIONS.DOWN,
  ArrowLeft: DIRECTIONS.LEFT,
  ArrowRight: DIRECTIONS.RIGHT,
});

export class InputHandler {
  constructor(onDirectionChange) {
    this.onDirectionChange = onDirectionChange;
    this.handleKeyDown = this.handleKeyDown.bind(this);

    window.addEventListener('keydown', this.handleKeyDown, { passive: false });
  }

  handleKeyDown(event) {
    const direction = KEY_TO_DIRECTION[event.key];

    if (!direction) {
      return;
    }

    event.preventDefault();
    this.onDirectionChange(direction);
  }

  destroy() {
    window.removeEventListener('keydown', this.handleKeyDown);
  }
}

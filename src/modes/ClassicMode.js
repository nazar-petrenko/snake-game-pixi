import { BaseMode } from './BaseMode.js';

export class ClassicMode extends BaseMode {
  constructor(fieldSize) {
    super(fieldSize);
  }

  checkCollisions(snake) {
    const head = snake.body[0];

    if (this.isWallCollision(head)) {
      return {
        hasCollision: true,
        reason: 'wall',
        message: 'Game Over. The snake hit the wall.',
      };
    }

    if (this.isSelfCollision(snake)) {
      return {
        hasCollision: true,
        reason: 'self',
        message: 'Game Over. The snake ran into its own body.',
      };
    }

    return {
      hasCollision: false,
      reason: null,
      message: '',
    };
  }

  isWallCollision(head) {
    return (
      head.x < 0 ||
      head.x >= this.fieldSize ||
      head.y < 0 ||
      head.y >= this.fieldSize
    );
  }

  isSelfCollision(snake) {
    return snake.checkSelfCollision();
  }
}

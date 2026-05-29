import { DIRECTIONS, FIELD_SIZE, SNAKE_START_LENGTH } from '../constants.js';

export class Snake {
  constructor(startLength = SNAKE_START_LENGTH, fieldSize = FIELD_SIZE) {
    this.startLength = startLength;
    this.fieldSize = fieldSize;
    this.reset();
  }

  reset() {
    const centerX = Math.floor(this.fieldSize / 2);
    const centerY = Math.floor(this.fieldSize / 2);

    this.body = [];

    for (let index = 0; index < this.startLength; index += 1) {
      this.body.push({ x: centerX - index, y: centerY });
    }

    this.direction = DIRECTIONS.RIGHT;
    this.nextDirection = DIRECTIONS.RIGHT;
    this.lastRemovedTail = null;
    this.canQueueDirection = true;
  }

  setDirection(direction) {
    if (!direction || !this.canQueueDirection) {
      return;
    }

    if (this.isOppositeDirection(direction, this.direction)) {
      return;
    }

    this.nextDirection = direction;
    this.canQueueDirection = false;
  }

  getNextHead() {
    const currentHead = this.body[0];

    return {
      x: currentHead.x + this.nextDirection.x,
      y: currentHead.y + this.nextDirection.y,
    };
  }

  move(nextHead = this.getNextHead()) {
    this.direction = this.nextDirection;

    this.lastRemovedTail = this.body.pop();
    this.body.unshift({ ...nextHead });
    this.canQueueDirection = true;

    return this.body[0];
  }

  grow() {
    if (!this.lastRemovedTail) {
      return;
    }

    this.body.push({ ...this.lastRemovedTail });
    this.lastRemovedTail = null;
  }

  checkSelfCollision() {
    const [head, ...bodyWithoutHead] = this.body;

    return bodyWithoutHead.some(
      (segment) => segment.x === head.x && segment.y === head.y,
    );
  }

  isOppositeDirection(nextDirection, currentDirection) {
    return (
      nextDirection.x === -currentDirection.x &&
      nextDirection.y === -currentDirection.y
    );
  }
}

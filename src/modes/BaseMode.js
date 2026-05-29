export class BaseMode {
  constructor(fieldSize) {
    this.fieldSize = fieldSize;
  }

  getFoodCount() {
    return 1;
  }

  getInitialTickDelay(baseTickDelay) {
    return baseTickDelay;
  }

  getNextTickDelay(currentTickDelay) {
    return currentTickDelay;
  }

  resolveMovement({ snake, foodCells, areCellsEqual }) {
    const nextHead = snake.getNextHead();
    const eatenFoodIndex = foodCells.findIndex((foodCell) =>
      areCellsEqual(nextHead, foodCell),
    );

    return {
      nextHead,
      eatenFoodIndex,
    };
  }

  handleFoodEaten() {}

  checkCollisions() {
    return {
      hasCollision: false,
      reason: null,
      message: '',
    };
  }

  getBlockedCells() {
    return [];
  }

  getRenderableObjects() {
    return [];
  }
}

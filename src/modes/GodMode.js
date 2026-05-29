import { BaseMode } from './BaseMode.js';

export class GodMode extends BaseMode {
  resolveMovement({ snake, foodCells, areCellsEqual }) {
    const nextHead = this.wrapCell(snake.getNextHead());
    const eatenFoodIndex = foodCells.findIndex((foodCell) =>
      areCellsEqual(nextHead, foodCell),
    );

    return {
      nextHead,
      eatenFoodIndex,
    };
  }

  wrapCell(cell) {
    const wrappedCell = { ...cell };

    if (wrappedCell.x < 0) {
      wrappedCell.x = this.fieldSize - 1;
    } else if (wrappedCell.x >= this.fieldSize) {
      wrappedCell.x = 0;
    }

    if (wrappedCell.y < 0) {
      wrappedCell.y = this.fieldSize - 1;
    } else if (wrappedCell.y >= this.fieldSize) {
      wrappedCell.y = 0;
    }

    return wrappedCell;
  }
}

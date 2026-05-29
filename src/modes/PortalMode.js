import { ClassicMode } from './ClassicMode.js';

export class PortalMode extends ClassicMode {
  getFoodCount() {
    return 2;
  }

  resolveMovement({ snake, foodCells, areCellsEqual }) {
    const nextHead = snake.getNextHead();
    const eatenFoodIndex = foodCells.findIndex((foodCell) =>
      areCellsEqual(nextHead, foodCell),
    );

    if (eatenFoodIndex === -1) {
      return {
        nextHead,
        eatenFoodIndex,
      };
    }

    const destinationIndex = eatenFoodIndex === 0 ? 1 : 0;

    return {
      // Only the incoming head is teleported; the rest of the body keeps moving normally.
      nextHead: { ...foodCells[destinationIndex] },
      eatenFoodIndex,
    };
  }
}

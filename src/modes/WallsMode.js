import { PIXI_COLORS } from '../constants.js';
import { ClassicMode } from './ClassicMode.js';

export class WallsMode extends ClassicMode {
  constructor(fieldSize) {
    super(fieldSize);
    this.walls = [];
  }

  handleFoodEaten({ foodCells, pickRandomFreeCell }) {
    const newWallCell = pickRandomFreeCell(foodCells);

    if (newWallCell) {
      this.walls.push(newWallCell);
    }
  }

  checkCollisions(snake) {
    if (this.isWallCell(snake.body[0])) {
      return {
        hasCollision: true,
        reason: 'extra-wall',
        message: 'Game Over. The snake hit a wall block.',
      };
    }

    return super.checkCollisions(snake);
  }

  getBlockedCells() {
    return this.walls;
  }

  getRenderableObjects() {
    return this.walls.map((cell) => ({
      cell,
      color: PIXI_COLORS.WALL,
      inset: 2,
    }));
  }

  isWallCell(targetCell) {
    return this.walls.some(
      (wallCell) => wallCell.x === targetCell.x && wallCell.y === targetCell.y,
    );
  }
}

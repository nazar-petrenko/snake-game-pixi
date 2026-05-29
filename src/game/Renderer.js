import { Application, Container, Graphics } from 'pixi.js';
import {
  BOARD_SIZE_PX,
  CANVAS_SIZE_PX,
  CELL_SIZE,
  FIELD_BORDER_SIZE,
  PIXI_COLORS,
} from '../constants.js';

export class Renderer {
  constructor() {
    this.app = null;
    this.boardLayer = null;
    this.dynamicLayer = null;
    this.hostElement = null;
  }

  async init(hostElement) {
    this.hostElement = hostElement;
    this.app = new Application();

    await this.app.init({
      width: CANVAS_SIZE_PX,
      height: CANVAS_SIZE_PX,
      antialias: false,
      backgroundAlpha: 0,
      autoDensity: true,
    });

    this.app.canvas.classList.add('game-canvas');
    this.hostElement.replaceChildren(this.app.canvas);

    this.boardLayer = new Container();
    this.dynamicLayer = new Container();

    this.app.stage.addChild(this.boardLayer);
    this.app.stage.addChild(this.dynamicLayer);

    this.drawBoard();
  }

  render({ snakeCells = [], foodCells = [], boardObjects = [] }) {
    if (!this.dynamicLayer) {
      return;
    }

    this.clearDynamicLayer();
    this.drawBoardObjects(boardObjects);
    this.drawFoods(foodCells);
    this.drawSnake(snakeCells);
  }

  drawBoard() {
    const frame = new Graphics()
      .rect(0, 0, CANVAS_SIZE_PX, CANVAS_SIZE_PX)
      .fill({ color: PIXI_COLORS.FRAME });

    const board = new Graphics()
      .rect(
        FIELD_BORDER_SIZE,
        FIELD_BORDER_SIZE,
        BOARD_SIZE_PX,
        BOARD_SIZE_PX,
      )
      .fill({ color: PIXI_COLORS.BOARD });

    this.boardLayer.addChild(frame);
    this.boardLayer.addChild(board);
  }

  clearDynamicLayer() {
    const children = this.dynamicLayer.removeChildren();

    children.forEach((child) => {
      child.destroy();
    });
  }

  drawSnake(snakeCells) {
    if (!snakeCells.length) {
      return;
    }

    const snakeGraphic = new Graphics();

    snakeCells.forEach((cell, index) => {
      const color = index === 0 ? PIXI_COLORS.SNAKE_HEAD : PIXI_COLORS.SNAKE_BODY;
      this.drawCell(snakeGraphic, cell, color, 2);
    });

    this.dynamicLayer.addChild(snakeGraphic);
  }

  drawFoods(foodCells) {
    if (!foodCells.length) {
      return;
    }

    const foodGraphic = new Graphics();

    foodCells.forEach((foodCell) => {
      this.drawCell(foodGraphic, foodCell, PIXI_COLORS.FOOD, 2);
    });

    this.dynamicLayer.addChild(foodGraphic);
  }

  drawBoardObjects(boardObjects) {
    if (!boardObjects.length) {
      return;
    }

    const objectsGraphic = new Graphics();

    boardObjects.forEach((object) => {
      this.drawCell(objectsGraphic, object.cell, object.color, object.inset ?? 1);
    });

    this.dynamicLayer.addChild(objectsGraphic);
  }

  drawCell(graphic, cell, color, inset = 0) {
    const x = FIELD_BORDER_SIZE + cell.x * CELL_SIZE + inset;
    const y = FIELD_BORDER_SIZE + cell.y * CELL_SIZE + inset;
    const size = CELL_SIZE - inset * 2;

    graphic.rect(x, y, size, size).fill({ color });
  }
}

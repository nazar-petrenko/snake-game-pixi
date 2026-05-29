import {
  FIELD_SIZE,
  GAME_STATES,
  GAME_TICK_MS,
  MODE_OPTIONS,
} from '../constants.js';
import { ClassicMode } from '../modes/ClassicMode.js';
import { GodMode } from '../modes/GodMode.js';
import { PortalMode } from '../modes/PortalMode.js';
import { SpeedMode } from '../modes/SpeedMode.js';
import { WallsMode } from '../modes/WallsMode.js';
import { InputHandler } from './InputHandler.js';
import { Renderer } from './Renderer.js';
import { ScoreManager } from './ScoreManager.js';
import { Snake } from './Snake.js';
import { UI } from './UI.js';

export class Game {
  constructor(rootElement) {
    this.rootElement = rootElement;
    this.state = GAME_STATES.MENU;
    this.selectedModeId = 'classic';
    this.currentMode = null;
    this.snake = null;
    this.foodCells = [];
    this.gameLoopId = null;
    this.currentTickDelay = GAME_TICK_MS;

    this.ui = new UI(rootElement, MODE_OPTIONS);
    this.renderer = new Renderer();
    this.scoreManager = new ScoreManager();
    this.inputHandler = new InputHandler((direction) => {
      this.handleDirectionChange(direction);
    });
  }

  async init() {
    this.ui.render();
    this.ui.bindEvents({
      onPlay: () => this.startSelectedMode(),
      onMenu: () => this.returnToMenu(),
      onExit: () => this.exitGame(),
      onModeChange: (modeId) => this.handleModeChange(modeId),
    });

    await this.renderer.init(this.ui.getBoardCanvasHost());

    this.selectedModeId = this.ui.getSelectedMode();
    this.syncScores();
    this.render();
    this.setState(
      GAME_STATES.MENU,
      'Classic mode is ready. Press Play to start.',
    );
  }

  startSelectedMode() {
    const modeId = this.ui.getSelectedMode();
    const selectedMode = MODE_OPTIONS.find((mode) => mode.id === modeId);

    if (!selectedMode?.implemented) {
      this.setState(
        GAME_STATES.MENU,
        `${this.getModeLabel(modeId)} is not implemented yet.`,
      );
      return;
    }

    this.startGame(modeId);
  }

  startGame(modeId) {
    this.stopLoop();

    this.selectedModeId = modeId;
    this.currentMode = this.createMode(modeId);
    this.snake = new Snake();
    this.currentTickDelay = this.currentMode.getInitialTickDelay(GAME_TICK_MS);
    this.foodCells = this.spawnFoods(this.currentMode.getFoodCount());

    this.scoreManager.resetCurrentScore();
    this.syncScores();
    this.setState(GAME_STATES.PLAYING, 'Use the arrow keys to move the snake.');
    this.render();

    this.scheduleNextTick();
  }

  tick() {
    if (this.state !== GAME_STATES.PLAYING || !this.snake || !this.currentMode) {
      return;
    }

    const movement = this.currentMode.resolveMovement({
      snake: this.snake,
      foodCells: this.foodCells,
      areCellsEqual: (firstCell, secondCell) =>
        this.areCellsEqual(firstCell, secondCell),
    });
    this.snake.move(movement.nextHead);

    const collisionResult = this.currentMode.checkCollisions(this.snake);

    if (collisionResult.hasCollision) {
      this.render();
      this.handleGameOver(collisionResult.message);
      return;
    }

    if (movement.eatenFoodIndex !== -1) {
      this.snake.grow();
      this.scoreManager.incrementScore();
      this.syncScores();
      this.foodCells = this.spawnFoods(this.currentMode.getFoodCount());

      if (this.foodCells.length < this.currentMode.getFoodCount()) {
        this.render();
        this.handleGameOver('Board cleared. You filled every cell.');
        return;
      }

      this.currentMode.handleFoodEaten({
        snake: this.snake,
        foodCells: this.foodCells,
        pickRandomFreeCell: (additionalBlockedCells = []) =>
          this.getRandomFreeCell(additionalBlockedCells),
      });
      this.currentTickDelay = this.currentMode.getNextTickDelay(
        this.currentTickDelay,
      );
    }

    this.render();
    this.scheduleNextTick();
  }

  handleDirectionChange(direction) {
    if (this.state !== GAME_STATES.PLAYING || !this.snake) {
      return;
    }

    this.snake.setDirection(direction);
  }

  handleModeChange(modeId) {
    this.selectedModeId = modeId;

    if (this.state === GAME_STATES.PLAYING) {
      return;
    }

    this.setState(GAME_STATES.MENU, this.getMenuMessage(modeId));
  }

  handleGameOver(message) {
    this.stopLoop();
    this.setState(GAME_STATES.GAME_OVER, message);
  }

  returnToMenu() {
    this.stopLoop();
    this.currentMode = null;
    this.snake = null;
    this.foodCells = [];
    this.currentTickDelay = GAME_TICK_MS;
    this.render();
    this.setState(GAME_STATES.MENU, this.getMenuMessage(this.selectedModeId));
  }

  exitGame() {
    this.stopLoop();
    this.currentMode = null;
    this.snake = null;
    this.foodCells = [];
    this.currentTickDelay = GAME_TICK_MS;
    this.render();
    this.setState(
      GAME_STATES.CLOSED,
      'Game closed. Select a mode and press Play when you want to continue.',
    );
  }

  stopLoop() {
    if (this.gameLoopId !== null) {
      window.clearTimeout(this.gameLoopId);
      this.gameLoopId = null;
    }
  }

  scheduleNextTick() {
    if (this.state !== GAME_STATES.PLAYING) {
      return;
    }

    this.gameLoopId = window.setTimeout(() => {
      this.tick();
    }, this.currentTickDelay);
  }

  createMode(modeId) {
    switch (modeId) {
      case 'god':
        return new GodMode(FIELD_SIZE);
      case 'portal':
        return new PortalMode(FIELD_SIZE);
      case 'speed':
        return new SpeedMode(FIELD_SIZE);
      case 'walls':
        return new WallsMode(FIELD_SIZE);
      case 'classic':
      default:
        return new ClassicMode(FIELD_SIZE);
    }
  }

  spawnFoods(foodCount) {
    const foodCells = [];

    for (let index = 0; index < foodCount; index += 1) {
      const nextFoodCell = this.getRandomFreeCell(foodCells);

      if (!nextFoodCell) {
        break;
      }

      foodCells.push(nextFoodCell);
    }

    return foodCells;
  }

  getRandomFreeCell(additionalBlockedCells = []) {
    if (!this.snake) {
      return null;
    }

    const occupiedCells = new Set(
      this.snake.body.map((cell) => this.toCellKey(cell)),
    );
    const blockedCells = new Set(
      [
        ...(this.currentMode ? this.currentMode.getBlockedCells() : []),
        ...additionalBlockedCells,
      ].map((cell) => this.toCellKey(cell)),
    );
    const freeCells = [];

    for (let y = 0; y < FIELD_SIZE; y += 1) {
      for (let x = 0; x < FIELD_SIZE; x += 1) {
        const key = `${x},${y}`;

        if (!occupiedCells.has(key) && !blockedCells.has(key)) {
          freeCells.push({ x, y });
        }
      }
    }

    if (freeCells.length === 0) {
      return null;
    }

    const randomIndex = Math.floor(Math.random() * freeCells.length);

    return freeCells[randomIndex];
  }

  render() {
    this.renderer.render({
      snakeCells: this.snake ? this.snake.body : [],
      foodCells: this.foodCells,
      boardObjects: this.currentMode ? this.currentMode.getRenderableObjects() : [],
    });
  }

  syncScores() {
    this.ui.updateScores(
      this.scoreManager.getCurrentScore(),
      this.scoreManager.getBestScore(),
    );
  }

  setState(state, message) {
    this.state = state;
    this.ui.setState(state, {
      message,
      modeLabel: this.getModeLabel(this.selectedModeId),
    });
  }

  getModeLabel(modeId) {
    const matchingMode = MODE_OPTIONS.find((mode) => mode.id === modeId);

    return matchingMode ? matchingMode.label : 'Selected mode';
  }

  getMenuMessage(modeId) {
    switch (modeId) {
      case 'god':
        return 'God mode is ready. Walls and self-collisions are ignored.';
      case 'walls':
        return 'Walls mode is ready. Each food adds one wall block.';
      case 'portal':
        return 'Portal mode is ready. Two food cells act as linked portals.';
      case 'speed':
        return 'Speed mode is ready. Each food makes the snake 10% faster.';
      case 'classic':
        return 'Classic mode is ready. Press Play to start.';
      default:
        return `${this.getModeLabel(modeId)} is not implemented yet.`;
    }
  }

  areCellsEqual(firstCell, secondCell) {
    return firstCell.x === secondCell.x && firstCell.y === secondCell.y;
  }

  toCellKey(cell) {
    return `${cell.x},${cell.y}`;
  }
}

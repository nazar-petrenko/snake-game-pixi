import {
  MIN_GAME_TICK_MS,
  SPEED_MODE_FACTOR,
} from '../constants.js';
import { ClassicMode } from './ClassicMode.js';

export class SpeedMode extends ClassicMode {
  getNextTickDelay(currentTickDelay) {
    return Math.max(MIN_GAME_TICK_MS, currentTickDelay * SPEED_MODE_FACTOR);
  }
}

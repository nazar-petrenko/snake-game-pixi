import { BEST_SCORE_STORAGE_KEY } from '../constants.js';

export class ScoreManager {
  constructor(storageKey = BEST_SCORE_STORAGE_KEY) {
    this.storageKey = storageKey;
    this.currentScore = 0;
    this.bestScore = this.loadBestScore();
  }

  resetCurrentScore() {
    this.currentScore = 0;
    return this.currentScore;
  }

  incrementScore() {
    this.currentScore += 1;

    if (this.currentScore > this.bestScore) {
      this.bestScore = this.currentScore;
      this.saveBestScore();
    }

    return this.currentScore;
  }

  getCurrentScore() {
    return this.currentScore;
  }

  getBestScore() {
    return this.bestScore;
  }

  loadBestScore() {
    try {
      const storedValue = window.localStorage.getItem(this.storageKey);
      const parsedValue = Number.parseInt(storedValue ?? '0', 10);

      return Number.isFinite(parsedValue) && parsedValue > 0 ? parsedValue : 0;
    } catch {
      return 0;
    }
  }

  saveBestScore() {
    try {
      window.localStorage.setItem(this.storageKey, String(this.bestScore));
    } catch {
      // Ignore storage failures so gameplay still works.
    }
  }
}

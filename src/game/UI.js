import { GAME_STATES } from '../constants.js';

export class UI {
  constructor(rootElement, modes) {
    this.rootElement = rootElement;
    this.modes = modes;
    this.elements = {};
  }

  render() {
    this.rootElement.innerHTML = `
      <div class="game-shell">
        <section class="board-panel">
          <div class="board-frame">
            <div class="board-view" data-board-view></div>
            <div class="board-overlay" data-board-overlay>
              <p class="board-overlay__eyebrow" data-overlay-title>Classic</p>
              <p class="board-overlay__message" data-overlay-message>
                Classic mode is ready. Press Play to start.
              </p>
            </div>
          </div>
        </section>

        <aside class="control-panel">
          <h1 class="control-panel__title">Snake Game</h1>

          <div class="score-card">
            <div class="score-row">
              <span class="score-row__label">Best Score</span>
              <span class="score-row__value" data-best-score>0</span>
            </div>
            <div class="score-row">
              <span class="score-row__label">Current Score</span>
              <span class="score-row__value" data-current-score>0</span>
            </div>
          </div>

          <fieldset class="mode-list" data-mode-fieldset>
            <legend>Game Modes</legend>
            ${this.renderModeOptions()}
          </fieldset>

          <div class="control-panel__buttons">
            <button type="button" class="game-button game-button--primary" data-play-button>
              Play
            </button>
            <button type="button" class="game-button game-button--danger" data-exit-button>
              Exit
            </button>
            <button type="button" class="game-button game-button--secondary" data-menu-button hidden>
              Menu
            </button>
          </div>

          <p class="status-message" data-status-message>
            Classic mode is ready. Press Play to start.
          </p>
        </aside>
      </div>
    `;

    this.elements.boardView = this.rootElement.querySelector('[data-board-view]');
    this.elements.boardOverlay = this.rootElement.querySelector('[data-board-overlay]');
    this.elements.overlayTitle = this.rootElement.querySelector('[data-overlay-title]');
    this.elements.overlayMessage = this.rootElement.querySelector('[data-overlay-message]');
    this.elements.bestScore = this.rootElement.querySelector('[data-best-score]');
    this.elements.currentScore = this.rootElement.querySelector('[data-current-score]');
    this.elements.modeFieldset = this.rootElement.querySelector('[data-mode-fieldset]');
    this.elements.modeInputs = Array.from(
      this.rootElement.querySelectorAll('input[name="game-mode"]'),
    );
    this.elements.playButton = this.rootElement.querySelector('[data-play-button]');
    this.elements.exitButton = this.rootElement.querySelector('[data-exit-button]');
    this.elements.menuButton = this.rootElement.querySelector('[data-menu-button]');
    this.elements.statusMessage = this.rootElement.querySelector('[data-status-message]');
  }

  renderModeOptions() {
    return this.modes
      .map(
        (mode, index) => `
          <label class="mode-option${mode.implemented ? '' : ' mode-option--disabled'}">
            <input
              type="radio"
              name="game-mode"
              value="${mode.id}"
              ${index === 0 ? 'checked' : ''}
              ${mode.implemented ? '' : 'disabled'}
            />
            <span>${mode.label}</span>
          </label>
        `,
      )
      .join('');
  }

  bindEvents({ onPlay, onMenu, onExit, onModeChange }) {
    this.elements.playButton.addEventListener('click', () => {
      onPlay();
    });

    this.elements.menuButton.addEventListener('click', () => {
      onMenu();
    });

    this.elements.exitButton.addEventListener('click', () => {
      onExit();
    });

    this.elements.modeInputs.forEach((input) => {
      input.addEventListener('change', (event) => {
        onModeChange(event.target.value);
      });
    });
  }

  updateScores(currentScore, bestScore) {
    this.elements.currentScore.textContent = String(currentScore);
    this.elements.bestScore.textContent = String(bestScore);
  }

  setState(state, { message = '', modeLabel = 'Classic' } = {}) {
    const isPlaying = state === GAME_STATES.PLAYING;

    this.elements.playButton.hidden = isPlaying;
    this.elements.exitButton.hidden = isPlaying;
    this.elements.menuButton.hidden = !isPlaying;

    this.updateModeAvailability(isPlaying);
    this.elements.statusMessage.textContent = message;

    if (isPlaying) {
      this.elements.boardOverlay.hidden = true;
      return;
    }

    this.elements.boardOverlay.hidden = false;
    this.elements.overlayMessage.textContent = message;

    if (state === GAME_STATES.GAME_OVER) {
      this.elements.overlayTitle.textContent = 'Game Over';
      return;
    }

    if (state === GAME_STATES.CLOSED) {
      this.elements.overlayTitle.textContent = 'Game Closed';
      return;
    }

    this.elements.overlayTitle.textContent = modeLabel;
  }

  updateModeAvailability(isPlaying) {
    this.elements.modeFieldset.disabled = isPlaying;

    this.elements.modeInputs.forEach((input) => {
      const selectedMode = this.modes.find((mode) => mode.id === input.value);
      input.disabled = isPlaying || !selectedMode?.implemented;
    });
  }

  getSelectedMode() {
    const selectedInput = this.elements.modeInputs.find((input) => input.checked);

    return selectedInput ? selectedInput.value : 'classic';
  }

  getBoardCanvasHost() {
    return this.elements.boardView;
  }
}

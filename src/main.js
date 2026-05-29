import './styles.css';
import { Game } from './game/Game.js';

const appElement = document.querySelector('#app');

if (!appElement) {
  throw new Error('App root element was not found.');
}

const game = new Game(appElement);

game.init().catch((error) => {
  console.error('Failed to initialize Snake Game.', error);

  appElement.innerHTML = `
    <div class="fatal-error">
      <h1>Snake Game</h1>
      <p>The game could not be started. Check the console for details.</p>
    </div>
  `;
});

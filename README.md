# Snake Game

A multi-mode Snake game built with **Pixi.js** for rendering and **vanilla JavaScript** for game logic.
The project uses **Vite** only as a development and build tool.

## Project Description

This project is a browser-based Snake game with a 20x20 game field, keyboard controls, score tracking, and five playable game modes.

The game logic is organized using OOP principles. Rendering, UI, input handling, scoring, snake movement, and game mode behavior are separated into different classes to keep the code readable and easy to extend.

## Tech Stack

* Pixi.js
* Vanilla JavaScript
* Vite
* HTML
* CSS

## Features

* 20x20 game field
* Snake starting length is 3 cells
* Arrow key controls
* Current Score and Best Score
* Best Score saved in `localStorage`
* Menu and gameplay UI states
* Five playable game modes:

  * Classic
  * God mode
  * Walls
  * Portal
  * Speed

## How To Run

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Then open the local Vite URL shown in the terminal.

## Build

To create a production build, run:

```bash
npm run build
```

## Controls

* `Arrow Up` — move up
* `Arrow Down` — move down
* `Arrow Left` — move left
* `Arrow Right` — move right

Direct reverse movement is blocked, so the snake cannot instantly turn back into itself.

## Game Modes

### Classic

Classic Snake rules.

The game ends if the snake:

* hits the edge of the game field;
* hits its own body.

Eating food increases the current score and grows the snake by one cell.

### God mode

The snake cannot die.

In this mode:

* the snake can pass through walls and appears on the opposite side of the field;
* the snake can pass through its own body;
* eating food increases the score and grows the snake.

### Walls

This mode follows Classic rules, but adds wall cells.

When the snake eats food:

* the score increases;
* the snake grows;
* new food spawns;
* one new wall cell appears in a random free cell.

The game ends if the snake hits a wall, the field edge, or its own body.

### Portal

Two food cells are active on the field at the same time.

When the snake eats one food cell:

* the snake head appears at the second food cell;
* the movement direction is preserved;
* the body continues moving gradually, one cell per tick;
* the score increases;
* the snake grows;
* a new pair of food cells spawns.

The game follows Classic death rules, so hitting the field edge or the snake body ends the game.

### Speed

This mode follows Classic rules, but increases the game speed.

When the snake eats food:

* the score increases;
* the snake grows;
* new food spawns;
* the snake becomes 10% faster.

The speed has a minimum delay limit so the game remains playable.

## Notes

* Vite is used only as a development and build tool.
* The game itself is implemented with vanilla JavaScript and Pixi.js.
* No React, Vue, Angular, jQuery, TypeScript, Redux, or other frameworks are used.
* The project uses OOP classes to separate game logic, rendering, UI, input handling, scoring, and game mode behavior.

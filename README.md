# Neon Tic Tac Toe

<div align="center">

**A cyberpunk reimagining of the classic 3 × 3 battle.**  
Challenge a tactical bot or pass the device to a friend.

[![Play Live](https://img.shields.io/badge/PLAY-LIVE-00f2ff?style=for-the-badge&logo=netlify&logoColor=white)](https://tic-tac-toe-by-aayush.netlify.app/)
[![HTML5](https://img.shields.io/badge/HTML5-e34f26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572b6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-f7df1e?style=flat-square&logo=javascript&logoColor=111)](https://developer.mozilla.org/docs/Web/JavaScript)

</div>

---

## Why Neon Tic Tac Toe?

Neon Tic Tac Toe turns a familiar game into a polished arcade experience with:

- a dark, glass-inspired interface;
- cyan and magenta player identities;
- animated page transitions and floating particles;
- immediate win, draw, and turn feedback;
- live scoreboards that track rounds during each session; and
- two ways to play—against the bot or with a friend locally.

Built with plain HTML, CSS, and JavaScript, it runs directly in a modern browser with no build step or runtime dependency.

---

## Game Modes

### VS Bot

Play as **X** against the bot, which always plays **O**.

| Difficulty | Behavior |
| --- | --- |
| Easy | Chooses randomly 50% of the time and uses the hard strategy 50% of the time. |
| Hard | Wins if possible, blocks the player's winning move, takes the center, then chooses a random open corner. |

The bot waits briefly before moving, with an animated “Bot is thinking...” status. Scores are maintained for You, Draws, and Bot until the page is refreshed.

### VS Friend

Take turns on the same device:

- **Player 1** plays X.
- **Player 2** plays O.
- The status bar shows whose turn is active.
- The scoreboard tracks P1, Draws, and P2.

---

## Features

- Animated neon menu cards
- Smooth page entry and exit transitions
- Floating ambient particles
- Responsive 3 × 3 game board
- Easy and hard bot modes
- Winning-cell highlight
- Animated score updates
- Separate restart controls for each mode
- Winning-combination detection across all eight possible lines
- Zero external JavaScript or UI dependencies

---

## Project Structure

```text
tic-tac-toe/
├── index.html   # App markup and three-page layout
├── style.css    # Neon theme, board styling, and animations
├── script.js    # Navigation, game logic, bot strategy, and scores
└── README.md    # Project documentation
```

---

## How It Works

### Page Navigation

The interface contains three pages—Home, VS Bot, and VS Friend—in a single `index.html` document. `showPage()` toggles the active page and runs its CSS transition.

### Win Detection

Both game modes use the same `checkWinner()` function and eight winning combinations:

- three rows;
- three columns; and
- two diagonals.

The returned combination is used to highlight the three winning cells.

### Move Handling

`placeMove()` updates the JavaScript board state and the matching visual cell together. Moves are ignored when a cell is occupied or the round is over.

### Bot Strategy

The bot uses `findWinningMove()` to:

1. complete its own winning line;
2. block the player's winning line;
3. occupy the center;
4. choose a random open corner; or
5. choose any remaining open cell.

Easy mode randomly mixes this strategy with unpredictable moves.

---

## Run Locally

No installation is required.

### Option 1: Open the file

Open `index.html` directly in a modern browser.

### Option 2: Serve with VS Code

1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

### Option 3: Start a local server

From the project directory:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

---

## Controls

| Action | Control |
| --- | --- |
| Choose a mode | Select **VS Bot** or **VS Friend** |
| Place a move | Click an empty board cell |
| Change bot difficulty | Select **Easy** or **Hard** |
| Restart a round | Select **Restart Game** |
| Return to the menu | Select **Back** |

Restarting a round clears the board and current turn but preserves the session scoreboard. Refreshing or reopening the page resets all scores.

---

## Browser Support

Use a current browser with support for:

- CSS Grid;
- CSS custom properties;
- `backdrop-filter`;
- ES6 JavaScript; and
- CSS keyframe animations.

---

## Live Demo

[Launch Neon Tic Tac Toe](https://tic-tac-toe-by-aayush.netlify.app/)

---

<div align="center">

**Made for quick matches, close games, and neon battles.**

</div>

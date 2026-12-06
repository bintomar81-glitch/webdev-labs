# Assignment 2 - Tic-Tac-Toe

Local React + Vite implementation of the [official React tutorial](https://react.dev/learn/tutorial-tic-tac-toe), from Overview through Wrapping up. The tutorial's original CSS is preserved in `src/index.css`.

## Run locally

Use Node.js 22.12 or newer. Extract the ZIP first, then open a terminal in the folder containing `package.json`:

```bash
npm install
npm run dev
```

Open http://localhost:5173. Stop any other lab server using this port first. On Windows, use `npm.cmd` if PowerShell blocks `npm`.

```bash
npm run build
npm run preview
```

The preview URL is printed in the terminal. `node_modules/` and `dist/` are ignored by Git.

## Play

Two players take turns placing X and O. Three matching marks in a row, column or diagonal win. Occupied squares cannot change, and moves stop after a win.

Use **Go to move #...** to review earlier boards and **Go to game start** to return to the empty board. Playing after going back replaces the later moves with a new history.

## Components and state

- `Square` displays a value received through props and reports clicks.
- `Board` displays the nine squares, checks legal moves and displays the winner or next player.
- `Game` owns `history` and `currentMove`. `xIsNext` is derived with `currentMove % 2 === 0`.
- `calculateWinner` checks the eight winning combinations.

All four are in `src/App.jsx`; `Game` is the default export. Array copies preserve earlier boards. History list items have stable move keys.

## Progress commits

Each tutorial part was implemented, checked and committed separately:

1. [Part 1 - Overview](https://github.com/bintomar81-glitch/webdev-labs/commit/2f7dd472958b3eccefe0384405c0a31cc220ff52): interactive Square components and Board.
2. [Part 2 - Completing the game](https://github.com/bintomar81-glitch/webdev-labs/commit/ca4a5101d02457bc41e26e42ae3efd27bb85530f): alternating turns and winner detection.
3. [Part 3 - Adding time travel](https://github.com/bintomar81-glitch/webdev-labs/commit/4db8704b7746b1bc003f9192937e83d9cebf9189): history and derived current player.

## Won game

Actual local game after moves 1, 4, 2, 5, 3 (squares numbered left to right, top to bottom):

![Tic-Tac-Toe showing Winner: X and the move history](screenshots/won-game.png)

## React Developer Tools

The component tree and the two Game state hooks were inspected with the official `react-devtools-inline` package in a separate inspection page. After the first move, `history` contains two boards and `currentMove` is 1. The inspection package is separate from this project.

![React Developer Tools inspecting Game after the first move](screenshots/react-devtools.png)

The browser extension still needs to be installed in your own browser to complete that local setup step:

1. Install [React Developer Tools for Chrome](https://chromewebstore.google.com/detail/react-developer-tools/fmkadmapgofadopljbjfkapdkoienihi) (or choose your browser in the [official instructions](https://react.dev/learn/react-developer-tools)).
2. Run the project, open the browser developer tools and select **Components**.
3. Select `Game` and play a move: the first State hook is `history`, and the second is `currentMove`. Select `Board` to inspect its `squares` prop. Use a history button and observe the state change.

## Checks performed

Production build passes. Browser checks passed for all eight winning lines, an O victory, alternating turns, occupied squares, blocked moves after victory, time travel, replacement of future moves and a full board. No console errors or missing-key warnings were reported. The page fits a 375-pixel mobile viewport.

import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Board from './components/Board';
import GameOver from './components/GameOver';
import History from './components/History';
import './App.css';

import { Routes, Route, useNavigate } from 'react-router-dom';

import type { GameRecap } from './components/History';

const cols = 7;
const rows = 6;

const defaultColor: string = "white";
const playerColorStyles: { [key: string]: string } = {
  red: "text-red-500",
  yellow: "text-yellow-500",
};

type TokenInfo = {
  colIndex: number;
  rowIndex: number;
};

function App() {
  // Predefined colors, players can change them
  const colors = ["red", "yellow"];

  // Empty board
  // Columns first for easier event manipulation.
  const [cells, setCells] = useState(Array(cols).fill(null).map(() => Array(rows).fill(defaultColor)));

  // Information about the last placed token
  const [lastPlacedToken, setLastPlacedToken] = useState<TokenInfo>({ colIndex: -1, rowIndex: -1 });
  // Last finished game info used to pass a stable id/winner to GameOver
  const [lastGame, setLastGame] = useState<{ id: string; win: boolean; winner: string } | null>(null);

  const navigate = useNavigate();

  // The index of the next player to play's color to display it later
  // This will be 0 or 1, by default red player is playing
  const [currentPlayer, setCurrentPlayer] = useState(0)

  const switchPlayer = () => {
    setCurrentPlayer((currentPlayer + 1) % 2);
  };

  const [playerNames, setPlayerNames] = useState<Array<string>>([]);

  const [ended, setEnded] = useState(false)

  const startGame = () => {
    // Set game as not ended
    setEnded(false);

    // Clear the board
    setCells(Array(cols).fill(null).map(() => Array(rows).fill(defaultColor)));

    // Reset last placed token
    setLastPlacedToken({ colIndex: -1, rowIndex: -1 });

    // Reset number of turns
    setTurns(0);

    // Go to play screen
    navigate("/connect4/play");
  }

  // Callback for when the players entered their names
  const onPlayerFormSubmit = (firstPlayerName: string, secondPlayerName: string) => {
    // Set player names
    setPlayerNames([capitalizeFirstLetter(firstPlayerName), capitalizeFirstLetter(secondPlayerName)]);
    startGame();
  }

  // Remember number of turns so we can declare a draw
  const [turns, setTurns] = useState(0);

  // Callback for a player playing at a specific position
  const play = (colIndex: number, rowIndex: number, playerColor: string) => {
    if (!ended) {

      setTurns(turns + 1);

      // Switch anyway so in the next game the player who lost will start
      switchPlayer();

      // Pre-build the next board so we can check for the win now
      const next = cells.map(col => [...col]); // deep copy
      next[colIndex][rowIndex] = playerColor;

      // Update state
      setCells(next);
      setLastPlacedToken({ colIndex, rowIndex });

      // Check whether this play wins the game or is a draw
      let win: boolean = checkWin(next, colIndex, rowIndex, playerColor);

      // Go to game over if it's a win or a draw 
      if (win || turns + 1 >= cols * rows) { // Use turns + 1 because state isn't updated yet
        // generate a simple unique id for this finished game
        const gameId = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
        const winnerName = playerNames[currentPlayer] || "";
        setLastGame({ id: gameId, win: win, winner: winnerName });
        setEnded(true);

        // Store the game history in local storage. 
        const history = localStorage.getItem("gameHistory");
        const players: { [color: string]: string } = {};
        players[playerNames[0]] = colors[0];
        players[playerNames[1]] = colors[1];
        const historyArray: Array<GameRecap> = history ? JSON.parse(history) : [];

        // Prevent games from being duplicated
        if (historyArray.some(e => e.gameId === gameId)) return;

        const gameInfo = {
          date: new Date().toLocaleString(),
          players: players,
          winnerName: win ? playerNames[currentPlayer] : "Draw",
          gameId: gameId
        };

        historyArray.push(gameInfo);
        localStorage.setItem("gameHistory", JSON.stringify(historyArray));
      }
    }
  }

  // Callback for canceling the game if player names are invalid
  const cancelAction = () => {
    navigate("/connect4/");
  }

  const displayHistoryAction = () => {
    navigate("/connect4/history");
  }

  return (
    <div className="flex flex-col relative justify-center items-center bg-component">

      <Routes>
        <Route path='/connect4/' element={
          <WelcomeScreen onSubmit={onPlayerFormSubmit} />
        }>
        </Route>
        <Route path='/connect4/play' element={(
          <>
            <Board
              cancelAction={cancelAction}
              placeAction={play}
              cells={cells}
              playerName={playerNames[currentPlayer]}
              playerColor={colors[currentPlayer]}
              playerColorStyles={playerColorStyles}
              defaultColor={defaultColor}
              lastPlacedToken={lastPlacedToken}
              ended={ended} />

            { /* Only display the game over popup if the game is ended */
            ended && <GameOver
              backHomeAction={cancelAction}
              playAgainAction={startGame}
              displayHistoryAction={displayHistoryAction}
              win={lastGame ? lastGame.win : false}
              winner={lastGame ? lastGame.winner : ""}
              winnerColor={colors[(currentPlayer + 1) % 2]}
              playerColorStyles={playerColorStyles}
            />}
          </>
        )}>
        </Route>
        <Route path='/connect4/history' element={
          <History
            playerColorStyles={playerColorStyles}
          />
        }></Route>
      </Routes>
    </div>
  )
}

function capitalizeFirstLetter(val: string) {
  return String(val).charAt(0).toUpperCase() + String(val).slice(1);
}

function checkWin(cells: Array<Array<string>>, colIndex: number, rowIndex: number, playerColor: string): boolean {
  // --- Check if the last placed token created a row of 4 tokens of the same color
  let count = 0;
  // Clamp values to prevent values outside the array
  const startCol = Math.max(0, colIndex - 3);
  const endCol = Math.min(cells.length - 1, colIndex + 3);
  // Check every possible row containing the last placed token (3 left to 3 right)
  for (let c = startCol; c <= endCol; c++) {
    if (cells[c][rowIndex] === playerColor) {
      count++;
      if (count === 4) {
        return true;
      }
    } else {
      count = 0;
    }
  }

  // --- Check if the last placed token created a column of 4 tokens of the same color
  count = 0;
  const startRow = Math.max(0, rowIndex - 3);
  const endRow = Math.min(cells[0].length - 1, rowIndex + 3);
  // Check every possible column containing the last placed token (3 under to 3 above)
  for (let r = startRow; r <= endRow; r++) {
    if (cells[colIndex][r] === playerColor) {
      count++;
      if (count === 4) {
        return true;
      }
    } else {
      count = 0;
    }
  }

  // --- Check if the last placed token created a top-left -> bottom-right diagonal of 4 tokens of the same color
  count = 0;
  // Check diagonals by offsetting from -3 to +3
  for (let offset = -3; offset <= 3; offset++) {
    // Offset column and row so it follows f(x) = x (y goes up with x)
    const c = colIndex + offset;
    const r = rowIndex + offset;
    // Check if the calculated position is valid
    if (c >= 0 && c < cells.length && r >= 0 && r < cells[0].length) {
      if (cells[c][r] === playerColor) {
        count++;
        if (count === 4) {
          return true;
        }
      } else {
        count = 0;
      }
    }
  }

  // --- Check if the last placed token created a bottom-left -> top-right diagonal of 4 tokens of the same color
  count = 0;
  // Check diagonals by offsetting from -3 to +3
  for (let offset = -3; offset <= 3; offset++) {
    // Offset column and row so it follows f(x) = -x (y goes down with x)
    const c = colIndex + offset;
    const r = rowIndex - offset;
    // Check if the calculated position is valid
    if (c >= 0 && c < cells.length && r >= 0 && r < cells[0].length) {
      if (cells[c][r] === playerColor) {
        count++;
        if (count === 4) {
          return true;
        }
      } else {
        count = 0;
      }
    }
  }

  return false;
}

export default App

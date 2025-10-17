import { useState } from "react";
import Board from "./components/Board";
import Square from "./components/Square";

// ---------- Main App Component ----------
function App() {
  const [history, setHistory] = useState([
    {
      squares: Array(9).fill(null),
      movePos: null,
    },
  ]);
  const [currentMove, setCurrentMove] = useState(0);
  const [isAsc, setIsAsc] = useState(true);
  const currentSquares = history[currentMove];

  // Handle a square click
  const handleClick = (i) => {
    const past = history.slice(0, currentMove + 1);
    // copy the squares array from the last history entry
    const squares = [...past[past.length - 1].squares];

    if (squares[i] != null || calculateWinner(squares) != null) return;

    squares[i] = currentMove % 2 === 0 ? "X" : "O";
    setHistory([...past, { squares, movePos: i }]);
    setCurrentMove(past.length);
  };

  // Jump to a previous move
  const jumpTo = (move) => {
    setCurrentMove(move);
  };

  const winner = calculateWinner(currentSquares.squares);
  let status;
  if (winner != null) status = `Winner: ${currentSquares.squares[winner[0]]}`;
  else if (currentSquares.squares.every((square) => square != null))
    status = "Draw!";
  else status = `Next player: ${currentMove % 2 === 0 ? "X" : "O"}`;

  // prepare ordered moves using history entries
  const moves = history.map((step, move) => ({ step, move }));
  const orderedMoves = isAsc ? moves : moves.slice().reverse();

  return (
    <div className="game">
      <div className="game-board">
        <div className="status">{status}</div>
        <Board
          squares={currentSquares.squares}
          handleClick={handleClick}
          winner={winner}
        />
      </div>
      <div className="game-info">
        <div style={{ marginBottom: 8 }}>
          <button onClick={() => setIsAsc(!isAsc)}>
            {isAsc ? "Show newest first" : "Show oldest first"}
          </button>
        </div>
        <ol>
          {orderedMoves.map(({ step, move }) => {
            const row = step.movePos != null ? Math.floor(step.movePos / 3) + 1 : null;
            const col = step.movePos != null ? (step.movePos % 3) + 1 : null;
            const desc = move
              ? `Go to move #${move} (${row}, ${col})`
              : "Go to game start";
            return (
              <li key={move}>
                {move === currentMove ? (
                  <span>{desc}</span>
                ) : (
                  <button onClick={() => jumpTo(move)}>{desc}</button>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

// ---------- Helper: Check winner ----------
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2], // rows
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6], // columns
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8], // diagonals
    [2, 4, 6],
  ];

  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c])
      return [a, b, c];
  }
  return null;
}

export default App;

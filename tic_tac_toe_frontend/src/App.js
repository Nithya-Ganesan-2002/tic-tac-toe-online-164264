import React, { useMemo, useState } from 'react';
import './App.css';

/**
 * Minimal Tic Tac Toe implementation.
 * - 3x3 board
 * - Two players (X and O) alternating turns
 * - Turn indicator above the board
 * - Winner/draw announcement
 * - Reset button below the board
 * - Light, minimalistic styling using given palette
 */

// Small presentational component for a square on the board.
function Square({ value, onClick, disabled, isWinning }) {
  return (
    <button
      className={`ttt-square ${isWinning ? 'ttt-square-win' : ''}`}
      onClick={onClick}
      disabled={disabled || Boolean(value)}
      aria-label={value ? `Cell occupied by ${value}` : 'Empty cell'}
    >
      {value}
    </button>
  );
}

// PUBLIC_INTERFACE
export default function App() {
  /** Board state: 9 cells, values 'X' | 'O' | null */
  const [squares, setSquares] = useState(Array(9).fill(null));
  /** Current player: 'X' starts */
  const [xIsNext, setXIsNext] = useState(true);

  // Compute winner and winning line with memoization for performance/readability.
  const { winner, winningLine } = useMemo(() => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (const [a, b, c] of lines) {
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], winningLine: [a, b, c] };
      }
    }
    return { winner: null, winningLine: [] };
  }, [squares]);

  const isBoardFull = useMemo(() => squares.every(Boolean), [squares]);
  const isDraw = !winner && isBoardFull;

  // PUBLIC_INTERFACE
  function handleSquareClick(index) {
    if (winner || squares[index]) return; // Ignore if game over or cell filled
    setSquares(prev => {
      const next = prev.slice();
      next[index] = xIsNext ? 'X' : 'O';
      return next;
    });
    setXIsNext(prev => !prev);
  }

  // PUBLIC_INTERFACE
  function resetGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  const statusText = winner
    ? `Winner: ${winner}`
    : isDraw
    ? 'It’s a draw!'
    : `Current Turn: ${xIsNext ? 'X' : 'O'}`;

  return (
    <div className="ttt-app">
      <div className="ttt-container">
        <h1 className="ttt-title">Tic Tac Toe</h1>
        <div
          className={`ttt-status ${winner ? 'ttt-status-win' : isDraw ? 'ttt-status-draw' : ''}`}
          role="status"
          aria-live="polite"
        >
          {statusText}
        </div>

        <div className="ttt-board" role="grid" aria-label="Tic Tac Toe Board">
          {squares.map((value, idx) => (
            <Square
              key={idx}
              value={value}
              onClick={() => handleSquareClick(idx)}
              disabled={Boolean(winner)}
              isWinning={winningLine.includes(idx)}
            />
          ))}
        </div>

        <button className="ttt-reset" onClick={resetGame} aria-label="Restart game">
          Restart
        </button>
      </div>
    </div>
  );
}

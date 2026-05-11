import { useState } from "react";

function Square({ value, onSquareClick }) {
  const xStyle =
    "text-cyan-400 hover:bg-cyan-400/20 hover:shadow-[0_0_16px_rgba(34,211,238,0.4)]";
  const oStyle =
    "text-rose-400 hover:bg-rose-400/20 hover:shadow-[0_0_16px_rgba(251,113,133,0.4)]";
  const emptyStyle = "hover:bg-white/10";

  const colorClass = value === "X" ? xStyle : value === "O" ? oStyle : emptyStyle;

  return (
    <button
      onClick={onSquareClick}
      className={`w-24 h-24 text-4xl font-extrabold rounded-2xl border border-white/10
        bg-white/5 backdrop-blur-sm transition-all duration-200 cursor-pointer
        flex items-center justify-center shadow-inner ${colorClass}`}
    >
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    if (calculateWinner(squares) || squares[i]) return;
    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);
  const isDraw = !winner && squares.every(Boolean);

  let statusText, statusStyle;
  if (winner) {
    statusText = `🏆 Player ${winner} wins!`;
    statusStyle =
      winner === "X"
        ? "bg-cyan-500/20 text-cyan-300 border-cyan-500/40"
        : "bg-rose-500/20 text-rose-300 border-rose-500/40";
  } else if (isDraw) {
    statusText = "🤝 It's a draw!";
    statusStyle = "bg-yellow-500/20 text-yellow-300 border-yellow-500/40";
  } else {
    statusText = `Next: ${xIsNext ? "X" : "O"}`;
    statusStyle = xIsNext
      ? "bg-cyan-500/10 text-cyan-200 border-cyan-500/30"
      : "bg-rose-500/10 text-rose-200 border-rose-500/30";
  }

  const grid = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
  ];

  return (
    <div className="flex flex-col items-center gap-5">
      <div
        className={`px-5 py-2 rounded-full border text-sm font-semibold tracking-wide ${statusStyle}`}
      >
        {statusText}
      </div>
      <div className="flex flex-col gap-3">
        {grid.map((row, ri) => (
          <div key={ri} className="flex gap-3">
            {row.map((idx) => (
              <Square
                key={idx}
                value={squares[idx]}
                onSquareClick={() => handleClick(idx)}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  function resetGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  const moves = history.map((_, move) => {
    const label = move === 0 ? "Game Start" : `Move #${move}`;
    const isActive = move === currentMove;
    return (
      <li key={move}>
        <button
          onClick={() => jumpTo(move)}
          className={`w-full text-left px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150
            ${
              isActive
                ? "bg-indigo-500/30 text-indigo-200 border border-indigo-400/40"
                : "text-slate-400 hover:bg-white/10 hover:text-slate-200 border border-transparent"
            }`}
        >
          {isActive ? `▶ ${label}` : label}
        </button>
      </li>
    );
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-6">
      <div className="flex flex-col items-center gap-8 w-full max-w-3xl">
        {/* Title */}
        <div className="text-center">
          <h1 className="text-5xl font-black tracking-tight bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Tic‑Tac‑Toe
          </h1>
          <p className="text-slate-400 mt-1 text-sm">A classic — now with style</p>
        </div>

        {/* Main card */}
        <div className="flex flex-col md:flex-row gap-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 shadow-2xl w-full">
          {/* Board */}
          <div className="flex flex-col items-center gap-6 flex-1">
            <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
            <button
              onClick={resetGame}
              className="mt-2 px-6 py-2 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-colors duration-200 shadow-lg hover:shadow-indigo-500/30"
            >
              New Game
            </button>
          </div>

          {/* History */}
          <div className="md:w-44 flex flex-col gap-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              History
            </h2>
            <ol className="flex flex-col gap-1.5">{moves}</ol>
          </div>
        </div>
      </div>
    </div>
  );
}

function calculateWinner(squares) {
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
      return squares[a];
    }
  }
  return null;
}

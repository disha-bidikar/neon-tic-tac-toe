import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [isCpuMode, setIsCpuMode] = useState(false);

  const winnerInfo = calculateWinner(board);
  const winner = winnerInfo ? winnerInfo.player : null;
  const isTie = !winner && board.every(square => square !== null);

  useEffect(() => {
    if (isCpuMode && !isXNext && !winner && !isTie) {
      const timer = setTimeout(() => {
        const cpuMove = getBestMove(board);
        if (cpuMove !== null) handleMove(cpuMove);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isXNext, isCpuMode, board, winner, isTie]);

  const handleMove = (i) => {
    if (board[i] || winner || isTie) return;
    const newBoard = board.slice();
    newBoard[i] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <div className="app-container">
      {(winner || isTie) && (
        <div className="overlay">
          <div className="modal">
            <h2>{winner ? `PLAYER ${winner} WINS!` : "IT'S A DRAW!"}</h2>
            <button className="play-again-btn" onClick={resetGame}>Play Again</button>
          </div>
        </div>
      )}

      <div className="game-header">
        <h1>NEON<span>TOE</span></h1>
        <div className="controls">
          <button onClick={() => { setIsCpuMode(!isCpuMode); resetGame(); }}>
            {isCpuMode ? '🤖 VS COMPUTER' : '👥 MULTIPLAYER'}
          </button>
          <button onClick={resetGame} className="reset-btn">RESET</button>
        </div>
        <div className="status">
          <p>{!winner && !isTie ? `NEXT TURN: ${isXNext ? 'X' : 'O'}` : 'GAME OVER'}</p>
        </div>
      </div>

      <div className="board">
        {board.map((val, i) => (
          <div 
            key={i} 
            className={`square ${val} ${winnerInfo?.line.includes(i) ? 'winning-line' : ''}`} 
            onClick={() => handleMove(i)}
          >
            {val}
          </div>
        ))}
      </div>
    </div>
  );
}

function getBestMove(board) {
  const empty = board.map((v, i) => v === null ? i : null).filter(v => v !== null);
  for (let p of ['O', 'X']) {
    for (let i of empty) {
      const b = [...board]; b[i] = p;
      if (calculateWinner(b)) return i;
    }
  }
  return empty.includes(4) ? 4 : empty[Math.floor(Math.random() * empty.length)];
}

function calculateWinner(sq) {
  const lines = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  for (let [a, b, c] of lines) {
    if (sq[a] && sq[a] === sq[b] && sq[a] === sq[c]) return { player: sq[a], line: [a, b, c] };
  }
  return null;
}

export default App;
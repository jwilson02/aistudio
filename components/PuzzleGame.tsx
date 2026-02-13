import React, { useState, useEffect } from 'react';
import { RefreshIcon } from './icons';

interface PuzzleGameProps {
  imageUrl: string;
  onBack: () => void;
}

const GRID_SIZE = 3;

export const PuzzleGame: React.FC<PuzzleGameProps> = ({ imageUrl, onBack }) => {
  const [pieces, setPieces] = useState<number[]>([]); // Array of piece IDs
  const [selectedPieceIndex, setSelectedPieceIndex] = useState<number | null>(null);
  const [isSolved, setIsSolved] = useState(false);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    startNewGame();
  }, [imageUrl]);

  const startNewGame = () => {
    const newPieces = Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => i);
    shufflePieces(newPieces);
    setPieces(newPieces);
    setIsSolved(false);
    setMoves(0);
    setSelectedPieceIndex(null);
  };

  const shufflePieces = (array: number[]) => {
    // Fisher-Yates shuffle
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    // Ensure it's not solved by chance (unlikely but possible)
    if (isSolvedCheck(array)) {
      shufflePieces(array);
    }
  };

  const isSolvedCheck = (currentPieces: number[]) => {
    for (let i = 0; i < currentPieces.length; i++) {
      if (currentPieces[i] !== i) return false;
    }
    return true;
  };

  const handlePieceClick = (index: number) => {
    if (isSolved) return;

    if (selectedPieceIndex === null) {
      setSelectedPieceIndex(index);
    } else {
      if (selectedPieceIndex !== index) {
        // Swap
        const newPieces = [...pieces];
        [newPieces[selectedPieceIndex], newPieces[index]] = [newPieces[index], newPieces[selectedPieceIndex]];
        setPieces(newPieces);
        setMoves(prev => prev + 1);

        if (isSolvedCheck(newPieces)) {
          setIsSolved(true);
        }
      }
      setSelectedPieceIndex(null);
    }
  };

  const getBackgroundPosition = (index: number) => {
    const row = Math.floor(index / GRID_SIZE);
    const col = index % GRID_SIZE;
    const x = (col / (GRID_SIZE - 1)) * 100;
    const y = (row / (GRID_SIZE - 1)) * 100;
    return `${x}% ${y}%`;
  };

  return (
    <div className="w-full max-w-4xl flex flex-col items-center space-y-6 animate-fade-in">
      <div className="flex justify-between w-full items-center mb-4">
        <button
          onClick={onBack}
          className="text-gray-400 hover:text-white transition-colors flex items-center"
        >
          ← Back to Results
        </button>
        <div className="text-xl font-bold text-cyan-400">
            {isSolved ? "Puzzle Solved!" : `Moves: ${moves}`}
        </div>
      </div>

      <div
        className="grid gap-1 bg-gray-800 p-2 rounded-lg border border-gray-700 shadow-2xl"
        style={{
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          aspectRatio: '1 / 1',
          width: '100%',
          maxWidth: '500px'
        }}
      >
        {pieces.map((pieceId, index) => (
          <div
            key={index}
            onClick={() => handlePieceClick(index)}
            className={`
              relative cursor-pointer overflow-hidden rounded-sm transition-all duration-200
              ${selectedPieceIndex === index ? 'ring-2 ring-cyan-500 scale-95 opacity-80' : 'hover:opacity-90'}
              ${isSolved ? 'cursor-default' : ''}
            `}
            style={{
              backgroundImage: `url(${imageUrl})`,
              backgroundSize: `${GRID_SIZE * 100}% ${GRID_SIZE * 100}%`,
              backgroundPosition: getBackgroundPosition(pieceId),
              aspectRatio: '1 / 1'
            }}
          />
        ))}
      </div>

      {isSolved && (
        <div className="flex flex-col items-center space-y-4 animate-bounce-in">
          <h3 className="text-2xl font-bold text-green-400">Congratulations!</h3>
          <button
            onClick={startNewGame}
            className="flex items-center px-6 py-3 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg font-medium transition-colors"
          >
            <RefreshIcon className="w-5 h-5 mr-2" />
            Play Again
          </button>
        </div>
      )}

      {!isSolved && (
         <button
            onClick={startNewGame}
            className="text-sm text-gray-500 hover:text-gray-300 underline"
          >
            Shuffle Board
          </button>
      )}
    </div>
  );
};

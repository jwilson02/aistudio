import React from 'react';
import Viewport from './Viewport';
import VerbGrid from './VerbGrid';
import Inventory from './Inventory';
import SentenceLine from './SentenceLine';

const GameScreen: React.FC = () => {
  return (
    <div className="game-screen" style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: '#000',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden'
    }}>
      {/* Top: Viewport */}
      <div style={{ flex: '1', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#222' }}>
        <Viewport />
      </div>

      {/* Middle: Sentence Line */}
      <SentenceLine />

      {/* Bottom: Verbs & Inventory */}
      <div style={{
        height: '25vh', // Proportional height
        minHeight: '200px',
        display: 'flex',
        backgroundColor: '#000'
      }}>
        <div style={{ width: '50%', borderRight: '4px solid #00AA00', boxSizing: 'border-box' }}>
            <VerbGrid />
        </div>
        <div style={{ width: '50%', boxSizing: 'border-box' }}>
            <Inventory />
        </div>
      </div>
    </div>
  );
};

export default GameScreen;

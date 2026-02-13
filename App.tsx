import React, { useEffect } from 'react';
import { GameProvider } from './src/engine/GameContext';
import GameScreen from './src/components/GameScreen';
import { INITIAL_STATE, registerScripts } from './src/game/demo_data';
import './index.css';

function App() {
  useEffect(() => {
    registerScripts();
  }, []);

  return (
    <GameProvider initialState={INITIAL_STATE}>
      <GameScreen />
    </GameProvider>
  );
}

export default App;

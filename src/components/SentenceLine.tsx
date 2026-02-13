import React from 'react';
import { useGame } from '../engine/GameContext';

const SentenceLine: React.FC = () => {
    const { state } = useGame();

    return (
        <div style={{
            width: '100%',
            height: '40px',
            backgroundColor: '#000',
            color: '#00AA00', // SCUMM Green
            fontFamily: 'Courier New, Courier, monospace',
            textAlign: 'center',
            fontSize: '1.2rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderBottom: '2px solid #00AA00'
        }}>
            {state.sentence}
        </div>
    );
};

export default SentenceLine;

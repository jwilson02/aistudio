import React from 'react';
import { useGame } from '../engine/GameContext';
import { Verb } from '../engine/types';

const VerbGrid: React.FC = () => {
    const { state, dispatch } = useGame();

    const verbs = [
        Verb.GIVE, Verb.PICK_UP, Verb.USE,
        Verb.OPEN, Verb.LOOK_AT, Verb.PUSH,
        Verb.CLOSE, Verb.TALK_TO, Verb.PULL
    ];

    const handleVerbClick = (verb: Verb) => {
        dispatch({ type: 'SET_VERB', verb });
    };

    return (
        <div className="verb-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '10px',
            padding: '10px',
            backgroundColor: '#000',
            fontFamily: 'Courier New, Courier, monospace',
            color: '#0f0',
            width: '100%',
            height: '100%',
            boxSizing: 'border-box'
        }}>
            {verbs.map(verb => (
                <button
                    key={verb}
                    onClick={() => handleVerbClick(verb)}
                    style={{
                        backgroundColor: state.selectedVerb === verb ? '#00AA00' : 'transparent', // classic SCUMM green
                        color: state.selectedVerb === verb ? 'black' : '#00AA00',
                        border: 'none',
                        fontSize: '1.2rem',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        textAlign: 'left',
                        padding: '10px',
                        textTransform: 'uppercase'
                    }}
                >
                    {verb}
                </button>
            ))}
        </div>
    );
};

export default VerbGrid;

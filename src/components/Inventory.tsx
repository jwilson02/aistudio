import React from 'react';
import { useGame } from '../engine/GameContext';

const Inventory: React.FC = () => {
    const { state, dispatch } = useGame();
    const player = state.actors[state.playerId];

    if (!player) return null;

    const handleItemClick = (itemId: string) => {
        dispatch({ type: 'SELECT_ITEM', itemId });
    };

    return (
        <div className="inventory" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '10px',
            padding: '10px',
            backgroundColor: '#000',
            border: 'none',
            fontFamily: 'Courier New, Courier, monospace',
            color: '#00AA00',
            height: '100%',
            overflowY: 'auto',
            width: '100%',
            boxSizing: 'border-box'
        }}>
            {player.inventory.map(itemId => {
                const item = state.items[itemId];
                return (
                    <div
                        key={itemId}
                        onClick={() => handleItemClick(itemId)}
                        style={{
                            cursor: 'pointer',
                            color: state.selectedItem === itemId ? '#fff' : '#00AA00',
                            fontWeight: 'bold',
                            textTransform: 'uppercase',
                            fontSize: '1.2rem'
                        }}
                    >
                        {item ? item.name : itemId}
                    </div>
                );
            })}
        </div>
    );
};

export default Inventory;

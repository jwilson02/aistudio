import React from 'react';
import { useGame } from '../engine/GameContext';
import { Verb } from '../engine/types';

// We need to import logic but logic imports types...
// Ideally we should inject the logic handler or keep it simple.
// I'll implement a local handler that calls the global registry.
import { INTERACTIONS } from '../engine/logic';

const Viewport: React.FC = () => {
  const { state, dispatch } = useGame();
  const room = state.rooms[state.currentRoomId];

  if (!room) return <div style={{ color: 'white', padding: 20 }}>Loading Room...</div>;

  const handleObjectClick = (e: React.MouseEvent, objectId: string) => {
    e.stopPropagation();

    // Interaction Logic
    const verb = state.selectedVerb;

    // If Walk, just move to it
    if (verb === Verb.WALK_TO) {
        const obj = room.objects.find(o => o.id === objectId);
        if (obj) {
             // Calculate center or interaction point
             const targetX = obj.interactionPoint ? obj.interactionPoint.x : obj.x;
             const targetY = obj.interactionPoint ? obj.interactionPoint.y : obj.y + obj.height;

             dispatch({ type: 'MOVE_ACTOR', actorId: state.playerId, position: { x: targetX, y: targetY } });
        }
        return;
    }

    // Check for "Use Item on Object"
    // If verb is USE and we have a selected item, we might need to handle it differently
    // For now, let's assume the script handles checking state.selectedItem

    // Find script
    const roomInteractions = INTERACTIONS[state.currentRoomId];
    if (roomInteractions && roomInteractions[objectId] && roomInteractions[objectId][verb]) {
        // Execute script
        roomInteractions[objectId][verb]({ state, dispatch });
    } else {
        // Default
        const obj = room.objects.find(o => o.id === objectId);
        const objName = obj?.name || objectId;

        let msg = `I can't ${verb} the ${objName}.`;
        if (verb === Verb.LOOK_AT) msg = `It is a ${objName}.`;
        if (verb === Verb.PICK_UP) msg = `I don't need the ${objName}.`;

        dispatch({ type: 'SET_SENTENCE', sentence: msg });

        // Reset sentence after delay
        setTimeout(() => dispatch({ type: 'SET_SENTENCE', sentence: '' }), 2000);
    }

    // Reset verb to Walk after action?
    // SCUMM usually keeps it unless it's a "Use item" which resets after use.
    // For simplicity, let's reset to WALK_TO.
    // dispatch({ type: 'SET_VERB', verb: Verb.WALK_TO });
  };

  const handleBackgroundClick = (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      dispatch({ type: 'MOVE_ACTOR', actorId: state.playerId, position: { x, y } });
      dispatch({ type: 'SET_VERB', verb: Verb.WALK_TO });
  };

  // Calculate scaling if needed, but for now fixed size
  const scale = 1;

  return (
    <div
      className="viewport"
      style={{
        position: 'relative',
        width: room.width * scale,
        height: room.height * scale,
        backgroundColor: room.background.startsWith('#') ? room.background : 'black',
        backgroundImage: room.background.startsWith('http') ? `url(${room.background})` : 'none',
        backgroundSize: 'cover',
        overflow: 'hidden',
        border: '4px solid #444',
        margin: '0 auto'
      }}
      onClick={handleBackgroundClick}
    >
      {/* Objects */}
      {room.objects.map(obj => (
        obj.visible && (
          <div
            key={obj.id}
            className="game-object"
            style={{
              position: 'absolute',
              left: obj.x * scale,
              top: obj.y * scale,
              width: obj.width * scale,
              height: obj.height * scale,
              backgroundColor: obj.color || 'rgba(255, 0, 0, 0.2)', // Debug semi-transparent
              cursor: 'pointer',
              zIndex: 10
            }}
            onClick={(e) => handleObjectClick(e, obj.id)}
            title={obj.name}
          />
        )
      ))}

      {/* Actors */}
      {Object.values(state.actors).map(actor => (
          actor.room === room.id && (
            <div
                key={actor.id}
                className="game-actor"
                style={{
                    position: 'absolute',
                    left: actor.position.x * scale - 20, // Centered horizontally
                    top: actor.position.y * scale - 80, // Anchored at feet
                    width: 40 * scale,
                    height: 80 * scale,
                    backgroundColor: actor.color,
                    transition: 'left 0.5s linear, top 0.5s linear',
                    pointerEvents: 'none',
                    zIndex: 20
                }}
            >
                {/* Name tag */}
                <div style={{
                    position: 'absolute',
                    top: -20,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    color: actor.color,
                    fontSize: '12px',
                    fontWeight: 'bold',
                    textShadow: '1px 1px 0 #000'
                }}>
                    {actor.name}
                </div>
            </div>
          )
      ))}
    </div>
  );
};

export default Viewport;

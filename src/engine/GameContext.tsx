import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { GameState, Verb, Position } from './types';

// Actions
export type Action =
  | { type: 'SET_VERB'; verb: Verb }
  | { type: 'SELECT_ITEM'; itemId: string }
  | { type: 'MOVE_ACTOR'; actorId: string; position: Position }
  | { type: 'CHANGE_ROOM'; roomId: string }
  | { type: 'ADD_ITEM'; actorId: string; itemId: string }
  | { type: 'REMOVE_ITEM'; actorId: string; itemId: string }
  | { type: 'REMOVE_OBJECT_FROM_ROOM'; roomId: string; objectId: string }
  | { type: 'UPDATE_OBJECT'; roomId: string; objectId: string; updates: any }
  | { type: 'SET_FLAG'; key: string; value: boolean }
  | { type: 'SET_SENTENCE'; sentence: string }
  | { type: 'RESET_ACTION' };

const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

function gameReducer(state: GameState, action: Action): GameState {
  switch (action.type) {
    case 'SET_VERB':
      return {
        ...state,
        selectedVerb: action.verb,
        selectedItem: null,
        sentence: action.verb === Verb.WALK_TO ? 'Walk to' : action.verb
      };
    case 'SELECT_ITEM':
      // Basic sentence construction
      const itemName = state.items[action.itemId]?.name || action.itemId;
      let newSentence = state.sentence;

      if (state.selectedVerb === Verb.WALK_TO) {
          // If default walk, clicking item implies "Use" or "Look at" maybe?
          // For now, let's switch to Look at if clicking inventory item without verb?
          // Classic SCUMM: clicking inventory item with no verb usually does nothing or "Use item"
          // Let's assume we selected a verb first.
           newSentence = `${itemName}`;
      } else {
          // "Use Key"
          newSentence = `${state.selectedVerb} ${itemName}`;
      }

      return {
          ...state,
          selectedItem: action.itemId,
          sentence: newSentence
      };

    case 'MOVE_ACTOR':
      return {
        ...state,
        actors: {
          ...state.actors,
          [action.actorId]: { ...state.actors[action.actorId], position: action.position }
        }
      };
    case 'CHANGE_ROOM':
        return { ...state, currentRoomId: action.roomId };
    case 'ADD_ITEM':
        return {
            ...state,
            actors: {
                ...state.actors,
                [action.actorId]: {
                    ...state.actors[action.actorId],
                    inventory: [...state.actors[action.actorId].inventory, action.itemId]
                }
            }
        };
    case 'REMOVE_ITEM':
        return {
            ...state,
            actors: {
                ...state.actors,
                [action.actorId]: {
                    ...state.actors[action.actorId],
                    inventory: state.actors[action.actorId].inventory.filter(id => id !== action.itemId)
                }
            }
        };
    case 'REMOVE_OBJECT_FROM_ROOM':
        const room = state.rooms[action.roomId];
        if (!room) return state;
        return {
            ...state,
            rooms: {
                ...state.rooms,
                [action.roomId]: {
                    ...room,
                    objects: room.objects.filter(obj => obj.id !== action.objectId)
                }
            }
        };
    case 'UPDATE_OBJECT':
        const roomToUpdate = state.rooms[action.roomId];
        if (!roomToUpdate) return state;
        return {
            ...state,
            rooms: {
                ...state.rooms,
                [action.roomId]: {
                    ...roomToUpdate,
                    objects: roomToUpdate.objects.map(obj =>
                        obj.id === action.objectId ? { ...obj, ...action.updates } : obj
                    )
                }
            }
        };
    case 'SET_FLAG':
        return {
            ...state,
            flags: { ...state.flags, [action.key]: action.value }
        };
    case 'SET_SENTENCE':
        return { ...state, sentence: action.sentence };
    case 'RESET_ACTION':
        return { ...state, selectedVerb: Verb.WALK_TO, selectedItem: null, sentence: '' };
    default:
      return state;
  }
}

export const GameProvider = ({ children, initialState }: { children: ReactNode, initialState: GameState }) => {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};

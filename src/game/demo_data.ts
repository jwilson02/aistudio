import { GameState, Verb } from '../engine/types';
import { registerInteraction } from '../engine/logic';

// --- Assets (Placeholders) ---
const ROOM_FRONT_BG = 'https://placehold.co/800x600/111111/333333/png?text=Front+of+Mansion';
const ROOM_HALL_BG = 'https://placehold.co/800x600/111111/333333/png?text=Main+Hallway';

// --- Initial State ---
export const INITIAL_STATE: GameState = {
  currentRoomId: 'front_house',
  actors: {
      'dave': {
          id: 'dave',
          name: 'Dave',
          position: { x: 400, y: 500 },
          color: '#3366cc',
          inventory: [],
          room: 'front_house'
      }
  },
  items: {
      'key': { id: 'key', name: 'Silver Key' },
      'chainsaw': { id: 'chainsaw', name: 'Chainsaw' }
  },
  rooms: {
      'front_house': {
          id: 'front_house',
          name: 'Front of House',
          background: ROOM_FRONT_BG,
          width: 800,
          height: 600,
          objects: [
              {
                  id: 'doormat',
                  name: 'Doormat',
                  x: 350, y: 520, width: 100, height: 30,
                  color: '#8B4513',
                  visible: true
              },
              {
                  id: 'front_door',
                  name: 'Front Door',
                  x: 350, y: 300, width: 100, height: 200,
                  color: '#555555',
                  visible: true,
                  interactionPoint: { x: 400, y: 500 }
              },
              {
                  id: 'key_obj',
                  name: 'Silver Key',
                  x: 390, y: 530, width: 20, height: 10,
                  color: 'silver',
                  visible: false // Hidden initially
              },
              {
                  id: 'sign',
                  name: 'Warning Sign',
                  x: 100, y: 400, width: 60, height: 60,
                  color: '#ffffff',
                  visible: true
              }
          ]
      },
      'hallway': {
          id: 'hallway',
          name: 'Main Hallway',
          background: ROOM_HALL_BG,
          width: 800,
          height: 600,
          objects: [
              {
                  id: 'door_to_front',
                  name: 'Front Door',
                  x: 350, y: 500, width: 100, height: 100,
                  color: '#555555',
                  visible: true
              }
          ]
      }
  },
  flags: {
      'door_locked': true,
      'mat_moved': false
  },
  selectedVerb: Verb.WALK_TO,
  selectedItem: null,
  sentence: '',
  playerId: 'dave'
};

// --- Scripts ---
export function registerScripts() {

    // Front House - Doormat
    registerInteraction('front_house', 'doormat', Verb.PULL, (ctx) => {
        if (!ctx.state.flags['mat_moved']) {
            ctx.dispatch({ type: 'SET_SENTENCE', sentence: 'I pulled the mat.' });
            ctx.dispatch({ type: 'SET_FLAG', key: 'mat_moved', value: true });

            // Move Mat visually
            ctx.dispatch({
                type: 'UPDATE_OBJECT',
                roomId: 'front_house',
                objectId: 'doormat',
                updates: { x: 460 }
            });

            // Reveal Key
            ctx.dispatch({
                type: 'UPDATE_OBJECT',
                roomId: 'front_house',
                objectId: 'key_obj',
                updates: { visible: true }
            });

             setTimeout(() => {
                 ctx.dispatch({ type: 'SET_SENTENCE', sentence: 'There is a key underneath!' });
             }, 1000);
        } else {
             ctx.dispatch({ type: 'SET_SENTENCE', sentence: 'I already moved it.' });
        }
    });

    registerInteraction('front_house', 'doormat', Verb.LOOK_AT, (ctx) => {
         ctx.dispatch({ type: 'SET_SENTENCE', sentence: 'It says "Welcome".' });
    });

    // Front House - Front Door
    registerInteraction('front_house', 'front_door', Verb.OPEN, (ctx) => {
        if (ctx.state.flags['door_locked']) {
            ctx.dispatch({ type: 'SET_SENTENCE', sentence: 'It is locked.' });
        } else {
            ctx.dispatch({ type: 'SET_SENTENCE', sentence: 'Opening...' });

            // Visual feedback (open door color)
             ctx.dispatch({
                type: 'UPDATE_OBJECT',
                roomId: 'front_house',
                objectId: 'front_door',
                updates: { color: '#000000' }
            });

            setTimeout(() => {
                ctx.dispatch({ type: 'CHANGE_ROOM', roomId: 'hallway' });
                ctx.dispatch({ type: 'MOVE_ACTOR', actorId: 'dave', position: { x: 400, y: 400 } });
            }, 1000);
        }
    });

    registerInteraction('front_house', 'front_door', Verb.USE, (ctx) => {
        if (ctx.state.selectedItem === 'key') {
             ctx.dispatch({ type: 'SET_SENTENCE', sentence: 'I unlocked the door.' });
             ctx.dispatch({ type: 'SET_FLAG', key: 'door_locked', value: false });
        } else {
             ctx.dispatch({ type: 'SET_SENTENCE', sentence: 'That does not work.' });
        }
    });

    // Front House - Key
    registerInteraction('front_house', 'key_obj', Verb.PICK_UP, (ctx) => {
         ctx.dispatch({ type: 'ADD_ITEM', actorId: 'dave', itemId: 'key' });
         ctx.dispatch({ type: 'REMOVE_OBJECT_FROM_ROOM', roomId: 'front_house', objectId: 'key_obj' });
         ctx.dispatch({ type: 'SET_SENTENCE', sentence: 'I picked up the key.' });
    });

    // Front House - Sign
    registerInteraction('front_house', 'sign', Verb.LOOK_AT, (ctx) => {
         ctx.dispatch({ type: 'SET_SENTENCE', sentence: 'It reads: "Beware of Edna".' });
    });

    // Hallway - Door to Front
    registerInteraction('hallway', 'door_to_front', Verb.OPEN, (ctx) => {
        ctx.dispatch({ type: 'CHANGE_ROOM', roomId: 'front_house' });
        ctx.dispatch({ type: 'MOVE_ACTOR', actorId: 'dave', position: { x: 400, y: 500 } });
    });
}

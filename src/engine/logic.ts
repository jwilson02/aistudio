import { GameState, Verb } from './types';

// We need to type the dispatch function, but importing Action creates a circular dependency if Action imports types.
// So let's just use any for dispatch here or redefine a minimal interface.
interface Dispatcher {
    (action: any): void;
}

export interface ScriptContext {
    state: GameState;
    dispatch: Dispatcher;
}

export type Script = (ctx: ScriptContext) => void;

// Map of [RoomID][ObjectId][Verb] -> Script
export const INTERACTIONS: Record<string, Record<string, Record<string, Script>>> = {};

export function registerInteraction(roomId: string, objectId: string, verb: Verb, script: Script) {
    if (!INTERACTIONS[roomId]) INTERACTIONS[roomId] = {};
    if (!INTERACTIONS[roomId][objectId]) INTERACTIONS[roomId][objectId] = {};
    INTERACTIONS[roomId][objectId][verb] = script;
}

export function handleInteraction(ctx: ScriptContext, roomId: string, objectId: string, verb: Verb) {
    const roomInteractions = INTERACTIONS[roomId];

    // Check specific interaction
    if (roomInteractions && roomInteractions[objectId] && roomInteractions[objectId][verb]) {
        roomInteractions[objectId][verb](ctx);
        return;
    }

    // Default responses
    console.log(`No interaction defined for ${verb} on ${objectId} in ${roomId}`);
    if (verb === Verb.LOOK_AT) {
        // Try to find object name
        const objName = ctx.state.rooms[roomId]?.objects.find(o => o.id === objectId)?.name || objectId;
        ctx.dispatch({ type: 'SET_SENTENCE', sentence: `It's a ${objName}.` });
    } else if (verb === Verb.PICK_UP) {
        ctx.dispatch({ type: 'SET_SENTENCE', sentence: `I can't pick that up.` });
    } else {
         ctx.dispatch({ type: 'SET_SENTENCE', sentence: `I can't do that.` });
    }

    // Reset after a delay
    setTimeout(() => {
        ctx.dispatch({ type: 'RESET_ACTION' });
    }, 2000);
}

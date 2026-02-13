export enum Verb {
  GIVE = 'Give',
  PICK_UP = 'Pick up',
  USE = 'Use',
  OPEN = 'Open',
  LOOK_AT = 'Look at',
  PUSH = 'Push',
  CLOSE = 'Close',
  TALK_TO = 'Talk to',
  PULL = 'Pull',
  WALK_TO = 'Walk to', // Implicit default
}

export interface Position {
  x: number;
  y: number;
}

export interface Actor {
  id: string;
  name: string;
  position: Position;
  color: string;
  inventory: string[]; // Item IDs
  room: string; // Room ID
}

export interface GameObject {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  color?: string; // Placeholder color
  visible: boolean;
  interactionPoint?: Position; // Where the actor walks to
}

export interface Room {
  id: string;
  name: string;
  background: string; // Color or image URL
  width: number;
  height: number;
  objects: GameObject[];
  walkableArea?: { x: number, y: number, width: number, height: number }[]; // Simplified
}

export interface Item {
  id: string;
  name: string;
}

export interface GameState {
  currentRoomId: string;
  actors: Record<string, Actor>;
  items: Record<string, Item>;
  rooms: Record<string, Room>;
  flags: Record<string, boolean>; // Game flags (e.g. door_unlocked)
  selectedVerb: Verb;
  selectedItem: string | null; // Item from inventory selected for use
  sentence: string; // constructed sentence for display
  playerId: string;
}

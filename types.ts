
export enum AppState {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  RESULT = 'RESULT',
  PUZZLE = 'PUZZLE',
}

export interface GeneratedAssets {
  images: string[];
  stlContent: string;
}

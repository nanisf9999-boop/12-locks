
export enum LockStatus {
  LOCKED = 'LOCKED',
  UNLOCKED = 'UNLOCKED'
}

export type PuzzleType = 
  | 'SIMPLE_CLICK'
  | 'COLOR_SEQUENCE'
  | 'MATH_RIDDLE'
  | 'PATTERN_GRID'
  | 'SLIDER_SYNC'
  | 'AI_RIDDLE'
  | 'MEMORY_PATH'
  | 'TOGGLE_LOGIC'
  | 'HIDDEN_OBJECT'
  | 'COMBINATION_DIAL'
  | 'SHAPE_FIT'
  | 'REACTION_TIME';

export interface Lock {
  id: number;
  type: PuzzleType;
  status: LockStatus;
  title: string;
  hint: string;
}

export interface GameState {
  locks: Lock[];
  inventory: string[];
  isGameWon: boolean;
  selectedLockId: number | null;
}

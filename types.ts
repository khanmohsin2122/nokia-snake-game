
export interface Position {
  x: number;
  y: number;
}

export enum Direction {
  UP,
  DOWN,
  LEFT,
  RIGHT,
}

export interface GameState {
  snake: Position[];
  food: Position;
  direction: Direction;
  isGameOver: boolean;
  score: number;
  speed: number | null;
}

export enum MessageAuthor {
    USER = 'user',
    AI = 'ai',
}

export interface Message {
    author: MessageAuthor;
    text: string;
    isLoading?: boolean;
}

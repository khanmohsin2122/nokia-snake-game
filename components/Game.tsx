
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Position, Direction, GameState } from '../types';
import { GRID_SIZE, INITIAL_SPEED_MS, MIN_SPEED_MS, SPEED_INCREMENT } from '../constants';
import { UpArrow, DownArrow, LeftArrow, RightArrow } from './icons/ArrowIcons';

const getRandomPosition = (snake: Position[] = []): Position => {
  let position: Position;
  do {
    position = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (snake.some(segment => segment.x === position.x && segment.y === position.y));
  return position;
};

const Game: React.FC = () => {
  const initialState = (): GameState => ({
    snake: [{ x: 10, y: 10 }],
    food: getRandomPosition([{ x: 10, y: 10 }]),
    direction: Direction.RIGHT,
    isGameOver: false,
    score: 0,
    speed: INITIAL_SPEED_MS,
  });

  const [gameState, setGameState] = useState<GameState>(initialState());
  const directionRef = useRef<Direction>(gameState.direction);
  const gameLoopRef = useRef<number | null>(null);

  const resetGame = () => {
    if(gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
    }
    directionRef.current = Direction.RIGHT;
    setGameState(initialState());
  };
  
  const changeDirection = (newDirection: Direction) => {
    const currentDirection = directionRef.current;
    const isOpposite = (dir1: Direction, dir2: Direction) => (
        (dir1 === Direction.UP && dir2 === Direction.DOWN) ||
        (dir1 === Direction.DOWN && dir2 === Direction.UP) ||
        (dir1 === Direction.LEFT && dir2 === Direction.RIGHT) ||
        (dir1 === Direction.RIGHT && dir2 === Direction.LEFT)
    );

    if (!isOpposite(currentDirection, newDirection)) {
      directionRef.current = newDirection;
    }
  };


  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const keyMap: { [key: string]: Direction } = {
      ArrowUp: Direction.UP, w: Direction.UP,
      ArrowDown: Direction.DOWN, s: Direction.DOWN,
      ArrowLeft: Direction.LEFT, a: Direction.LEFT,
      ArrowRight: Direction.RIGHT, d: Direction.RIGHT,
    };

    if (e.key in keyMap) {
      e.preventDefault();
      if (!gameState.isGameOver) {
          changeDirection(keyMap[e.key]);
      }
    } else if ((e.key === ' ' || e.key === 'Enter') && gameState.isGameOver) {
      e.preventDefault();
      resetGame();
    }
  }, [gameState.isGameOver]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  useEffect(() => {
    if (gameState.isGameOver || gameState.speed === null) {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
      return;
    }

    gameLoopRef.current = window.setInterval(() => {
      setGameState(prev => {
        const newSnake = [...prev.snake];
        const head = { ...newSnake[0] };
        
        const currentDirection = directionRef.current;

        switch (currentDirection) {
          case Direction.UP: head.y -= 1; break;
          case Direction.DOWN: head.y += 1; break;
          case Direction.LEFT: head.x -= 1; break;
          case Direction.RIGHT: head.x += 1; break;
        }

        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE || newSnake.some(seg => seg.x === head.x && seg.y === head.y)) {
          return { ...prev, isGameOver: true };
        }
        
        newSnake.unshift(head);
        
        let newFood = prev.food;
        let newScore = prev.score;
        let newSpeed = prev.speed;

        if (head.x === prev.food.x && head.y === prev.food.y) {
            newFood = getRandomPosition(newSnake);
            newScore++;
            newSpeed = Math.max(MIN_SPEED_MS, INITIAL_SPEED_MS - newScore * SPEED_INCREMENT);
        } else {
            newSnake.pop();
        }

        return {
          ...prev,
          snake: newSnake,
          food: newFood,
          score: newScore,
          speed: newSpeed,
          direction: currentDirection
        };
      });
    }, gameState.speed);

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [gameState.isGameOver, gameState.speed]);

  const renderGrid = () => {
    return Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => {
        const x = i % GRID_SIZE;
        const y = Math.floor(i / GRID_SIZE);
        const isSnake = gameState.snake.some(seg => seg.x === x && seg.y === y);
        const isFood = gameState.food.x === x && gameState.food.y === y;
        const isHead = gameState.snake[0].x === x && gameState.snake[0].y === y;

        return (
          <div
            key={i}
            className={`
              aspect-square
              ${isSnake ? 'bg-[#0f380f]' : 'bg-[#9bbc0f]'} 
              ${isHead ? 'opacity-90' : ''}
              ${isFood ? 'bg-red-700 rounded-sm' : ''}
            `}
          />
        );
      });
  };

  return (
    <div className="flex flex-col items-center">
      <div className="bg-[#9bbc0f] p-3 rounded-md border-2 border-black">
        <div className="flex justify-between items-center mb-2 px-1 text-[#0f380f]">
            <span className="text-sm">SCORE</span>
            <span className="text-lg font-bold">{gameState.score}</span>
        </div>
        <div 
          className="grid gap-px bg-[#306230] border-2 border-[#0f380f] relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96"
          style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
        >
          {renderGrid()}
          {gameState.isGameOver && (
            <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col justify-center items-center text-center p-4">
              <h2 className="text-2xl text-[#c4cfa1]">GAME OVER</h2>
              <button
                onClick={resetGame}
                className="mt-4 px-4 py-2 bg-[#9bbc0f] text-[#0f380f] rounded-md border-2 border-black hover:bg-[#c4cfa1] focus:outline-none focus:ring-2 focus:ring-black"
                aria-label="Restart Game"
              >
                RESTART
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 grid-rows-2 gap-2 w-48 sm:hidden">
        <button onClick={() => changeDirection(Direction.UP)} aria-label="Move Up" className="col-start-2 row-start-1 bg-[#9bbc0f] rounded-md border-2 border-black active:bg-[#c4cfa1] flex justify-center items-center h-16"><UpArrow/></button>
        <button onClick={() => changeDirection(Direction.LEFT)} aria-label="Move Left" className="col-start-1 row-start-2 bg-[#9bbc0f] rounded-md border-2 border-black active:bg-[#c4cfa1] flex justify-center items-center h-16"><LeftArrow/></button>
        <button onClick={() => changeDirection(Direction.DOWN)} aria-label="Move Down" className="col-start-2 row-start-2 bg-[#9bbc0f] rounded-md border-2 border-black active:bg-[#c4cfa1] flex justify-center items-center h-16"><DownArrow/></button>
        <button onClick={() => changeDirection(Direction.RIGHT)} aria-label="Move Right" className="col-start-3 row-start-2 bg-[#9bbc0f] rounded-md border-2 border-black active:bg-[#c4cfa1] flex justify-center items-center h-16"><RightArrow/></button>
      </div>
      <p className="mt-4 text-[10px] text-center hidden sm:block">USE ARROW KEYS OR WASD TO MOVE</p>
    </div>
  );
};

export default Game;

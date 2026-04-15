import { create } from 'zustand';

interface Mech {
  id: string;
  color: string;
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  health: number;
  maxHealth: number;
  direction: 'left' | 'right';
  currentAnimation: 'idle' | 'walking' | 'attacking' | 'defending';
  isAttacking: boolean;
  isDefending: boolean;
  attackCooldown: number;
  defenseCooldown: number;
}

interface GameState {
  gameState: 'menu' | 'playing' | 'gameOver';
  winner: 'player1' | 'player2' | null;
  player1: Mech;
  player2: Mech;
  setGameState: (state: 'menu' | 'playing' | 'gameOver') => void;
  setWinner: (winner: 'player1' | 'player2' | null) => void;
  movePlayer1: (direction: 'up' | 'down' | 'left' | 'right') => void;
  movePlayer2: (direction: 'up' | 'down' | 'left' | 'right') => void;
  attackPlayer1: () => void;
  attackPlayer2: () => void;
  defendPlayer1: () => void;
  defendPlayer2: () => void;
  updateGame: () => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  gameState: 'menu',
  winner: null,
  player1: {
    id: 'player1',
    color: '#4cc9f0',
    x: 100,
    y: 200,
    width: 40,
    height: 60,
    speed: 5,
    health: 100,
    maxHealth: 100,
    direction: 'right',
    currentAnimation: 'idle',
    isAttacking: false,
    isDefending: false,
    attackCooldown: 0,
    defenseCooldown: 0
  },
  player2: {
    id: 'player2',
    color: '#f72585',
    x: 700,
    y: 200,
    width: 40,
    height: 60,
    speed: 5,
    health: 100,
    maxHealth: 100,
    direction: 'left',
    currentAnimation: 'idle',
    isAttacking: false,
    isDefending: false,
    attackCooldown: 0,
    defenseCooldown: 0
  },
  setGameState: (state) => set({ gameState: state }),
  setWinner: (winner) => set({ winner }),
  movePlayer1: (direction) => {
    const { player1 } = get();
    let newX = player1.x;
    let newY = player1.y;
    let newDirection = player1.direction;

    switch (direction) {
      case 'up':
        newY = Math.max(0, player1.y - player1.speed);
        break;
      case 'down':
        newY = Math.min(500 - player1.height, player1.y + player1.speed);
        break;
      case 'left':
        newX = Math.max(0, player1.x - player1.speed);
        newDirection = 'left';
        break;
      case 'right':
        newX = Math.min(800 - player1.width, player1.x + player1.speed);
        newDirection = 'right';
        break;
    }

    set({ 
      player1: {
        ...player1,
        x: newX,
        y: newY,
        direction: newDirection,
        currentAnimation: 'walking'
      }
    });
  },
  movePlayer2: (direction) => {
    const { player2 } = get();
    let newX = player2.x;
    let newY = player2.y;
    let newDirection = player2.direction;

    switch (direction) {
      case 'up':
        newY = Math.max(0, player2.y - player2.speed);
        break;
      case 'down':
        newY = Math.min(500 - player2.height, player2.y + player2.speed);
        break;
      case 'left':
        newX = Math.max(0, player2.x - player2.speed);
        newDirection = 'left';
        break;
      case 'right':
        newX = Math.min(800 - player2.width, player2.x + player2.speed);
        newDirection = 'right';
        break;
    }

    set({ 
      player2: {
        ...player2,
        x: newX,
        y: newY,
        direction: newDirection,
        currentAnimation: 'walking'
      }
    });
  },
  attackPlayer1: () => {
    const { player1, player2 } = get();
    if (player1.attackCooldown === 0) {
      // 检查是否命中
      const isHit = Math.abs(player1.x - player2.x) < 60 && 
                    Math.abs(player1.y - player2.y) < 30 &&
                    !player2.isDefending;

      set({ 
        player1: {
          ...player1,
          isAttacking: true,
          currentAnimation: 'attacking',
          attackCooldown: 30
        },
        player2: {
          ...player2,
          health: isHit ? Math.max(0, player2.health - 10) : player2.health
        }
      });
    }
  },
  attackPlayer2: () => {
    const { player1, player2 } = get();
    if (player2.attackCooldown === 0) {
      // 检查是否命中
      const isHit = Math.abs(player2.x - player1.x) < 60 && 
                    Math.abs(player2.y - player1.y) < 30 &&
                    !player1.isDefending;

      set({ 
        player2: {
          ...player2,
          isAttacking: true,
          currentAnimation: 'attacking',
          attackCooldown: 30
        },
        player1: {
          ...player1,
          health: isHit ? Math.max(0, player1.health - 10) : player1.health
        }
      });
    }
  },
  defendPlayer1: () => {
    const { player1 } = get();
    if (player1.defenseCooldown === 0) {
      set({ 
        player1: {
          ...player1,
          isDefending: true,
          currentAnimation: 'defending',
          defenseCooldown: 45
        }
      });
    }
  },
  defendPlayer2: () => {
    const { player2 } = get();
    if (player2.defenseCooldown === 0) {
      set({ 
        player2: {
          ...player2,
          isDefending: true,
          currentAnimation: 'defending',
          defenseCooldown: 45
        }
      });
    }
  },
  updateGame: () => {
    const { player1, player2, setGameState, setWinner } = get();

    // 更新冷却时间
    const updatedPlayer1 = {
      ...player1,
      attackCooldown: Math.max(0, player1.attackCooldown - 1),
      defenseCooldown: Math.max(0, player1.defenseCooldown - 1),
      isAttacking: player1.attackCooldown > 20,
      isDefending: player1.defenseCooldown > 30,
      currentAnimation: (player1.attackCooldown > 20 ? 'attacking' : 
                       player1.defenseCooldown > 30 ? 'defending' : 'idle') as 'idle' | 'walking' | 'attacking' | 'defending'
    };

    const updatedPlayer2 = {
      ...player2,
      attackCooldown: Math.max(0, player2.attackCooldown - 1),
      defenseCooldown: Math.max(0, player2.defenseCooldown - 1),
      isAttacking: player2.attackCooldown > 20,
      isDefending: player2.defenseCooldown > 30,
      currentAnimation: (player2.attackCooldown > 20 ? 'attacking' : 
                       player2.defenseCooldown > 30 ? 'defending' : 'idle') as 'idle' | 'walking' | 'attacking' | 'defending'
    };

    // 检查游戏结束条件
    if (updatedPlayer1.health <= 0) {
      setGameState('gameOver');
      setWinner('player2');
    } else if (updatedPlayer2.health <= 0) {
      setGameState('gameOver');
      setWinner('player1');
    }

    set({ player1: updatedPlayer1, player2: updatedPlayer2 });
  },
  resetGame: () => {
    set({
      gameState: 'playing',
      winner: null,
      player1: {
        id: 'player1',
        color: '#4cc9f0',
        x: 100,
        y: 200,
        width: 40,
        height: 60,
        speed: 5,
        health: 100,
        maxHealth: 100,
        direction: 'right',
        currentAnimation: 'idle',
        isAttacking: false,
        isDefending: false,
        attackCooldown: 0,
        defenseCooldown: 0
      },
      player2: {
        id: 'player2',
        color: '#f72585',
        x: 700,
        y: 200,
        width: 40,
        height: 60,
        speed: 5,
        health: 100,
        maxHealth: 100,
        direction: 'left',
        currentAnimation: 'idle',
        isAttacking: false,
        isDefending: false,
        attackCooldown: 0,
        defenseCooldown: 0
      }
    });
  }
}));

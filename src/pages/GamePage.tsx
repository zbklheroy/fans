import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import GameCanvas from '../components/GameCanvas';
import { useGameStore } from '../store/gameStore';

const GamePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    gameState,
    winner,
    movePlayer1,
    movePlayer2,
    attackPlayer1,
    attackPlayer2,
    defendPlayer1,
    defendPlayer2,
    resetGame
  } = useGameStore();

  // 键盘事件处理
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 玩家1控制
      switch (e.key) {
        case 'w':
          movePlayer1('up');
          break;
        case 's':
          movePlayer1('down');
          break;
        case 'a':
          movePlayer1('left');
          break;
        case 'd':
          movePlayer1('right');
          break;
        case 'j':
          attackPlayer1();
          break;
        case 'k':
          defendPlayer1();
          break;
      }

      // 玩家2控制
      switch (e.key) {
        case 'ArrowUp':
          movePlayer2('up');
          break;
        case 'ArrowDown':
          movePlayer2('down');
          break;
        case 'ArrowLeft':
          movePlayer2('left');
          break;
        case 'ArrowRight':
          movePlayer2('right');
          break;
        case '1':
          attackPlayer2();
          break;
        case '2':
          defendPlayer2();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePlayer1, movePlayer2, attackPlayer1, attackPlayer2, defendPlayer1, defendPlayer2]);

  const handleRestart = () => {
    resetGame();
  };

  const handleBackToMenu = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#1a1a2e] p-4 flex flex-col items-center">
      <h1 className="text-3xl font-bold text-[#4cc9f0] mb-6 text-center">
        像素风机甲对战
      </h1>

      {/* 游戏画布 */}
      <div className="mb-6">
        <GameCanvas />
      </div>

      {/* 控制按钮（移动端） */}
      <div className="md:hidden grid grid-cols-2 gap-4 w-full max-w-md mb-6">
        {/* 玩家1控制 */}
        <div className="bg-[#16213e] p-4 rounded-lg border-2 border-[#4cc9f0]">
          <h3 className="text-lg font-bold text-[#4cc9f0] mb-2 text-center">玩家1</h3>
          <div className="grid grid-cols-3 gap-2">
            <button onClick={() => movePlayer1('up')} className="bg-[#0f3460] text-white p-2 rounded">↑</button>
            <button onClick={() => movePlayer1('left')} className="bg-[#0f3460] text-white p-2 rounded">←</button>
            <button onClick={() => movePlayer1('right')} className="bg-[#0f3460] text-white p-2 rounded">→</button>
            <button onClick={() => movePlayer1('down')} className="bg-[#0f3460] text-white p-2 rounded">↓</button>
            <button onClick={attackPlayer1} className="bg-[#f72585] text-white p-2 rounded">攻击</button>
            <button onClick={defendPlayer1} className="bg-[#4cc9f0] text-white p-2 rounded">防御</button>
          </div>
        </div>

        {/* 玩家2控制 */}
        <div className="bg-[#16213e] p-4 rounded-lg border-2 border-[#f72585]">
          <h3 className="text-lg font-bold text-[#f72585] mb-2 text-center">玩家2</h3>
          <div className="grid grid-cols-3 gap-2">
            <button onClick={() => movePlayer2('up')} className="bg-[#0f3460] text-white p-2 rounded">↑</button>
            <button onClick={() => movePlayer2('left')} className="bg-[#0f3460] text-white p-2 rounded">←</button>
            <button onClick={() => movePlayer2('right')} className="bg-[#0f3460] text-white p-2 rounded">→</button>
            <button onClick={() => movePlayer2('down')} className="bg-[#0f3460] text-white p-2 rounded">↓</button>
            <button onClick={attackPlayer2} className="bg-[#f72585] text-white p-2 rounded">攻击</button>
            <button onClick={defendPlayer2} className="bg-[#4cc9f0] text-white p-2 rounded">防御</button>
          </div>
        </div>
      </div>

      {/* 键盘操作提示（桌面端） */}
      <div className="hidden md:block bg-[#16213e] p-4 rounded-lg border-2 border-[#4cc9f0] max-w-2xl w-full mb-6">
        <h3 className="text-lg font-bold text-white mb-2 text-center">键盘操作</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-[#4cc9f0] font-bold">玩家1 (蓝色)</h4>
            <p className="text-white">WASD - 移动</p>
            <p className="text-white">J - 攻击</p>
            <p className="text-white">K - 防御</p>
          </div>
          <div>
            <h4 className="text-[#f72585] font-bold">玩家2 (红色)</h4>
            <p className="text-white">方向键 - 移动</p>
            <p className="text-white">1 - 攻击</p>
            <p className="text-white">2 - 防御</p>
          </div>
        </div>
      </div>

      {/* 游戏结束界面 */}
      {gameState === 'gameOver' && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center z-50">
          <div className="bg-[#16213e] p-8 rounded-lg border-4 border-[#4cc9f0] max-w-md w-full text-center">
            <h2 className="text-3xl font-bold mb-4">
              {winner === 'player1' ? (
                <span className="text-[#4cc9f0]">玩家1 获胜！</span>
              ) : (
                <span className="text-[#f72585]">玩家2 获胜！</span>
              )}
            </h2>
            <div className="flex flex-col gap-4 mt-6">
              <button
                onClick={handleRestart}
                className="bg-[#4cc9f0] hover:bg-[#3a86ff] text-white font-bold py-3 px-8 rounded-lg transition-all duration-200"
              >
                重新开始
              </button>
              <button
                onClick={handleBackToMenu}
                className="bg-[#f72585] hover:bg-[#7209b7] text-white font-bold py-3 px-8 rounded-lg transition-all duration-200"
              >
                返回菜单
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GamePage;

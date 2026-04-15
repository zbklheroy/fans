import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/gameStore';

const MenuPage: React.FC = () => {
  const navigate = useNavigate();
  const { setGameState } = useGameStore();

  const startGame = () => {
    setGameState('playing');
    navigate('/game');
  };

  return (
    <div className="min-h-screen bg-[#1a1a2e] flex flex-col items-center justify-center p-4">
      {/* 游戏标题 */}
      <h1 className="text-5xl md:text-7xl font-bold text-[#4cc9f0] mb-12 text-center pixel-font">
        像素风机甲对战
      </h1>
      
      {/* 开始按钮 */}
      <button
        onClick={startGame}
        className="bg-[#f72585] hover:bg-[#7209b7] text-white font-bold py-4 px-12 rounded-lg text-2xl transition-all duration-200 transform hover:scale-105 pixel-button"
      >
        开始游戏
      </button>
      
      {/* 游戏规则 */}
      <div className="mt-16 bg-[#16213e] p-6 rounded-lg border-2 border-[#4cc9f0] max-w-2xl w-full">
        <h2 className="text-2xl font-bold text-white mb-4 text-center">游戏规则</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 玩家1控制 */}
          <div className="bg-[#0f3460] p-4 rounded-lg">
            <h3 className="text-xl font-bold text-[#4cc9f0] mb-2">玩家1 (蓝色)</h3>
            <ul className="text-white space-y-2">
              <li>W - 向上移动</li>
              <li>S - 向下移动</li>
              <li>A - 向左移动</li>
              <li>D - 向右移动</li>
              <li>J - 攻击</li>
              <li>K - 防御</li>
            </ul>
          </div>
          
          {/* 玩家2控制 */}
          <div className="bg-[#0f3460] p-4 rounded-lg">
            <h3 className="text-xl font-bold text-[#f72585] mb-2">玩家2 (红色)</h3>
            <ul className="text-white space-y-2">
              <li>↑ - 向上移动</li>
              <li>↓ - 向下移动</li>
              <li>← - 向左移动</li>
              <li>→ - 向右移动</li>
              <li>1 - 攻击</li>
              <li>2 - 防御</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-6 text-white text-center">
          <p>击败对手，将其血量降至0即可获胜！</p>
        </div>
      </div>
    </div>
  );
};

export default MenuPage;

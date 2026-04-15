import React, { useRef, useEffect } from 'react';
import { useGameStore } from '../store/gameStore';

const GameCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const {
    gameState,
    player1,
    player2,
    updateGame
  } = useGameStore();

  // 绘制机甲
  const drawMech = (ctx: CanvasRenderingContext2D, mech: any) => {
    ctx.save();
    
    // 设置机甲颜色
    ctx.fillStyle = mech.color;
    
    // 绘制机甲主体
    ctx.fillRect(mech.x, mech.y, mech.width, mech.height);
    
    // 绘制机甲头部
    ctx.fillRect(mech.x + mech.width / 3, mech.y - 10, mech.width / 3, 10);
    
    // 绘制机甲手臂
    if (mech.direction === 'right') {
      // 右臂
      if (mech.isAttacking) {
        // 攻击动画
        ctx.fillRect(mech.x + mech.width, mech.y + 10, 20, 5);
      } else if (mech.isDefending) {
        // 防御动画
        ctx.fillRect(mech.x + mech.width - 5, mech.y, 15, 30);
      } else {
        // 正常状态
        ctx.fillRect(mech.x + mech.width, mech.y + 15, 10, 5);
      }
      // 左臂
      ctx.fillRect(mech.x - 10, mech.y + 15, 10, 5);
    } else {
      // 左臂
      if (mech.isAttacking) {
        // 攻击动画
        ctx.fillRect(mech.x - 20, mech.y + 10, 20, 5);
      } else if (mech.isDefending) {
        // 防御动画
        ctx.fillRect(mech.x - 10, mech.y, 15, 30);
      } else {
        // 正常状态
        ctx.fillRect(mech.x - 10, mech.y + 15, 10, 5);
      }
      // 右臂
      ctx.fillRect(mech.x + mech.width, mech.y + 15, 10, 5);
    }
    
    // 绘制机甲腿部
    ctx.fillRect(mech.x + mech.width / 4, mech.y + mech.height, 5, 15);
    ctx.fillRect(mech.x + mech.width * 3 / 4 - 5, mech.y + mech.height, 5, 15);
    
    ctx.restore();
  };

  // 绘制游戏场景
  const drawGame = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 清空画布
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 绘制背景网格
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // 绘制血量条
    // 玩家1血量条
    ctx.fillStyle = '#4cc9f0';
    ctx.fillRect(50, 20, (player1.health / player1.maxHealth) * 300, 20);
    ctx.strokeStyle = '#fff';
    ctx.strokeRect(50, 20, 300, 20);
    
    // 玩家2血量条
    ctx.fillStyle = '#f72585';
    ctx.fillRect(450, 20, (player2.health / player2.maxHealth) * 300, 20);
    ctx.strokeStyle = '#fff';
    ctx.strokeRect(450, 20, 300, 20);

    // 绘制机甲
    drawMech(ctx, player1);
    drawMech(ctx, player2);
  };

  // 游戏循环
  useEffect(() => {
    if (gameState !== 'playing') return;

    let animationId: number;

    const gameLoop = () => {
      updateGame();
      drawGame();
      animationId = requestAnimationFrame(gameLoop);
    };

    animationId = requestAnimationFrame(gameLoop);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [gameState, updateGame, player1, player2]);

  // 绘制初始画面
  useEffect(() => {
    drawGame();
  }, [player1, player2]);

  return (
    <canvas
      ref={canvasRef}
      width={800}
      height={500}
      className="border-2 border-white mx-auto"
    />
  );
};

export default GameCanvas;

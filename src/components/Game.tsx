import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { audio } from "../utils/audio";

interface GameObject {
  x: number;
  y: number;
  type: "pouch" | "points" | "bomb" | "shield" | "double";
  speed: number;
  id: number;
}

export default function Game({
  onGameOver,
}: {
  onGameOver: (score: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);

  const requestRef = useRef<number>();
  const playerX = useRef(0);
  const objects = useRef<GameObject[]>([]);
  const scoreRef = useRef(0);
  const lastSpawnTime = useRef(0);
  const objectIdCounter = useRef(0);
  const isGameOver = useRef(false);
  const shieldEndTime = useRef(0);
  const doubleEndTime = useRef(0);

  const playerWidth = 60;
  const playerHeight = 60;
  const objectSize = 40;

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const updateSize = () => {
      canvas.width = containerRef.current?.clientWidth || window.innerWidth;
      canvas.height = containerRef.current?.clientHeight || window.innerHeight;
      if (playerX.current === 0) {
        playerX.current = canvas.width / 2;
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);

    let startTime = performance.now();

    const spawnObject = (timestamp: number) => {
      if (timestamp - lastSpawnTime.current > 500) {
        const types: ("pouch" | "points" | "bomb" | "shield" | "double")[] = [
          "points",
          "points",
          "points",
          "pouch",
          "pouch",
          "bomb",
          "bomb",
          "shield",
          "double",
        ];
        const type = types[Math.floor(Math.random() * types.length)];
        objects.current.push({
          x: Math.random() * (canvas.width - objectSize),
          y: -objectSize,
          type,
          speed: 4 + Math.random() * 4,
          id: objectIdCounter.current++,
        });
        lastSpawnTime.current = timestamp;
      }
    };

    const drawEmoji = (emoji: string, x: number, y: number, size: number) => {
      ctx.font = `${size}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(emoji, x + size / 2, y + size / 2);
    };

    const gameLoop = (timestamp: number) => {
      if (isGameOver.current) return;

      const elapsed = (timestamp - startTime) / 1000;
      const remaining = Math.max(0, 30 - Math.floor(elapsed));
      if (remaining !== timeLeft) {
        setTimeLeft(remaining);
      }

      if (remaining <= 0) {
        isGameOver.current = true;
        onGameOver(scoreRef.current);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      spawnObject(timestamp);

      const isShieldActive = timestamp < shieldEndTime.current;
      const isDoubleActive = timestamp < doubleEndTime.current;

      for (let i = objects.current.length - 1; i >= 0; i--) {
        const obj = objects.current[i];
        obj.y += obj.speed;

        const playerY = canvas.height - playerHeight - 30;
        const isColliding =
          obj.x < playerX.current + playerWidth / 2 &&
          obj.x + objectSize > playerX.current - playerWidth / 2 &&
          obj.y < playerY + playerHeight &&
          obj.y + objectSize > playerY;

        if (isColliding) {
          const multiplier = isDoubleActive ? 2 : 1;
          if (obj.type === "pouch") {
            scoreRef.current += 20 * multiplier;
            audio.playCoin();
          } else if (obj.type === "points") {
            scoreRef.current += 10 * multiplier;
            audio.playCoin();
          } else if (obj.type === "bomb") {
            if (!isShieldActive) {
              scoreRef.current = Math.max(0, scoreRef.current - 10);
              audio.playBomb();
            } else {
              audio.playCoin(); // Play a sound for blocking
            }
          } else if (obj.type === "shield") {
            shieldEndTime.current = timestamp + 5000;
            audio.playCoin();
          } else if (obj.type === "double") {
            doubleEndTime.current = timestamp + 5000;
            audio.playCoin();
          }

          setScore(scoreRef.current);
          objects.current.splice(i, 1);
          continue;
        }

        if (obj.y > canvas.height) {
          objects.current.splice(i, 1);
          continue;
        }

        let emoji = "💯";
        if (obj.type === "pouch") emoji = "🧧";
        if (obj.type === "bomb") emoji = "💣";
        if (obj.type === "shield") emoji = "🛡️";
        if (obj.type === "double") emoji = "⭐";
        drawEmoji(emoji, obj.x, obj.y, objectSize);
      }

      // Draw active effects
      if (isShieldActive) {
        ctx.beginPath();
        ctx.arc(
          playerX.current,
          canvas.height - playerHeight / 2 - 30,
          playerWidth / 2 + 10,
          0,
          Math.PI * 2,
        );
        ctx.strokeStyle = "rgba(59, 130, 246, 0.5)";
        ctx.lineWidth = 4;
        ctx.stroke();
      }

      if (isDoubleActive) {
        drawEmoji(
          "⭐",
          playerX.current + playerWidth / 2,
          canvas.height - playerHeight - 40,
          20,
        );
      }

      drawEmoji(
        "🦄",
        playerX.current - playerWidth / 2,
        canvas.height - playerHeight - 30,
        playerWidth,
      );

      requestRef.current = requestAnimationFrame(gameLoop);
    };

    requestRef.current = requestAnimationFrame(gameLoop);

    return () => {
      window.removeEventListener("resize", updateSize);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  const handleMove = (clientX: number) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(
      playerWidth / 2,
      Math.min(canvasRef.current.width - playerWidth / 2, x),
    );
    playerX.current = x;
  };

  return (
    <div className="flex-1 flex flex-col bg-red-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-10 pointer-events-none">
        <div className="bg-white/90 backdrop-blur-sm px-5 py-2 rounded-full font-black text-red-600 shadow-md border-2 border-red-200 flex items-center gap-2">
          <span>🏆</span>
          <span className="text-xl">{score}</span>
        </div>
        <div className="bg-white/90 backdrop-blur-sm px-5 py-2 rounded-full font-black text-red-600 shadow-md border-2 border-red-200 flex items-center gap-2">
          <span>⏱️</span>
          <span className="text-xl">{timeLeft}s</span>
        </div>
      </div>

      <div
        ref={containerRef}
        className="flex-1 w-full relative touch-none bg-gradient-to-b from-red-100 to-red-50"
        onMouseMove={(e) => handleMove(e.clientX)}
        onTouchMove={(e) => handleMove(e.touches[0].clientX)}
      >
        <canvas ref={canvasRef} className="block w-full h-full" />
      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import Home from "./components/Home";
import Game from "./components/Game";
import Result from "./components/Result";
import Draw from "./components/Draw";
import { audio } from "./utils/audio";
import { Music, Music2 } from "lucide-react";

export type Screen = "home" | "game" | "result" | "draw" | "played" | "history";

function getDeviceId() {
  let id = localStorage.getItem("deviceId");
  if (!id) {
    id = Math.random().toString(36).substring(2) + Date.now().toString(36);
    localStorage.setItem("deviceId", id);
  }
  return id;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [score, setScore] = useState(0);
  const [hasDrawn, setHasDrawn] = useState(false);
  const [drawnPrize, setDrawnPrize] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    const checkDevice = async () => {
      try {
        const res = await fetch("/api/check-draw", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ deviceId: getDeviceId() }),
        });
        const data = await res.json();
        if (data.drawn) {
          setHasDrawn(true);
          if (data.prize) setDrawnPrize(data.prize);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    checkDevice();
  }, []);

  const handleStart = () => {
    audio.init();
    if (!isMusicPlaying) {
      audio.playBGM();
      setIsMusicPlaying(true);
    }
    setScreen("game");
  };

  const toggleMusic = () => {
    audio.init();
    if (isMusicPlaying) {
      audio.stopBGM();
      setIsMusicPlaying(false);
    } else {
      audio.playBGM();
      setIsMusicPlaying(true);
    }
  };

  const handleGameOver = async (s: number) => {
    audio.stopBGM();
    setScore(s);
    setScreen("result");
  };

  const handleDrawStart = () => {
    if (hasDrawn) {
      setScreen("played");
      return;
    }
    setScreen("draw");
  };

  const handleSavePrize = async (prize: any) => {
    try {
      await fetch("/api/record-draw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ deviceId: getDeviceId(), prize }),
      });
      setHasDrawn(true);
      setDrawnPrize(prize);
    } catch (e) {
      console.error(e);
    }
  };

  const handleGlobalClick = () => {
    if (!isMusicPlaying) {
      audio.init();
      audio.playBGM();
      setIsMusicPlaying(true);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-900 flex justify-center items-center text-white">
        加载中...
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-neutral-900 flex justify-center items-center overflow-hidden font-sans select-none"
      onClick={handleGlobalClick}
    >
      <div className="w-full max-w-md h-[100dvh] bg-red-50 relative flex flex-col shadow-2xl overflow-hidden">
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleMusic();
          }}
          className="absolute top-4 right-4 z-50 bg-black/20 p-2 rounded-full backdrop-blur-md border border-white/30 text-white hover:bg-black/30 transition-colors"
        >
          {isMusicPlaying ? (
            <Music size={20} />
          ) : (
            <Music2 size={20} className="opacity-50" />
          )}
        </button>

        {screen === "home" && (
          <Home
            onStart={handleStart}
            drawnPrize={drawnPrize}
            onViewPrize={() => setScreen("history")}
          />
        )}
        {screen === "game" && <Game onGameOver={handleGameOver} />}
        {screen === "result" && (
          <Result
            score={score}
            onDraw={handleDrawStart}
            onHome={() => setScreen("home")}
            hasDrawn={hasDrawn}
            onViewPrize={() => setScreen("history")}
          />
        )}
        {screen === "draw" && (
          <Draw
            onHome={() => setScreen("home")}
            onSavePrize={handleSavePrize}
          />
        )}
        {screen === "history" && (
          <Draw
            onHome={() => setScreen("home")}
            initialPrize={drawnPrize}
            isHistory={true}
          />
        )}
        {screen === "played" && (
          <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-red-500 to-red-700 text-white p-6 text-center relative">
            <div className="absolute top-4 left-4 z-20">
              <button
                onClick={() => setScreen("home")}
                className="text-white/80 text-sm bg-black/20 px-4 py-2 rounded-full hover:bg-black/30 transition-colors border border-white/10"
              >
                返回首页
              </button>
            </div>
            <div className="text-6xl mb-6">🧧</div>
            <h2 className="text-3xl font-black mb-4 text-yellow-300">
              您已参与过抽奖
            </h2>
            <p className="text-lg text-red-100">您可以继续玩游戏哦~</p>
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { motion } from "motion/react";
import { Gift } from "lucide-react";
import { audio } from "../utils/audio";

type Prize = {
  level: string;
  name: string;
  prob: number; // probability
};

const prizes: Prize[] = [
  { level: "一等奖", name: "春季班200元抵用券", prob: 0.05 },
  { level: "二等奖", name: "网红文具盒", prob: 0.2 },
  { level: "三等奖", name: "定制礼品", prob: 0.4 },
  { level: "参与奖", name: "棒棒糖一个", prob: 0.35 },
];

export default function Draw({
  onHome,
  onSavePrize,
  initialPrize,
  isHistory,
}: {
  onHome: () => void;
  onSavePrize?: (prize: Prize) => void;
  initialPrize?: Prize | null;
  isHistory?: boolean;
}) {
  const [isDrawing, setIsDrawing] = useState(false);
  const [result, setResult] = useState<Prize | null>(initialPrize || null);

  const handleDraw = () => {
    if (isDrawing || result) return;
    setIsDrawing(true);

    // Simulate network/animation delay
    setTimeout(() => {
      const rand = Math.random();
      let cumulative = 0;
      let wonPrize = prizes[prizes.length - 1]; // default to last

      for (const prize of prizes) {
        cumulative += prize.prob;
        if (rand <= cumulative) {
          wonPrize = prize;
          break;
        }
      }

      setResult(wonPrize);
      setIsDrawing(false);
      audio.playWin();
      if (onSavePrize) onSavePrize(wonPrize);
    }, 2000);
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-red-600 to-red-900 text-white p-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 text-6xl opacity-20 rotate-12">
        🧧
      </div>
      <div className="absolute bottom-20 right-10 text-6xl opacity-20 -rotate-12">
        💯
      </div>

      <div className="absolute top-4 left-4 z-20">
        <button
          onClick={onHome}
          className="text-white/80 text-sm bg-black/20 px-4 py-2 rounded-full hover:bg-black/30 transition-colors border border-white/10"
        >
          返回首页
        </button>
      </div>

      <motion.div
        className="text-center w-full max-w-sm z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h2 className="text-4xl font-black mb-10 text-yellow-300 drop-shadow-md tracking-wider">
          {isHistory || initialPrize ? "我的奖品" : "幸运大抽奖"}
        </h2>

        {!result && !isHistory ? (
          <div className="flex flex-col items-center">
            <motion.div
              animate={
                isDrawing
                  ? {
                      rotate: [0, -10, 10, -10, 10, 0],
                      scale: [1, 1.1, 1],
                    }
                  : {}
              }
              transition={{ duration: 0.5, repeat: isDrawing ? Infinity : 0 }}
              className="bg-gradient-to-br from-yellow-300 to-yellow-500 w-56 h-56 rounded-[3rem] flex items-center justify-center shadow-[0_0_40px_rgba(250,204,21,0.5)] mb-12 border-4 border-yellow-200"
            >
              <Gift size={100} className="text-red-600" />
            </motion.div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDraw}
              disabled={isDrawing}
              className={`w-full text-2xl font-black py-5 rounded-full shadow-lg border-2 ${
                isDrawing
                  ? "bg-gray-400 text-gray-200 cursor-not-allowed border-gray-300"
                  : "bg-gradient-to-r from-yellow-400 to-yellow-500 text-red-900 shadow-[0_8px_30px_rgba(250,204,21,0.5)] border-yellow-200"
              }`}
            >
              {isDrawing ? "正在开奖..." : "点击开启福袋"}
            </motion.button>
          </div>
        ) : (
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-8 rounded-[2rem] text-center shadow-2xl border-4 border-yellow-400 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-yellow-300 via-yellow-500 to-yellow-300"></div>

            <div className="inline-block bg-red-100 text-red-600 px-4 py-1 rounded-full font-bold text-sm mb-4 border border-red-200">
              {result?.level || "参与奖"}
            </div>

            <h3 className="text-3xl font-black text-red-600 mb-6">
              {result?.name || "神秘礼物"}
            </h3>

            <div className="text-7xl mb-8 drop-shadow-md">
              {result?.level === "一等奖"
                ? "🎟️"
                : result?.level === "二等奖"
                  ? "👝"
                  : result?.level === "三等奖"
                    ? "🎁"
                    : "🍭"}
            </div>

            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-8">
              <p className="text-gray-500 text-sm font-medium">
                请截图保存，联系前台老师兑换
              </p>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onHome}
              className="w-full bg-red-500 text-white text-xl font-bold py-4 rounded-full shadow-md border-2 border-red-400"
            >
              完成
            </motion.button>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}

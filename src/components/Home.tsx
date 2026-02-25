import React from "react";
import { motion } from "motion/react";

export default function Home({
  onStart,
  drawnPrize,
  onViewPrize,
}: {
  onStart: () => void;
  drawnPrize: any;
  onViewPrize: () => void;
}) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-red-500 to-red-700 text-white p-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 text-6xl opacity-20 rotate-12">
        🧧
      </div>
      <div className="absolute bottom-20 right-10 text-6xl opacity-20 -rotate-12">
        💯
      </div>
      <div className="absolute top-1/3 right-5 text-4xl opacity-20 rotate-45">
        🦄
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center z-10 w-full max-w-sm"
      >
        <div className="mb-6 flex justify-center">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-xl border-4 border-yellow-300">
            <span className="text-5xl">🦄</span>
          </div>
        </div>

        <h1 className="text-4xl font-black mb-2 text-yellow-300 drop-shadow-md tracking-wider">
          壹阅教育游园会
          <br />
          马上来福
        </h1>
        <p className="text-lg mb-8 font-medium text-red-100 tracking-widest">
          接福气互动游戏
        </p>

        <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-md mb-10 text-left border border-white/20 shadow-lg">
          <h2 className="text-xl font-bold mb-4 text-yellow-300 flex items-center gap-2">
            <span className="text-2xl">📜</span> 游戏规则
          </h2>
          <ul className="space-y-3 text-sm leading-relaxed text-red-50">
            <li className="flex items-start gap-2">
              <span className="text-lg">👆</span>
              <span>左右滑动屏幕控制「小福马」移动</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-lg">💯</span>
              <span>
                接住「开学积分」{" "}
                <span className="text-yellow-300 font-bold">+10分</span>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-lg">🧧</span>
              <span>
                接住「好运锦囊」{" "}
                <span className="text-yellow-300 font-bold">+20分</span>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-lg">💣</span>
              <span>
                躲避「捣蛋炸弹」{" "}
                <span className="text-gray-300 font-bold">-10分</span>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-lg">🛡️</span>
              <span>
                接住「无敌护盾」{" "}
                <span className="text-yellow-300 font-bold">免疫炸弹5秒</span>
              </span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-lg">⭐</span>
              <span>
                接住「双倍星星」{" "}
                <span className="text-yellow-300 font-bold">得分双倍5秒</span>
              </span>
            </li>
            <li className="mt-4 pt-4 border-t border-white/20 text-center">
              30秒内达到{" "}
              <span className="text-yellow-300 font-black text-xl mx-1">
                100分
              </span>{" "}
              即可抽奖！
            </li>
          </ul>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-red-900 text-2xl font-black py-4 px-8 rounded-full shadow-[0_8px_30px_rgba(250,204,21,0.4)] border-2 border-yellow-200"
        >
          开始接福
        </motion.button>

        {drawnPrize && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onViewPrize}
            className="w-full mt-4 bg-white text-red-600 text-xl font-black py-4 px-8 rounded-full shadow-lg border-2 border-red-100"
          >
            查看我的奖品
          </motion.button>
        )}
      </motion.div>

      <div className="absolute bottom-2 left-0 w-full text-center text-white/20 text-xs font-mono pointer-events-none">
        Designed by Samuel
      </div>
    </div>
  );
}

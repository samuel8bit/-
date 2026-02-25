import React from "react";
import { motion } from "motion/react";

export default function Result({
  score,
  onDraw,
  onHome,
  hasDrawn,
  onViewPrize,
}: {
  score: number;
  onDraw: () => void;
  onHome: () => void;
  hasDrawn: boolean;
  onViewPrize: () => void;
}) {
  const isSuccess = score >= 100;

  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-b from-red-500 to-red-700 text-white p-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 left-10 text-6xl opacity-20 rotate-12">
        🧧
      </div>
      <div className="absolute bottom-20 right-10 text-6xl opacity-20 -rotate-12">
        💯
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="text-center bg-white/10 p-8 rounded-3xl backdrop-blur-md border border-white/20 w-full max-w-sm shadow-2xl z-10"
      >
        <h2 className="text-3xl font-black mb-2 text-yellow-300 tracking-wider">
          游戏结束
        </h2>
        <p className="text-lg mb-6 text-red-100">您的最终得分</p>

        <div className="text-7xl font-black text-white mb-8 drop-shadow-[0_4px_10px_rgba(0,0,0,0.3)]">
          {score}
        </div>

        {isSuccess ? (
          <div className="space-y-6">
            <div className="bg-yellow-400/20 p-4 rounded-2xl border border-yellow-400/50">
              <p className="text-yellow-300 font-bold text-xl">
                🎉 恭喜您获得抽奖资格！ 🎉
              </p>
            </div>
            {hasDrawn ? (
              <div className="space-y-4">
                <div className="bg-black/20 p-4 rounded-2xl">
                  <p className="text-white mb-1 font-medium">
                    您已经参与过抽奖啦！
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onViewPrize}
                  className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-red-900 text-xl font-black py-4 rounded-full shadow-[0_8px_30px_rgba(250,204,21,0.4)] border-2 border-yellow-200"
                >
                  查看我的奖品
                </motion.button>
              </div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onDraw}
                className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-red-900 text-2xl font-black py-4 rounded-full shadow-[0_8px_30px_rgba(250,204,21,0.4)] border-2 border-yellow-200"
              >
                去抽奖
              </motion.button>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onHome}
              className="w-full bg-white text-red-600 text-xl font-black py-4 rounded-full shadow-lg border-2 border-red-100"
            >
              返回首页
            </motion.button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-black/20 p-4 rounded-2xl">
              <p className="text-white mb-1 font-medium">
                哎呀，差一点点就能抽奖啦！
              </p>
              <p className="text-yellow-300 font-bold text-sm">
                (需要达到100分)
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onHome}
              className="w-full bg-white text-red-600 text-xl font-black py-4 rounded-full shadow-lg border-2 border-red-100"
            >
              完成
            </motion.button>
          </div>
        )}
      </motion.div>
    </div>
  );
}

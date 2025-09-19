'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function CounterDemo() {
  const [count, setCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleIncrement = () => {
    setIsAnimating(true);
    setCount(prev => prev + 1);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleDecrement = () => {
    setIsAnimating(true);
    setCount(prev => prev - 1);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleReset = () => {
    setIsAnimating(true);
    setCount(0);
    setTimeout(() => setIsAnimating(false), 300);
  };

  return (
    <motion.div 
      className="max-w-md mx-auto"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
        <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">
          计数器演示
        </h3>
        
        <div className="mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={count}
              className="text-6xl font-bold text-blue-600 dark:text-blue-400"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {count}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex gap-4 justify-center">
          <motion.button
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors"
            onClick={handleDecrement}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isAnimating}
          >
            - 减少
          </motion.button>
          
          <motion.button
            className="px-6 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors"
            onClick={handleReset}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isAnimating}
          >
            重置
          </motion.button>
          
          <motion.button
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors"
            onClick={handleIncrement}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isAnimating}
          >
            + 增加
          </motion.button>
        </div>

        <motion.div 
          className="mt-6 text-sm text-gray-600 dark:text-gray-400"
          animate={{ opacity: count !== 0 ? 1 : 0.5 }}
        >
          {count === 0 ? '开始计数吧！' : `当前计数: ${count}`}
        </motion.div>
      </div>
    </motion.div>
  );
}

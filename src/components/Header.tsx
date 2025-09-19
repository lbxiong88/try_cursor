'use client';

import { motion } from 'framer-motion';

export function Header() {
  return (
    <motion.header 
      className="text-center py-8"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="inline-flex items-center gap-3 mb-4"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 400, damping: 10 }}
      >
        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
          <span className="text-2xl font-bold text-white">N</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Next.js Demo
        </h1>
      </motion.div>
      <motion.p 
        className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        探索现代 Web 开发技术栈的强大功能
      </motion.p>
    </motion.header>
  );
}

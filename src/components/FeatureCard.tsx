'use client';

import { motion } from 'framer-motion';
import { ANIMATION_DURATIONS } from '@/constants/animation';

interface FeatureCardProps {
  title: string;
  description: string;
  highlight: boolean;
  delay: number;
}

export function FeatureCard({ title, description, highlight, delay }: FeatureCardProps) {
  return (
    <motion.div
      className={`p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${
        highlight 
          ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white' 
          : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-white'
      }`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: ANIMATION_DURATIONS.DEFAULT }}
      whileHover={{ scale: 1.02 }}
    >
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className={`leading-relaxed ${
        highlight ? 'text-blue-100' : 'text-gray-600 dark:text-gray-300'
      }`}>
        {description}
      </p>
    </motion.div>
  );
}

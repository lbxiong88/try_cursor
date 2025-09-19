'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { FeatureCard } from '@/components/FeatureCard';
import { ContactForm } from '@/components/ContactForm';
import { CounterDemo } from '@/components/CounterDemo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ANIMATION_DELAYS } from '@/constants/animation';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // No longer blocking entire component render for hydration

  const features = [
    {
      title: '🚀 现代化设计',
      description: '使用 Tailwind CSS 构建的响应式现代化界面',
      highlight: true
    },
    {
      title: '⚡ 高性能',
      description: 'Next.js 14 App Router 提供最佳性能体验',
      highlight: false
    },
    {
      title: '🎨 交互式组件',
      description: '丰富的交互式组件和动画效果',
      highlight: true
    },
    {
      title: '🌙 深色模式',
      description: '支持亮色和深色主题切换',
      highlight: false
    }
  ];

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        {/* 头部区域 */}
        <Header />
        
        {/* 主题切换按钮 */}
        <div className="fixed top-4 right-4 z-50" suppressHydrationWarning={true}>
          {mounted && <ThemeToggle />}
        </div>

        {/* 主要内容区域 */}
        <main className="space-y-16">
          {/* 欢迎区域 */}
          <section className="text-center py-16">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-6 animate-fade-in">
              Next.js 演示页面
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed animate-slide-up">
              这是一个功能丰富的 Next.js 演示页面，展示了现代 Web 开发的最佳实践和各种交互功能。
            </p>
          </section>

          {/* 功能展示区域 */}
          <section>
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">
              ✨ 主要功能
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {features.map((feature, index) => (
                <FeatureCard
                  key={index}
                  title={feature.title}
                  description={feature.description}
                  highlight={feature.highlight}
                  delay={index * ANIMATION_DELAYS.FEATURE_CARD_BASE}
                />
              ))}
            </div>
          </section>

          {/* 计数器演示 */}
          <section>
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">
              🎯 交互演示
            </h2>
            <CounterDemo />
          </section>

          {/* 联系表单 */}
          <section>
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800 dark:text-white">
              📝 联系表单
            </h2>
            <ContactForm />
          </section>
        </main>

        {/* 页脚 */}
        <footer className="mt-20 py-8 border-t border-gray-200 dark:border-gray-700 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            使用 Next.js 14 + TypeScript + Tailwind CSS 构建
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
            © 2024 Next.js 演示项目. 保留所有权利.
          </p>
        </footer>
      </div>
    </div>
    </ErrorBoundary>
  );
}

'use client';

// =============================================
// 로딩 화면 컴포넌트
// 페이지 초기 로딩 시 표시되는 스플래시 화면
// =============================================

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot } from 'lucide-react';

interface LoadingScreenProps {
  onComplete?: () => void; // 로딩 완료 콜백
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // 프로그레스 바 애니메이션
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          // 로딩 완료 후 페이드아웃
          setTimeout(() => {
            setVisible(false);
            onComplete?.();
          }, 300);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 100);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center
                     bg-[#07070E]"
        >
          {/* 배경 글로우 */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                          w-96 h-96 rounded-full
                          bg-blue-600/10 blur-[100px] pointer-events-none" />

          {/* 로고 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-center gap-4"
          >
            {/* AI 아이콘 */}
            <motion.div
              animate={{ boxShadow: ['0 0 20px rgba(59,130,246,0.3)', '0 0 50px rgba(59,130,246,0.6)', '0 0 20px rgba(59,130,246,0.3)'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center"
            >
              <Bot size={32} className="text-white" />
            </motion.div>

            {/* 회사명 */}
            <div className="text-center">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg font-bold text-white"
              >
                GLOBAL AI ROBOT
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-sm text-blue-400 tracking-widest"
              >
                ASSOCIATION
              </motion.p>
            </div>
          </motion.div>

          {/* 프로그레스 바 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48"
          >
            <div className="h-[2px] bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full"
                style={{ width: `${Math.min(progress, 100)}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <p className="text-center text-xs text-[#7070A0] mt-2">
              {Math.min(Math.round(progress), 100)}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

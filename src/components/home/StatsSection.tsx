'use client';

// =============================================
// 통계 섹션 (수치 카운터 애니메이션)
// =============================================

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

// 숫자 카운터 훅 (예: "10,000+" → 0~10000까지 카운트)
function useCounter(target: string, isActive: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    // 숫자만 추출
    const num = parseInt(target.replace(/[^0-9]/g, ''), 10);
    if (isNaN(num)) return;

    const duration = 1500; // ms
    const steps = 60;
    const increment = num / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= num) {
        setCount(num);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [target, isActive]);

  // 숫자 포매팅 (천 단위 콤마) + 원래 suffix 유지
  const suffix = target.replace(/[0-9,]/g, '');
  return count.toLocaleString() + suffix;
}

// 개별 통계 아이템
function StatItem({ value, label, index, isActive }: {
  value: string; label: string; index: number; isActive: boolean;
}) {
  const displayed = useCounter(value, isActive);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={isActive ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="text-center px-4 py-8"
    >
      {/* 수치 */}
      <div className="text-4xl sm:text-5xl font-black text-gradient-blue mb-2 tabular-nums">
        {displayed}
      </div>
      {/* 라벨 */}
      <div className="text-sm text-[#7070A0]">{label}</div>
    </motion.div>
  );
}

export default function StatsSection() {
  const { t } = useLanguage();
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* 구분선 */}
        <div className="divider mb-16" />

        {/* 섹션 타이틀 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center text-xs font-semibold text-[#7070A0] uppercase tracking-widest mb-8"
        >
          {t.home.statsTitle}
        </motion.p>

        {/* 통계 그리드 */}
        <div className="glass-blue rounded-2xl">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-white/[0.06]">
            {t.home.stats.map((stat, i) => (
              <StatItem
                key={stat.label}
                value={stat.value}
                label={stat.label}
                index={i}
                isActive={isInView}
              />
            ))}
          </div>
        </div>

        {/* 구분선 */}
        <div className="divider mt-16" />
      </div>
    </section>
  );
}

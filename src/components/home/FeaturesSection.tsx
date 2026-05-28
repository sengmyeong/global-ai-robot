'use client';

// =============================================
// 특징/기능 소개 섹션
// - 6개 글라스 카드 그리드
// - 스크롤 시 stagger 애니메이션
// =============================================

import { motion } from 'framer-motion';
import { Award, Brain, Cpu, Globe, Briefcase, Monitor } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation, containerVariants, cardVariants } from '@/hooks/useScrollAnimation';

// 아이콘 맵 (translations의 icon 문자열 → Lucide 컴포넌트)
const ICON_MAP: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Award, Brain, Cpu, Globe, Briefcase, Monitor,
};

export default function FeaturesSection() {
  const { t } = useLanguage();
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* 섹션 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* 섹션 라벨 */}
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
            {t.home.featuresTitle}
          </h2>
          <p className="text-[#7070A0] max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            {t.home.featuresSubtitle}
          </p>
        </motion.div>

        {/* 기능 카드 그리드 */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          {t.home.features.map((feature, i) => {
            const Icon = ICON_MAP[feature.icon] ?? Award;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                className="group glass card-hover p-6"
              >
                {/* 아이콘 */}
                <div className="w-11 h-11 rounded-xl bg-blue-600/15 border border-blue-500/20
                                flex items-center justify-center mb-4
                                group-hover:bg-blue-600/25 group-hover:border-blue-500/40
                                transition-all duration-300">
                  <Icon size={20} className="text-blue-400" />
                </div>

                {/* 제목 */}
                <h3 className="font-semibold text-white mb-2 text-sm sm:text-base">
                  {feature.title}
                </h3>

                {/* 설명 */}
                <p className="text-[#7070A0] text-sm leading-relaxed">
                  {feature.desc}
                </p>

                {/* 하단 장식 라인 */}
                <div className="mt-4 h-[1px] bg-gradient-to-r from-blue-500/0 via-blue-500/30 to-blue-500/0
                                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

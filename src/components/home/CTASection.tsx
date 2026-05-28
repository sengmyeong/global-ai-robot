'use client';

// =============================================
// CTA (Call to Action) 섹션
// 홈 페이지 하단의 행동 유도 섹션
// =============================================

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, MessageSquare, GraduationCap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function CTASection() {
  const { t } = useLanguage();
  const { ref, isInView } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* CTA 카드 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl
                     bg-gradient-to-br from-blue-600/20 via-blue-600/10 to-violet-600/10
                     border border-blue-500/20 p-10 sm:p-14 text-center"
        >
          {/* 배경 장식 */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2
                          w-64 h-32 bg-blue-600/20 blur-[60px] rounded-full pointer-events-none" />

          {/* 배경 그리드 */}
          <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none" />

          <div className="relative z-10">
            {/* 배지 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                         bg-blue-500/15 border border-blue-500/25 text-blue-400
                         text-xs font-medium mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              {t.common.tagline}
            </motion.div>

            {/* 타이틀 */}
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-3xl sm:text-4xl font-bold text-white mb-4"
            >
              {t.home.ctaTitle}
            </motion.h2>

            {/* 설명 */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="text-[#7070A0] mb-10 max-w-lg mx-auto leading-relaxed"
            >
              {t.home.ctaDesc}
            </motion.p>

            {/* 버튼 그룹 */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/contact" className="btn-primary">
                <MessageSquare size={16} />
                {t.home.ctaButton}
                <ArrowRight size={16} />
              </Link>
              <Link href="/education" className="btn-secondary">
                <GraduationCap size={16} />
                {t.nav.education}
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

'use client';

// =============================================
// 회사소개 페이지
// =============================================

import { motion } from 'framer-motion';
import { Target, Eye, Heart, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation, fadeUpVariants } from '@/hooks/useScrollAnimation';
import GlassCard from '@/components/ui/GlassCard';

// 섹션 헤더 공통 컴포넌트
function SectionHeader({ label, title, sub }: { label: string; title: string; sub?: string }) {
  const { ref, isInView } = useScrollAnimation();
  return (
    <motion.div
      ref={ref}
      variants={fadeUpVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className="mb-12 text-center"
    >
      <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">{label}</span>
      <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-3">{title}</h2>
      {sub && <p className="text-[#7070A0] max-w-xl mx-auto text-sm leading-relaxed">{sub}</p>}
    </motion.div>
  );
}

export default function AboutPage() {
  const { t } = useLanguage();
  const { ref: mv, isInView: mvInView } = useScrollAnimation();
  const { ref: vals, isInView: valsInView } = useScrollAnimation();
  const { ref: hist, isInView: histInView } = useScrollAnimation();

  return (
    <div className="page-enter max-w-5xl mx-auto px-6 py-12">
      {/* ===========================
          페이지 헤더
      =========================== */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-16"
      >
        {/* 인증 배지 */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                        bg-blue-500/10 border border-blue-500/20 text-blue-400
                        text-xs font-medium mb-4">
          <CheckCircle2 size={12} />
          {t.about.certBadge}
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-white mb-4">
          {t.about.pageTitle}
        </h1>
        <p className="text-[#7070A0] text-lg max-w-2xl leading-relaxed">
          {t.about.pageSubtitle}
        </p>
        <div className="divider mt-8" />
      </motion.div>

      {/* ===========================
          미션 & 비전
      =========================== */}
      <section ref={mv} className="mb-20">
        <div className="grid md:grid-cols-2 gap-6">
          {/* 미션 */}
          <motion.div
            variants={fadeUpVariants}
            custom={0}
            initial="hidden"
            animate={mvInView ? 'visible' : 'hidden'}
          >
            <GlassCard variant="blue" className="p-8 h-full">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30
                              flex items-center justify-center mb-5">
                <Target size={20} className="text-blue-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{t.about.missionTitle}</h3>
              <p className="text-[#7070A0] leading-relaxed">{t.about.missionText}</p>
            </GlassCard>
          </motion.div>

          {/* 비전 */}
          <motion.div
            variants={fadeUpVariants}
            custom={0.1}
            initial="hidden"
            animate={mvInView ? 'visible' : 'hidden'}
          >
            <GlassCard variant="blue" className="p-8 h-full">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30
                              flex items-center justify-center mb-5">
                <Eye size={20} className="text-blue-400" />
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{t.about.visionTitle}</h3>
              <p className="text-[#7070A0] leading-relaxed">{t.about.visionText}</p>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* ===========================
          핵심 가치
      =========================== */}
      <section ref={vals} className="mb-20">
        <SectionHeader label="Core Values" title={t.about.valuesTitle} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {t.about.values.map((val, i) => (
            <motion.div
              key={val.title}
              variants={fadeUpVariants}
              custom={i * 0.08}
              initial="hidden"
              animate={valsInView ? 'visible' : 'hidden'}
            >
              <GlassCard className="p-6 text-center h-full">
                <div className="w-9 h-9 rounded-xl bg-blue-600/15 border border-blue-500/20
                                flex items-center justify-center mx-auto mb-4">
                  <Heart size={16} className="text-blue-400" />
                </div>
                <h4 className="font-semibold text-white text-sm mb-2">{val.title}</h4>
                <p className="text-[#7070A0] text-xs leading-relaxed">{val.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===========================
          연혁 타임라인
      =========================== */}
      <section ref={hist} className="mb-12">
        <SectionHeader label="History" title={t.about.historyTitle} />
        <div className="relative pl-6 border-l border-white/[0.07] space-y-6">
          {t.about.history.map((item, i) => (
            <motion.div
              key={item.year}
              variants={fadeUpVariants}
              custom={i * 0.06}
              initial="hidden"
              animate={histInView ? 'visible' : 'hidden'}
              className="relative"
            >
              {/* 타임라인 점 */}
              <div className="absolute -left-[25px] w-3 h-3 rounded-full bg-blue-600
                              border-2 border-[#07070E] shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
              <div className="glass p-4 rounded-xl hover:border-blue-500/20 transition-colors">
                <span className="text-blue-400 text-xs font-bold font-mono mr-3">{item.year}</span>
                <span className="text-[#EEEEF8] text-sm">{item.event}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

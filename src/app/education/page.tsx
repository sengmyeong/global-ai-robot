'use client';

// =============================================
// 교육과정 페이지
// 코스 목록, 자격증 취득 단계, 수강 신청 CTA
// =============================================

import { motion } from 'framer-motion';
import { BookOpen, Clock, BarChart, CheckCircle, ChevronRight, Award, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation, fadeUpVariants, containerVariants, cardVariants } from '@/hooks/useScrollAnimation';
import GlassCard from '@/components/ui/GlassCard';

// ── 레벨 색상 매핑 ──────────────────────────
const levelColors: Record<string, string> = {
  // 한국어
  '입문': 'text-emerald-400 bg-emerald-400/10 border border-emerald-400/20',
  '중급': 'text-blue-400 bg-blue-400/10 border border-blue-400/20',
  '관리자': 'text-purple-400 bg-purple-400/10 border border-purple-400/20',
  // 영어
  'Beginner': 'text-emerald-400 bg-emerald-400/10 border border-emerald-400/20',
  'Intermediate': 'text-blue-400 bg-blue-400/10 border border-blue-400/20',
  'Manager': 'text-purple-400 bg-purple-400/10 border border-purple-400/20',
  // 중국어
  '初级': 'text-emerald-400 bg-emerald-400/10 border border-emerald-400/20',
  '中级': 'text-blue-400 bg-blue-400/10 border border-blue-400/20',
  '管理层': 'text-purple-400 bg-purple-400/10 border border-purple-400/20',
  // 힌디어
  'शुरुआती': 'text-emerald-400 bg-emerald-400/10 border border-emerald-400/20',
  'मध्यवर्ती': 'text-blue-400 bg-blue-400/10 border border-blue-400/20',
  'प्रबंधक': 'text-purple-400 bg-purple-400/10 border border-purple-400/20',
};

export default function EducationPage() {
  const { t } = useLanguage();
  const edu = t.education;

  // 스크롤 애니메이션 훅
  const headerAnim   = useScrollAnimation();
  const coursesAnim  = useScrollAnimation();
  const certAnim     = useScrollAnimation();
  const stepsAnim    = useScrollAnimation();
  const ctaAnim      = useScrollAnimation();

  return (
    <div className="min-h-screen pt-8 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">

      {/* ── 페이지 헤더 ── */}
      <motion.div
        ref={headerAnim.ref}
        variants={fadeUpVariants}
        initial="hidden"
        animate={headerAnim.isInView ? 'visible' : 'hidden'}
        className="mb-16 text-center"
      >
        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-brand-blue/10 text-brand-blue border border-brand-blue/20 mb-4">
          Education
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
          {edu.pageTitle}
        </h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          {edu.pageSubtitle}
        </p>
      </motion.div>

      {/* ── 코스 목록 ── */}
      <section className="mb-20">
        <motion.h2
          ref={coursesAnim.ref}
          variants={fadeUpVariants}
          initial="hidden"
          animate={coursesAnim.isInView ? 'visible' : 'hidden'}
          className="text-2xl font-bold text-white mb-8 text-center"
        >
          {edu.courseTitle}
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={coursesAnim.isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {edu.courses.map((course, idx) => (
            <motion.div key={idx} variants={cardVariants}>
              <GlassCard hover glow={idx === 1} className="h-full flex flex-col">
                {/* 카드 상단: 제목 + 레벨 배지 */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    {/* 아이콘 박스 */}
                    <div className="w-10 h-10 rounded-xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center flex-shrink-0">
                      <BookOpen size={18} className="text-brand-blue" />
                    </div>
                    <h3 className="text-lg font-semibold text-white">{course.title}</h3>
                  </div>
                  {/* 레벨 배지 */}
                  <span className={`text-xs font-medium px-2 py-1 rounded-full flex-shrink-0 ${levelColors[course.level] || 'text-gray-400 bg-gray-400/10'}`}>
                    {course.level}
                  </span>
                </div>

                {/* 기간 */}
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                  <Clock size={14} />
                  <span>{course.duration}</span>
                </div>

                {/* 설명 */}
                <p className="text-gray-400 text-sm mb-5 flex-grow">{course.desc}</p>

                {/* 커리큘럼 주제 */}
                <div className="space-y-2">
                  {course.topics.map((topic, tIdx) => (
                    <div key={tIdx} className="flex items-center gap-2 text-sm text-gray-300">
                      <CheckCircle size={14} className="text-brand-blue flex-shrink-0" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>

                {/* 자세히 보기 버튼 */}
                <div className="mt-6 pt-4 border-t border-white/5">
                  <Link
                    href="/contact"
                    className="flex items-center gap-2 text-sm text-brand-blue hover:text-blue-300 transition-colors group"
                  >
                    <span>{t.common.learnMore}</span>
                    <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── 자격증 취득 안내 ── */}
      <section className="mb-20">
        <motion.div
          ref={certAnim.ref}
          variants={fadeUpVariants}
          initial="hidden"
          animate={certAnim.isInView ? 'visible' : 'hidden'}
          className="text-center mb-12"
        >
          {/* 자격증 아이콘 */}
          <div className="w-16 h-16 rounded-2xl bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center mx-auto mb-4">
            <Award size={28} className="text-brand-blue" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">{edu.certTitle}</h2>
          <p className="text-gray-400 max-w-xl mx-auto">{edu.certDesc}</p>
        </motion.div>

        {/* 자격증 취득 단계 */}
        <motion.div
          ref={stepsAnim.ref}
          variants={containerVariants}
          initial="hidden"
          animate={stepsAnim.isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {edu.certSteps.map((step, idx) => (
            <motion.div key={idx} variants={cardVariants} className="relative">
              {/* 연결선 (마지막 제외) */}
              {idx < edu.certSteps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-brand-blue/40 to-transparent z-0 -translate-y-1/2" />
              )}
              <GlassCard className="relative z-10 text-center">
                {/* 단계 번호 */}
                <div className="w-10 h-10 rounded-full bg-brand-blue/20 border border-brand-blue/30 flex items-center justify-center mx-auto mb-3">
                  <span className="text-brand-blue font-bold text-sm">{idx + 1}</span>
                </div>
                <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ── 수강 신청 CTA ── */}
      <motion.div
        ref={ctaAnim.ref}
        variants={fadeUpVariants}
        initial="hidden"
        animate={ctaAnim.isInView ? 'visible' : 'hidden'}
      >
        <GlassCard variant="blue" className="text-center py-12">
          {/* 배경 글로우 */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-32 bg-brand-blue/20 blur-3xl rounded-full" />
          </div>

          <div className="relative z-10">
            <BarChart size={32} className="text-brand-blue mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">{edu.applyTitle}</h2>
            <p className="text-gray-300 mb-8 max-w-md mx-auto">{edu.applyDesc}</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3 bg-brand-blue hover:bg-blue-500 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105 shadow-lg shadow-brand-blue/25"
            >
              {edu.applyButton}
              <ArrowRight size={16} />
            </Link>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}

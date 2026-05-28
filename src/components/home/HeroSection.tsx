'use client';

// =============================================
// 홈페이지 히어로 섹션
// - 타이핑 애니메이션 제목
// - 배경 그리드 + 글로우 효과
// - CTA 버튼 2개
// =============================================

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Shield, Zap } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import TypingAnimation from '@/components/ui/TypingAnimation';

export default function HeroSection() {
  const { t } = useLanguage();
  const [titleDone, setTitleDone] = useState(false);

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden hero-glow">
      {/* ===========================
          배경 요소들
      =========================== */}
      {/* 그리드 패턴 */}
      <div className="absolute inset-0 bg-grid opacity-100 pointer-events-none" />

      {/* 중앙 블루 글로우 */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[600px] h-[400px] rounded-full
                      bg-blue-600/[0.07] blur-[120px] pointer-events-none" />

      {/* 우상단 퍼플 글로우 */}
      <div className="absolute top-0 right-0
                      w-[400px] h-[400px] rounded-full
                      bg-violet-600/[0.04] blur-[100px] pointer-events-none" />

      {/* 스캔 라인 효과 */}
      <div className="scan-line" />

      {/* ===========================
          메인 콘텐츠
      =========================== */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto py-20">
        {/* 상단 배지 */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                     bg-blue-500/10 border border-blue-500/20 text-blue-400
                     text-xs font-medium mb-8"
        >
          <Sparkles size={12} className="animate-pulse" />
          <span>{t.home.heroTagline.replace('# ', '')}</span>
        </motion.div>

        {/* 메인 타이틀 */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl
                     font-black leading-[1.1] tracking-tight mb-6"
        >
          {/* 첫 번째 줄 - 흰색 */}
          <span className="block text-white mb-1">
            {t.home.heroTitle1}
          </span>
          {/* 두 번째 줄 - 그라디언트 (타이핑 효과) */}
          <span className="block text-gradient">
            <TypingAnimation
              text={t.home.heroTitle2}
              speed={80}
              delay={800}
              onComplete={() => setTitleDone(true)}
            />
          </span>
          {/* 세 번째 줄 - 흰색 */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: titleDone ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="block text-white/80 mt-1"
          >
            {t.home.heroTitle3}
          </motion.span>
        </motion.h1>

        {/* 설명 텍스트 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="text-[#7070A0] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10"
        >
          {t.home.heroDesc}
        </motion.p>

        {/* CTA 버튼 그룹 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* 기본 버튼 */}
          <Link href="/ai-chat" className="btn-primary group">
            <Zap size={16} className="group-hover:animate-bounce" />
            {t.home.heroCta1}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* 보조 버튼 */}
          <Link href="/education" className="btn-secondary group">
            {t.home.heroCta2}
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* 하단 신뢰 지표 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="flex flex-wrap items-center justify-center gap-6 mt-16"
        >
          {[
            { icon: Shield, text: '국제 공인 기관' },
            { icon: Sparkles, text: '10,000+ 수료생' },
            { icon: Zap, text: '15+ 협력 국가' },
          ].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-sm text-[#7070A0]">
              <Icon size={14} className="text-blue-400" />
              <span>{text}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ===========================
          장식용 플로팅 카드들
      =========================== */}
      {/* 우측 상단 플로팅 카드 */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        style={{ animation: 'float 5s ease-in-out infinite 2s' }}
        className="hidden xl:block absolute right-12 top-1/4 glass p-4 w-48"
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-[#7070A0]">AI 분석 중</span>
        </div>
        <div className="space-y-1.5">
          {[85, 92, 78].map((v, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className="h-1.5 flex-1 bg-white/[0.06] rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${v}%` }}
                  transition={{ delay: 2 + i * 0.2, duration: 0.8 }}
                  className="h-full bg-blue-500 rounded-full"
                />
              </div>
              <span className="text-[10px] text-[#7070A0]">{v}%</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 좌측 플로팅 카드 */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.7, duration: 0.8 }}
        style={{ animation: 'float 6s ease-in-out infinite 1s' }}
        className="hidden xl:block absolute left-12 bottom-1/3 glass p-4 w-44"
      >
        <div className="text-xs text-[#7070A0] mb-1">자격증 취득률</div>
        <div className="text-2xl font-bold text-white">96.4%</div>
        <div className="text-[10px] text-emerald-400 mt-1">↑ 전년 대비 +3.2%</div>
      </motion.div>
    </section>
  );
}

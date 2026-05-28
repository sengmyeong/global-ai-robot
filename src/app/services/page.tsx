'use client';

// =============================================
// 서비스 소개 페이지
// =============================================

import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation, containerVariants, cardVariants } from '@/hooks/useScrollAnimation';
import GlassCard from '@/components/ui/GlassCard';

export default function ServicesPage() {
  const { t } = useLanguage();
  const { ref: sRef, isInView: sInView } = useScrollAnimation();
  const { ref: pRef, isInView: pInView } = useScrollAnimation();

  return (
    <div className="page-enter max-w-5xl mx-auto px-6 py-12">
      {/* 헤더 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16"
      >
        <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">Services</span>
        <h1 className="text-4xl sm:text-5xl font-black text-white mt-2 mb-4">{t.services.pageTitle}</h1>
        <p className="text-[#7070A0] text-lg max-w-2xl leading-relaxed">{t.services.pageSubtitle}</p>
        <div className="divider mt-8" />
      </motion.div>

      {/* 서비스 카드 목록 */}
      <section ref={sRef} className="mb-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={sInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-6"
        >
          {t.services.serviceList.map((svc, i) => (
            <motion.div key={svc.title} variants={cardVariants}>
              <GlassCard variant="default" className="p-7 h-full flex flex-col">
                {/* 번호 배지 */}
                <div className="w-8 h-8 rounded-lg bg-blue-600/15 border border-blue-500/20
                                flex items-center justify-center text-blue-400 text-xs font-bold mb-5">
                  {String(i + 1).padStart(2, '0')}
                </div>

                {/* 제목 & 설명 */}
                <h3 className="text-lg font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-[#7070A0] text-sm mb-5 leading-relaxed">{svc.desc}</p>

                {/* 기능 목록 */}
                <ul className="space-y-2 flex-1">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-[#EEEEF8]">
                      <CheckCircle2 size={14} className="text-blue-400 flex-shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* 문의 링크 */}
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-blue-400 text-sm mt-5
                             hover:text-blue-300 transition-colors group"
                >
                  {t.common.contactUs}
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 이용 절차 */}
      <section ref={pRef} className="mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={pInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-10"
        >
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">Process</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2">{t.services.processTitle}</h2>
        </motion.div>

        <div className="relative">
          {/* 연결선 (데스크탑) */}
          <div className="hidden md:block absolute top-6 left-[12.5%] right-[12.5%] h-[1px]
                          bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {t.services.processSteps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                animate={pInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                {/* 단계 번호 */}
                <div className="w-12 h-12 rounded-full bg-blue-600/15 border border-blue-500/20
                                flex items-center justify-center mx-auto mb-3
                                text-blue-400 font-bold text-sm">
                  {i + 1}
                </div>
                <h4 className="font-semibold text-white text-sm mb-1">{step.title}</h4>
                <p className="text-[#7070A0] text-xs leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

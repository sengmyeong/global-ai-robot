'use client';

// =============================================
// 메인 홈 페이지
// 섹션: Hero → Features → Stats → CTA
// =============================================

import { useState, useEffect } from 'react';
import HeroSection    from '@/components/home/HeroSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import StatsSection   from '@/components/home/StatsSection';
import CTASection     from '@/components/home/CTASection';
import LoadingScreen  from '@/components/ui/LoadingScreen';

export default function HomePage() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* 초기 로딩 화면 (첫 방문 시만 표시) */}
      {loading && <LoadingScreen onComplete={() => setLoading(false)} />}

      <div className="page-enter">
        {/* 히어로 섹션 */}
        <HeroSection />

        {/* 기능 소개 섹션 */}
        <FeaturesSection />

        {/* 통계 섹션 */}
        <StatsSection />

        {/* CTA 섹션 */}
        <CTASection />
      </div>
    </>
  );
}

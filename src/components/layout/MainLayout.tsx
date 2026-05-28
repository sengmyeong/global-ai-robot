'use client';

// =============================================
// 메인 레이아웃 래퍼
// - Sidebar + TopNav + 메인 콘텐츠 조합
// - 모바일 사이드바 토글 상태 관리
// =============================================

import { useState, useCallback } from 'react';
import { type ReactNode } from 'react';
import Sidebar from './Sidebar';
import TopNav from './TopNav';

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  // 모바일 사이드바 열림 상태
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openMenu  = useCallback(() => setIsMobileMenuOpen(true), []);
  const closeMenu = useCallback(() => setIsMobileMenuOpen(false), []);

  return (
    <div className="min-h-screen bg-[#07070E]">
      {/* 좌측 사이드바 */}
      <Sidebar
        isMobileOpen={isMobileMenuOpen}
        onMobileClose={closeMenu}
      />

      {/* 상단 네비게이션 */}
      <TopNav onMenuToggle={openMenu} />

      {/* 메인 콘텐츠 영역
          lg 이상: 사이드바 폭(260px)만큼 왼쪽 마진
          상단 네비게이션 높이(60px)만큼 위 마진 */}
      <main className="main-content pt-[60px] min-h-screen">
        {children}
      </main>
    </div>
  );
}

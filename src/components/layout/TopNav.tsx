'use client';

// =============================================
// 상단 네비게이션 바
// - 좌측: 모바일 햄버거 메뉴 + 현재 페이지 제목
// - 우측: 언어 전환 버튼
// =============================================

import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Menu, ChevronRight } from 'lucide-react';
import LanguageSwitcher from '@/components/ui/LanguageSwitcher';
import { useLanguage } from '@/contexts/LanguageContext';

interface TopNavProps {
  onMenuToggle: () => void; // 모바일 사이드바 토글
}

export default function TopNav({ onMenuToggle }: TopNavProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  // 현재 경로에 따른 페이지 제목 반환
  function getPageTitle(): string {
    const map: Record<string, string> = {
      '/':          t.nav.home,
      '/about':     t.nav.about,
      '/services':  t.nav.services,
      '/education': t.nav.education,
      '/contact':   t.nav.contact,
      '/ai-chat':   t.nav.aiChat,
    };
    return map[pathname] ?? '';
  }

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="
        fixed top-0 right-0 z-30
        h-[60px]
        left-0 lg:left-[260px]
        flex items-center justify-between
        px-4 sm:px-6
        bg-[#07070E]/80 backdrop-blur-xl
        border-b border-white/[0.06]
      "
    >
      {/* ===== 좌측: 메뉴 버튼 + 브레드크럼 ===== */}
      <div className="flex items-center gap-3">
        {/* 모바일 햄버거 버튼 */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-xl hover:bg-white/[0.07] text-[#7070A0] hover:text-white
                     transition-colors duration-200"
          aria-label="메뉴 열기"
        >
          <Menu size={20} />
        </button>

        {/* 브레드크럼 네비게이션 */}
        <nav className="flex items-center gap-1.5">
          {/* 회사명 (홈 아닌 경우) */}
          {pathname !== '/' && (
            <>
              <span className="text-xs text-[#3D3D60] hidden sm:block">
                {t.common.companyName}
              </span>
              <ChevronRight size={12} className="text-[#3D3D60] hidden sm:block" />
            </>
          )}
          {/* 현재 페이지명 */}
          <span className="text-sm font-medium text-[#EEEEF8]">
            {getPageTitle()}
          </span>
        </nav>
      </div>

      {/* ===== 우측: 언어 전환 버튼 ===== */}
      <div className="flex items-center gap-3">
        {/* AI 상태 표시 */}
        <div className="hidden sm:flex items-center gap-1.5 text-[10px] text-[#7070A0]">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
          AI Online
        </div>

        {/* 언어 전환 컴포넌트 */}
        <LanguageSwitcher />
      </div>
    </motion.header>
  );
}

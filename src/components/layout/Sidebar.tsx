'use client';

// =============================================
// 좌측 사이드바 네비게이션
// - 데스크탑: 고정 사이드바
// - 모바일: 드로어 슬라이드인
// =============================================

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home, Info, Briefcase, BookOpen, Mail,
  MessageSquare, Plus, ChevronRight, X, Bot,
  GraduationCap, Building2, Globe,
} from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

// 네비게이션 아이템 정의
const NAV_ITEMS = [
  { href: '/',           icon: Home,          key: 'home' as const },
  { href: '/about',      icon: Info,           key: 'about' as const },
  { href: '/services',   icon: Briefcase,      key: 'services' as const },
  { href: '/education',  icon: GraduationCap,  key: 'education' as const },
  { href: '/contact',    icon: Mail,           key: 'contact' as const },
  { href: '/ai-chat',    icon: MessageSquare,  key: 'aiChat' as const },
];

interface SidebarProps {
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

export default function Sidebar({ isMobileOpen, onMobileClose }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useLanguage();

  // 경로 변경 시 모바일 메뉴 닫기
  useEffect(() => {
    onMobileClose();
  }, [pathname, onMobileClose]);

  return (
    <>
      {/* ===========================
          모바일 오버레이 배경
      =========================== */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
            onClick={onMobileClose}
          />
        )}
      </AnimatePresence>

      {/* ===========================
          사이드바 본체
      =========================== */}
      {/* 데스크탑: 항상 표시 / 모바일: 드로어 */}
      <motion.aside
        initial={false}
        animate={{ x: isMobileOpen ? 0 : undefined }}
        className={`
          fixed top-0 left-0 h-full z-50
          w-[260px] flex flex-col
          bg-[#0A0A14] border-r border-white/[0.06]
          
          /* 모바일: 기본 숨김, 열릴 때 보임 */
          -translate-x-full lg:translate-x-0
          transition-transform duration-300 ease-in-out
          ${isMobileOpen ? '!translate-x-0' : ''}
        `}
      >
        {/* ----- 로고 영역 ----- */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
          <Link href="/" className="flex items-center gap-2.5 group">
            {/* AI 로고 아이콘 */}
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center
                            shadow-[0_0_15px_rgba(59,130,246,0.5)] group-hover:shadow-[0_0_25px_rgba(59,130,246,0.7)]
                            transition-shadow duration-300">
              <Bot size={18} className="text-white" />
            </div>
            {/* 회사명 */}
            <div>
              <span className="text-xs font-bold text-white leading-none block">
                GLOBAL AI
              </span>
              <span className="text-[10px] text-blue-400 leading-none mt-0.5 block">
                ROBOT ASSOC.
              </span>
            </div>
          </Link>

          {/* 모바일 닫기 버튼 */}
          <button
            onClick={onMobileClose}
            className="lg:hidden p-1.5 rounded-lg hover:bg-white/5 text-[#7070A0] hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* ----- AI 상담 빠른 시작 버튼 ----- */}
        <div className="px-3 pt-4">
          <Link
            href="/ai-chat"
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl
                       bg-blue-600/15 border border-blue-500/25
                       text-blue-400 text-sm font-medium
                       hover:bg-blue-600/25 hover:border-blue-500/40
                       transition-all duration-200 group"
          >
            <Plus size={16} className="group-hover:rotate-90 transition-transform duration-200" />
            <span>{t.nav.newChat}</span>
          </Link>
        </div>

        {/* ----- 네비게이션 메뉴 ----- */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          {/* 메뉴 섹션 레이블 */}
          <p className="text-[10px] font-semibold text-[#3D3D60] uppercase tracking-widest px-3 pb-2">
            Navigation
          </p>

          {NAV_ITEMS.map(({ href, icon: Icon, key }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`sidebar-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={17} className={isActive ? 'text-blue-400' : ''} />
                <span className="flex-1">{t.nav[key]}</span>
                {isActive && (
                  <ChevronRight size={14} className="text-blue-400 opacity-60" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* ----- 하단 정보 ----- */}
        <div className="px-3 py-4 border-t border-white/[0.06]">
          {/* 버전/상태 표시 */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/[0.05]">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-[#7070A0]">System Online</span>
            <Globe size={12} className="ml-auto text-[#3D3D60]" />
          </div>

          {/* 저작권 */}
          <p className="text-[10px] text-[#3D3D60] text-center mt-3">
            © 2024 Global AI Robot Assoc.
          </p>
        </div>
      </motion.aside>
    </>
  );
}

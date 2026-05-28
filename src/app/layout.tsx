// =============================================
// 루트 레이아웃 (모든 페이지에 공통 적용)
// Next.js App Router 방식
// =============================================

import type { Metadata, Viewport } from 'next';
import './globals.css';
import { LanguageProvider } from '@/contexts/LanguageContext';
import MainLayout from '@/components/layout/MainLayout';

// SEO 메타데이터 설정
export const metadata: Metadata = {
  title: {
    default: '글로벌AI로봇협회 | AI·로봇 전문 교육기관',
    template: '%s | 글로벌AI로봇협회',
  },
  description: '글로벌AI로봇협회는 인공지능·로봇공학 분야의 국제 공인 전문 교육기관입니다. AI 교육과정, 자격증 시험 및 발급, 기업 연수 서비스를 제공합니다.',
  keywords: ['AI 교육', '로봇공학', '인공지능 자격증', 'AI 전문가', '로봇 교육', 'AI 로봇 협회'],
  authors: [{ name: '글로벌AI로봇협회' }],
  creator: '글로벌AI로봇협회',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://globalai-robot.org',
    siteName: '글로벌AI로봇협회',
    title: '글로벌AI로봇협회 | AI·로봇 전문 교육기관',
    description: '인공지능·로봇공학 분야의 국제 공인 전문 교육기관',
  },
};

// 뷰포트 설정 (모바일 최적화)
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#07070E',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="dark">
      <body>
        {/* 언어 컨텍스트 프로바이더 */}
        <LanguageProvider>
          {/* 메인 레이아웃 (사이드바 + 네비게이션 포함) */}
          <MainLayout>
            {children}
          </MainLayout>
        </LanguageProvider>
      </body>
    </html>
  );
}

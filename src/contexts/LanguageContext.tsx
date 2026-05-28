'use client';

// =============================================
// 다국어 컨텍스트
// 사용법: const { t, lang, setLang } = useLanguage();
// =============================================

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from 'react';
import {
  translations,
  type Language,
  type Translations,
} from '@/lib/translations';

// 컨텍스트 타입 정의
interface LanguageContextType {
  lang: Language;                           // 현재 언어
  setLang: (lang: Language) => void;        // 언어 변경 함수
  t: Translations;                          // 번역 객체 (t.nav.home 형식으로 접근)
}

// 컨텍스트 생성 (기본값: 한국어)
const LanguageContext = createContext<LanguageContextType>({
  lang: 'ko',
  setLang: () => {},
  t: translations.ko,
});

// =============================================
// LanguageProvider - 앱 루트에서 감싸주세요
// =============================================
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('ko');

  // 언어 변경 함수 (localStorage에 저장)
  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
    // HTML lang 속성 업데이트 (SEO + 접근성)
    if (typeof document !== 'undefined') {
      document.documentElement.lang = newLang;
    }
  }, []);

  // 번역 객체 (언어 변경 시 자동 업데이트)
  const t = useMemo(() => translations[lang], [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// =============================================
// useLanguage 훅 - 컴포넌트에서 사용
// =============================================
export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

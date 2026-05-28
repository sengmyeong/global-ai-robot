'use client';

// =============================================
// 언어 전환 버튼 컴포넌트
// 우측 상단에 배치: 한국어 / English / 中文 / हिन्दी
// =============================================

import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { LANGUAGE_LABELS, type Language } from '@/lib/translations';

const LANGS: Language[] = ['ko', 'en', 'zh', 'hi'];

export default function LanguageSwitcher() {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/[0.07]">
      {LANGS.map((l) => (
        <motion.button
          key={l}
          onClick={() => setLang(l)}
          whileTap={{ scale: 0.95 }}
          className={`
            relative px-2.5 py-1 rounded-lg text-xs font-medium
            transition-colors duration-200
            ${l === lang
              ? 'text-white'
              : 'text-[#7070A0] hover:text-white/70'
            }
          `}
        >
          {/* 활성 언어 배경 */}
          {l === lang && (
            <motion.span
              layoutId="lang-active"
              className="absolute inset-0 bg-blue-600 rounded-lg"
              style={{ zIndex: 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          {/* 언어 라벨 */}
          <span className="relative z-10">{LANGUAGE_LABELS[l]}</span>
        </motion.button>
      ))}
    </div>
  );
}

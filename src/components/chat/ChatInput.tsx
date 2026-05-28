'use client';

// =============================================
// AI 채팅 입력창 컴포넌트
// ChatGPT/Claude 스타일의 채팅 인터페이스
// =============================================

import { useState, useRef, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Send, Loader2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading: boolean;
}

export default function ChatInput({ onSend, isLoading }: ChatInputProps) {
  const { t } = useLanguage();
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 전송 처리
  function handleSend() {
    const text = input.trim();
    if (!text || isLoading) return;
    onSend(text);
    setInput('');
    // textarea 높이 초기화
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }

  // Enter로 전송 (Shift+Enter는 줄바꿈)
  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  // textarea 자동 높이 조절
  function handleInput() {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 200)}px`;
  }

  return (
    <div className="relative">
      <div className="glass-strong rounded-2xl p-3 flex items-end gap-3">
        {/* 텍스트 입력 영역 */}
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => { setInput(e.target.value); handleInput(); }}
          onKeyDown={handleKeyDown}
          placeholder={t.aiChat.inputPlaceholder}
          rows={1}
          disabled={isLoading}
          className="flex-1 bg-transparent resize-none outline-none
                     text-white text-sm leading-relaxed
                     placeholder:text-[#3D3D60]
                     disabled:opacity-50
                     py-2 px-1 min-h-[40px] max-h-[200px]"
        />

        {/* 전송 버튼 */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleSend}
          disabled={!input.trim() || isLoading}
          className="w-9 h-9 flex-shrink-0 rounded-xl flex items-center justify-center
                     bg-blue-600 text-white
                     disabled:opacity-30 disabled:cursor-not-allowed
                     hover:bg-blue-500 transition-colors duration-200
                     shadow-[0_0_12px_rgba(59,130,246,0.4)]"
        >
          {isLoading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Send size={16} />
          )}
        </motion.button>
      </div>

      {/* 도움말 텍스트 */}
      <p className="text-center text-[10px] text-[#3D3D60] mt-2">
        Enter로 전송 · Shift+Enter로 줄바꿈
      </p>
    </div>
  );
}

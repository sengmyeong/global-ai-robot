'use client';

// =============================================
// AI 상담 페이지
// Anthropic API와 연동된 실시간 AI 채팅
// ChatGPT / Claude / Gemini 스타일 혼합 UI
// =============================================

import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Sparkles, AlertCircle } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import ChatInput from '@/components/chat/ChatInput';
import ChatMessage, { Message as ChatMsg } from '@/components/chat/ChatMessage';

// 메시지 타입 (ChatMessage 컴포넌트와 동일 구조)
type Message = ChatMsg;

// 빠른 질문 버튼 색상 순환
const chipColors = [
  'border-blue-400/30 hover:border-blue-400/60 hover:bg-blue-400/10 text-blue-300',
  'border-purple-400/30 hover:border-purple-400/60 hover:bg-purple-400/10 text-purple-300',
  'border-emerald-400/30 hover:border-emerald-400/60 hover:bg-emerald-400/10 text-emerald-300',
  'border-orange-400/30 hover:border-orange-400/60 hover:bg-orange-400/10 text-orange-300',
];

export default function AiChatPage() {
  const { t } = useLanguage();
  const chat = t.aiChat;

  // 채팅 상태
  const [messages, setMessages]     = useState<Message[]>([]);
  const [isLoading, setIsLoading]   = useState(false);
  const [error, setError]           = useState<string | null>(null);

  // 채팅창 자동 스크롤을 위한 ref
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 새 메시지 올 때마다 하단으로 스크롤
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // ── 메시지 전송 핸들러 ─────────────────────
  const handleSend = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;
    setError(null);

    // 사용자 메시지 추가
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
    };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setIsLoading(true);

    try {
      // API 호출
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
          systemPrompt: chat.systemPrompt,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'API request failed');
      }

      const data = await res.json();

      // AI 응답 메시지 추가
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.message,
      };
      setMessages(prev => [...prev, assistantMsg]);

    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMsg);
      // 오류 발생 시 사용자 메시지 제거 (재시도 가능하게)
      setMessages(prev => prev.filter(m => m.id !== userMsg.id));
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading, chat.systemPrompt]);

  // ── 채팅 초기화 ───────────────────────────
  const handleClear = () => {
    setMessages([]);
    setError(null);
  };

  // ── 빠른 질문 클릭 ────────────────────────
  const handleSuggestion = (text: string) => {
    handleSend(text);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] max-w-4xl mx-auto">

      {/* ── 헤더 영역 ── */}
      <div className="flex-shrink-0 px-4 pt-6 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles size={20} className="text-brand-blue" />
              {chat.pageTitle}
            </h1>
            <p className="text-sm text-gray-400 mt-0.5">{chat.pageSubtitle}</p>
          </div>

          {/* 채팅 초기화 버튼 (대화 있을 때만 표시) */}
          {messages.length > 0 && (
            <button
              onClick={handleClear}
              className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-400 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-400/10 border border-transparent hover:border-red-400/20"
            >
              <Trash2 size={13} />
              {chat.clearChat}
            </button>
          )}
        </div>
      </div>

      {/* ── 메시지 영역 ── */}
      <div className="flex-1 overflow-y-auto px-4 space-y-1 scrollbar-hide">

        {/* 빈 상태: 웰컴 화면 */}
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center h-full text-center py-12"
          >
            {/* 로고 글로우 */}
            <div className="relative mb-6">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-brand-blue/30 to-blue-600/20 border border-brand-blue/30 flex items-center justify-center mx-auto">
                <Sparkles size={32} className="text-brand-blue" />
              </div>
              {/* 글로우 효과 */}
              <div className="absolute inset-0 w-20 h-20 mx-auto rounded-3xl bg-brand-blue/20 blur-xl" />
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">{chat.welcomeTitle}</h2>
            <p className="text-gray-400 max-w-md text-sm leading-relaxed mb-8">
              {chat.welcomeDesc}
            </p>

            {/* 빠른 질문 버튼 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-lg">
              {chat.suggestions.map((suggestion, idx) => (
                <motion.button
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08 }}
                  onClick={() => handleSuggestion(suggestion)}
                  className={`px-4 py-3 rounded-xl border text-sm text-left transition-all duration-200 hover:scale-[1.02] ${chipColors[idx % chipColors.length]}`}
                >
                  {suggestion}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* 메시지 목록 */}
        <AnimatePresence initial={false}>
          {messages.map(msg => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChatMessage
                message={msg}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* 로딩 중 표시 (점 세 개 애니메이션) */}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start px-2 py-3"
          >
            <div className="flex items-center gap-3">
              {/* AI 아바타 */}
              <div className="w-8 h-8 rounded-xl bg-brand-blue/20 border border-brand-blue/30 flex items-center justify-center flex-shrink-0">
                <Sparkles size={14} className="text-brand-blue" />
              </div>
              {/* 점 세 개 애니메이션 */}
              <div className="flex gap-1 px-4 py-3 rounded-2xl rounded-tl-sm bg-white/5 border border-white/10">
                {[0, 1, 2].map(i => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* 오류 메시지 */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm mx-2 my-2"
          >
            <AlertCircle size={15} />
            <span>{error}</span>
          </motion.div>
        )}

        {/* 스크롤 앵커 */}
        <div ref={messagesEndRef} />
      </div>

      {/* ── 하단: 입력창 + 면책 문구 ── */}
      <div className="flex-shrink-0 px-4 pb-4 pt-2">
        {/* 채팅 입력창 */}
        <ChatInput
          onSend={handleSend}
          isLoading={isLoading}
        />
        {/* 면책 문구 */}
        <p className="text-center text-xs text-gray-600 mt-2">
          {chat.disclaimer}
        </p>
      </div>
    </div>
  );
}

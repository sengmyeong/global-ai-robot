'use client';

// =============================================
// 채팅 메시지 버블 컴포넌트
// =============================================

import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* 아바타 */}
      <div className={`
        w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center
        ${isUser
          ? 'bg-[#1E1E30] border border-white/10'
          : 'bg-blue-600 shadow-[0_0_12px_rgba(59,130,246,0.4)]'
        }
      `}>
        {isUser
          ? <User size={14} className="text-[#7070A0]" />
          : <Bot size={14} className="text-white" />
        }
      </div>

      {/* 메시지 버블 */}
      <div className={`
        max-w-[80%] px-4 py-3 text-sm leading-relaxed
        ${isUser
          ? 'chat-bubble-user text-white'
          : 'chat-bubble-ai text-[#EEEEF8]'
        }
      `}>
        {/* 줄바꿈 처리 */}
        {message.content.split('\n').map((line, i) => (
          <span key={i}>
            {line}
            {i < message.content.split('\n').length - 1 && <br />}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

// 로딩 중 점 애니메이션
export function TypingIndicator() {
  return (
    <div className="flex gap-3">
      {/* AI 아바타 */}
      <div className="w-8 h-8 rounded-full bg-blue-600 flex-shrink-0 flex items-center justify-center
                      shadow-[0_0_12px_rgba(59,130,246,0.4)]">
        <Bot size={14} className="text-white" />
      </div>
      {/* 점 애니메이션 */}
      <div className="chat-bubble-ai px-4 py-3 flex items-center gap-1.5">
        {[0, 0.15, 0.3].map((delay, i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.6, delay, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-[#7070A0] block"
          />
        ))}
      </div>
    </div>
  );
}

'use client';

// =============================================
// 타이핑 애니메이션 컴포넌트
// 텍스트를 한 글자씩 타이핑하는 효과
// 사용법: <TypingAnimation text="안녕하세요" speed={80} />
// =============================================

import { useState, useEffect, useRef } from 'react';

interface TypingAnimationProps {
  text: string;
  speed?: number;       // 타이핑 속도 (ms, 기본 60ms)
  delay?: number;       // 시작 지연 (ms, 기본 0)
  className?: string;
  showCursor?: boolean; // 커서 표시 여부
  onComplete?: () => void; // 완료 콜백
}

export default function TypingAnimation({
  text,
  speed = 60,
  delay = 0,
  className = '',
  showCursor = true,
  onComplete,
}: TypingAnimationProps) {
  const [displayText, setDisplayText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    // 시작 지연
    const startTimer = setTimeout(() => setStarted(true), delay);
    return () => clearTimeout(startTimer);
  }, [delay]);

  useEffect(() => {
    if (!started) return;

    // text가 바뀌면 초기화
    setDisplayText('');
    setIsComplete(false);

    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayText(text.slice(0, i + 1));
        i++;
      } else {
        setIsComplete(true);
        clearInterval(timer);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, started, onComplete]);

  return (
    <span className={className}>
      {displayText}
      {/* 타이핑 커서 */}
      {showCursor && (
        <span
          className={`typing-cursor ${isComplete ? '' : 'opacity-100'}`}
          style={{ opacity: isComplete ? undefined : 1 }}
        />
      )}
    </span>
  );
}

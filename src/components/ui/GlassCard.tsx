'use client';

// =============================================
// 글라스모피즘 카드 컴포넌트
// 사용법: <GlassCard className="...">내용</GlassCard>
// =============================================

import { motion, type HTMLMotionProps } from 'framer-motion';
import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  variant?: 'default' | 'blue' | 'elevated'; // 카드 스타일 변형
  hover?: boolean;     // 호버 효과 활성화
  glow?: boolean;      // 블루 글로우 효과
  className?: string;
}

export default function GlassCard({
  children,
  variant = 'default',
  hover = true,
  glow = false,
  className,
  ...props
}: GlassCardProps) {
  // 변형별 스타일
  const variantStyles = {
    default:  'glass',
    blue:     'glass-blue',
    elevated: 'glass-strong',
  };

  return (
    <motion.div
      className={cn(
        // 기본 글라스 스타일
        variantStyles[variant],
        // 호버 효과
        hover && 'card-hover cursor-default',
        // 글로우 효과
        glow && 'glow-blue',
        // 추가 클래스
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

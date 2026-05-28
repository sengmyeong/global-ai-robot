// =============================================
// 스크롤 애니메이션 훅
// Framer Motion의 useInView를 활용한 커스텀 훅
// 사용법: const { ref, isInView } = useScrollAnimation();
// =============================================

import { useRef } from 'react';
import { useInView } from 'framer-motion';

interface ScrollAnimationOptions {
  once?: boolean;      // true: 한 번만 실행 (기본값)
  amount?: number;     // 0~1: 요소가 얼마나 보여야 트리거 (기본 0.15)
  margin?: string;     // 마진 설정
}

export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const { once = true, amount = 0.15 } = options;
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount });

  return { ref, isInView };
}

// =============================================
// Framer Motion 공통 variants (애니메이션 설정)
// =============================================

// 아래에서 위로 페이드인
export const fadeUpVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

// 왼쪽에서 오른쪽으로 페이드인
export const fadeRightVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, delay, ease: 'easeOut' },
  }),
};

// 스케일 + 페이드인
export const scaleVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, delay, ease: 'easeOut' },
  }),
};

// 컨테이너 (stagger 자식 애니메이션용)
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

// 자식 카드용 variants
export const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

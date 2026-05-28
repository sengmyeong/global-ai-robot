// =============================================
// 유틸리티 함수 모음
// =============================================

// className 병합 (tailwind-merge 없이 간단하게)
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

// 숫자 카운터 애니메이션용 easing
export function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

// 지연 함수
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

import type { Config } from "tailwindcss";

const config: Config = {
  // darkMode는 class 기반으로 (기본 다크모드 적용)
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // =============================================
      // 커스텀 색상 팔레트
      // =============================================
      colors: {
        brand: {
          bg:        "#07070E",    // 메인 배경 (거의 검정)
          surface:   "#0D0D1A",    // 카드/섹션 배경
          elevated:  "#13131F",    // 높은 레이어 배경
          border:    "rgba(255,255,255,0.07)",
          blue:      "#3B82F6",    // 포인트 블루
          "blue-lt": "#60A5FA",    // 밝은 블루
          "blue-glow":"rgba(59,130,246,0.25)", // 블루 글로우
          text:      "#EEEEF8",    // 기본 텍스트
          muted:     "#7070A0",    // 보조 텍스트
          dim:       "#3D3D60",    // 약한 텍스트
        },
      },
      // =============================================
      // 폰트 패밀리
      // =============================================
      fontFamily: {
        sans: ["var(--font-noto)", "Noto Sans KR", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      // =============================================
      // 커스텀 애니메이션
      // =============================================
      animation: {
        "fade-in":      "fadeIn 0.6s ease-out forwards",
        "slide-up":     "slideUp 0.6s ease-out forwards",
        "slide-right":  "slideRight 0.4s ease-out forwards",
        "pulse-glow":   "pulseGlow 2s ease-in-out infinite",
        "grid-flow":    "gridFlow 20s linear infinite",
        "float":        "float 4s ease-in-out infinite",
        "scan":         "scan 3s ease-in-out infinite",
        "typing":       "typing 3s steps(30) infinite",
        "blink":        "blink 1s step-end infinite",
        "spin-slow":    "spin 8s linear infinite",
        "bounce-slow":  "bounce 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn:    { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp:   { "0%": { opacity: "0", transform: "translateY(30px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        slideRight:{ "0%": { opacity: "0", transform: "translateX(-20px)" }, "100%": { opacity: "1", transform: "translateX(0)" } },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(59,130,246,0.2)" },
          "50%":      { boxShadow: "0 0 40px rgba(59,130,246,0.5)" },
        },
        gridFlow:  { "0%": { transform: "translateY(0)" }, "100%": { transform: "translateY(60px)" } },
        float:     { "0%, 100%": { transform: "translateY(0px)" }, "50%": { transform: "translateY(-12px)" } },
        scan:      { "0%": { top: "-10%" }, "100%": { top: "110%" } },
        blink:     { "0%, 100%": { opacity: "1" }, "50%": { opacity: "0" } },
      },
      // 배경 블러 커스텀
      backdropBlur: { xs: "2px" },
    },
  },
  plugins: [],
};

export default config;

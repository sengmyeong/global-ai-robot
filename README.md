# 글로벌AI로봇협회 홈페이지

> Next.js 15 + TypeScript + Tailwind CSS + Framer Motion으로 제작된 생성형 AI 스타일의 미래형 홈페이지

---

## 📁 폴더 구조

```
global-ai-robot/
├── src/
│   ├── app/                    # Next.js App Router 페이지
│   │   ├── layout.tsx          # 루트 레이아웃 (SEO 메타데이터 포함)
│   │   ├── page.tsx            # 메인 홈 화면
│   │   ├── about/page.tsx      # 회사소개
│   │   ├── services/page.tsx   # 서비스 소개
│   │   ├── education/page.tsx  # 교육과정 소개
│   │   ├── contact/page.tsx    # 문의하기
│   │   ├── ai-chat/page.tsx    # AI 상담 채팅
│   │   ├── api/chat/route.ts   # AI 채팅 API 라우트
│   │   └── globals.css         # 글로벌 스타일 (CSS 변수, glassmorphism)
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── MainLayout.tsx  # 전체 레이아웃 (사이드바 + 탑네브)
│   │   │   ├── Sidebar.tsx     # 좌측 사이드바 메뉴
│   │   │   └── TopNav.tsx      # 상단 내비게이션 + 언어 전환
│   │   ├── ui/
│   │   │   ├── GlassCard.tsx       # 유리 효과 카드 컴포넌트
│   │   │   ├── LanguageSwitcher.tsx # 언어 전환 버튼 (한/영/중/힌)
│   │   │   ├── TypingAnimation.tsx  # 타이핑 애니메이션
│   │   │   └── LoadingScreen.tsx    # 초기 로딩 스플래시
│   │   ├── home/
│   │   │   ├── HeroSection.tsx     # 메인 히어로 섹션
│   │   │   ├── FeaturesSection.tsx # 특징 카드 그리드
│   │   │   ├── StatsSection.tsx    # 숫자 카운터 통계
│   │   │   └── CTASection.tsx      # CTA 행동 유도 섹션
│   │   └── chat/
│   │       ├── ChatInput.tsx    # 채팅 입력창
│   │       └── ChatMessage.tsx  # 채팅 메시지 버블
│   │
│   ├── contexts/
│   │   └── LanguageContext.tsx  # 언어 전환 컨텍스트 (전역 상태)
│   │
│   ├── hooks/
│   │   └── useScrollAnimation.ts # 스크롤 애니메이션 훅
│   │
│   └── lib/
│       ├── translations.ts  # 4개 언어 번역 데이터 (ko/en/zh/hi)
│       └── utils.ts         # 유틸리티 함수
│
├── .env.local.example   # 환경 변수 예제 파일
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.ts
```

---

## 🚀 설치 및 실행

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경 변수 설정

```bash
# .env.local.example을 .env.local로 복사
cp .env.local.example .env.local
```

`.env.local` 파일을 열고 Anthropic API 키를 입력하세요:

```env
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxxxxxxx
```

> API 키는 [Anthropic Console](https://console.anthropic.com)에서 발급받을 수 있습니다.
> AI 상담 기능을 사용하지 않는 경우 API 키 없이도 나머지 모든 페이지가 정상 동작합니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 열어 확인하세요.

### 4. 프로덕션 빌드

```bash
# 빌드
npm run build

# 빌드된 앱 실행
npm start
```

---

## 🛠️ 주요 커스터마이징 방법

### 회사 정보 변경

`src/lib/translations.ts` 파일에서 4개 언어의 텍스트를 수정하세요.

```ts
// 한국어 섹션 (ko)
const ko: Translations = {
  common: {
    companyName: '글로벌AI로봇협회',  // ← 회사명 변경
    tagline: '미래를 선도하는 AI 교육 전문기관',  // ← 슬로건 변경
    ...
  },
  ...
}
```

### 색상 변경

`tailwind.config.ts`에서 브랜드 색상을 변경하세요:

```ts
colors: {
  'brand-blue': '#3B82F6',  // ← 포인트 컬러 변경
  ...
}
```

### 페이지 추가

1. `src/app/새페이지/page.tsx` 파일 생성
2. `src/components/layout/Sidebar.tsx`의 `navItems` 배열에 항목 추가
3. `src/lib/translations.ts`에 번역 키 추가

---

## 🌐 지원 언어

| 언어 | 코드 | 버튼 레이블 |
|------|------|------------|
| 한국어 | `ko` | 한국어 |
| English | `en` | English |
| 中文 | `zh` | 中文 |
| हिन्दी | `hi` | हिन्दी |

---

## 📦 주요 패키지

| 패키지 | 버전 | 용도 |
|--------|------|------|
| next | 15.x | React 프레임워크 |
| react | 18.x | UI 라이브러리 |
| typescript | 5.x | 타입 안정성 |
| tailwindcss | 3.x | 유틸리티 CSS |
| framer-motion | 11.x | 애니메이션 |
| lucide-react | latest | 아이콘 |
| @anthropic-ai/sdk | latest | AI 채팅 API |

---

## 🔧 트러블슈팅

**빌드 오류: Module not found**
```bash
npm install  # 패키지 재설치
```

**AI 채팅이 작동하지 않음**
- `.env.local`에 `ANTHROPIC_API_KEY`가 설정되어 있는지 확인하세요.
- API 키는 `sk-ant-`로 시작해야 합니다.

**폰트가 로드되지 않음**
- 인터넷 연결을 확인하세요 (Google Fonts 사용).
- 방화벽이 fonts.googleapis.com을 차단하고 있을 수 있습니다.

---

## 📄 라이선스

글로벌AI로봇협회 내부용. 무단 배포 금지.

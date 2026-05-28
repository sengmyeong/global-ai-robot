// =============================================
// 글로벌AI로봇협회 - 다국어 번역 파일
// 지원 언어: 한국어(ko), English(en), 中文(zh), हिंदी(hi)
// 새 텍스트 추가 시 4개 언어 모두 추가해주세요
// =============================================

export type Language = 'ko' | 'en' | 'zh' | 'hi';

export const LANGUAGE_LABELS: Record<Language, string> = {
  ko: '한국어',
  en: 'English',
  zh: '中文',
  hi: 'हिन्दी',
};

// 번역 타입 정의
export interface Translations {
  // 공통
  common: {
    companyName: string;
    companyNameFull: string;
    tagline: string;
    learnMore: string;
    contactUs: string;
    startNow: string;
    viewAll: string;
    submit: string;
    sending: string;
    close: string;
    menu: string;
    loading: string;
  };
  // 네비게이션
  nav: {
    home: string;
    about: string;
    services: string;
    education: string;
    contact: string;
    aiChat: string;
    newChat: string;
  };
  // 홈 페이지
  home: {
    heroTagline: string;
    heroTitle1: string;
    heroTitle2: string;
    heroTitle3: string;
    heroDesc: string;
    heroCta1: string;
    heroCta2: string;
    featuresTitle: string;
    featuresSubtitle: string;
    features: Array<{ title: string; desc: string; icon: string }>;
    statsTitle: string;
    stats: Array<{ value: string; label: string }>;
    ctaTitle: string;
    ctaDesc: string;
    ctaButton: string;
    certTitle: string;
    certDesc: string;
  };
  // 회사소개
  about: {
    pageTitle: string;
    pageSubtitle: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    valuesTitle: string;
    values: Array<{ title: string; desc: string }>;
    historyTitle: string;
    history: Array<{ year: string; event: string }>;
    teamTitle: string;
    teamDesc: string;
    certBadge: string;
  };
  // 서비스
  services: {
    pageTitle: string;
    pageSubtitle: string;
    serviceList: Array<{ title: string; desc: string; features: string[] }>;
    processTitle: string;
    processSteps: Array<{ title: string; desc: string }>;
    partnerTitle: string;
  };
  // 교육과정
  education: {
    pageTitle: string;
    pageSubtitle: string;
    courseTitle: string;
    courses: Array<{
      title: string; level: string; duration: string; desc: string; topics: string[];
    }>;
    certTitle: string;
    certDesc: string;
    certSteps: Array<{ title: string; desc: string }>;
    applyTitle: string;
    applyDesc: string;
    applyButton: string;
  };
  // 문의하기
  contact: {
    pageTitle: string;
    pageSubtitle: string;
    form: {
      name: string; namePlaceholder: string;
      email: string; emailPlaceholder: string;
      phone: string; phonePlaceholder: string;
      subject: string; subjectPlaceholder: string;
      message: string; messagePlaceholder: string;
      submit: string; submitSuccess: string;
    };
    infoTitle: string;
    address: string; addressValue: string;
    phone: string; phoneValue: string;
    emailLabel: string; emailValue: string;
    hours: string; hoursValue: string;
  };
  // AI 상담
  aiChat: {
    pageTitle: string;
    pageSubtitle: string;
    welcomeTitle: string;
    welcomeDesc: string;
    inputPlaceholder: string;
    send: string;
    suggestions: string[];
    disclaimer: string;
    clearChat: string;
    systemPrompt: string;
  };
}

// =============================================
// 한국어 번역
// =============================================
const ko: Translations = {
  common: {
    companyName: '글로벌AI로봇협회',
    companyNameFull: '글로벌 AI 로봇 협회',
    tagline: '미래를 선도하는 AI 교육 전문기관',
    learnMore: '더 알아보기',
    contactUs: '문의하기',
    startNow: '지금 시작하기',
    viewAll: '전체 보기',
    submit: '제출하기',
    sending: '전송 중...',
    close: '닫기',
    menu: '메뉴',
    loading: '로딩 중...',
  },
  nav: {
    home: '홈',
    about: '회사소개',
    services: '서비스',
    education: '교육과정',
    contact: '문의하기',
    aiChat: 'AI 상담',
    newChat: '새 대화',
  },
  home: {
    heroTagline: '# AI 교육의 새로운 기준',
    heroTitle1: '미래를 이끄는',
    heroTitle2: 'AI 로봇 교육',
    heroTitle3: '전문기관',
    heroDesc: '글로벌AI로봇협회는 인공지능·로봇공학 분야의 국제 공인 교육기관입니다. 체계적인 교육과정과 공식 자격증 발급으로 미래 산업을 이끌 전문 인재를 양성합니다.',
    heroCta1: 'AI 상담 시작하기',
    heroCta2: '교육과정 보기',
    featuresTitle: '왜 글로벌AI로봇협회인가요?',
    featuresSubtitle: '검증된 교육 시스템과 국제 자격증으로 AI·로봇 분야의 전문가가 되세요.',
    features: [
      { title: '국제 공인 자격증', desc: '전 세계 인정받는 AI·로봇 분야 공식 자격증 발급 기관입니다.', icon: 'Award' },
      { title: 'AI 교육 커리큘럼', desc: '산업 현장 전문가가 설계한 실무 중심의 체계적인 교육과정을 제공합니다.', icon: 'Brain' },
      { title: '로봇공학 실습', desc: '최신 로봇 장비와 AI 플랫폼을 활용한 실습 교육으로 현장 역량을 강화합니다.', icon: 'Cpu' },
      { title: '글로벌 네트워크', desc: '15개국 이상의 파트너십을 통해 글로벌 취업 및 창업 기회를 연결합니다.', icon: 'Globe' },
      { title: '취업 연계 시스템', desc: 'AI·로봇 분야 100여 개 기업과 협력하여 수료 후 취업을 지원합니다.', icon: 'Briefcase' },
      { title: '온라인/오프라인 병행', desc: '바쁜 직장인도 수강 가능한 유연한 학습 환경을 제공합니다.', icon: 'Monitor' },
    ],
    statsTitle: '수치로 보는 글로벌AI로봇협회',
    stats: [
      { value: '10,000+', label: '누적 수료생' },
      { value: '50+',     label: '교육과정' },
      { value: '100+',    label: '파트너 기업' },
      { value: '15+',     label: '협력 국가' },
    ],
    ctaTitle: 'AI 시대의 전문가가 되세요',
    ctaDesc: '지금 바로 교육과정을 확인하고 AI·로봇 분야 전문가의 길을 시작하세요.',
    ctaButton: '교육과정 무료 상담',
    certTitle: '국제 공인 자격증',
    certDesc: '글로벌 표준의 AI·로봇 자격증으로 경력을 차별화하세요.',
  },
  about: {
    pageTitle: '회사소개',
    pageSubtitle: 'AI와 로봇공학 교육의 글로벌 스탠다드를 만들어가는 협회입니다.',
    missionTitle: '미션',
    missionText: 'AI와 로봇공학 교육의 글로벌 스탠다드를 제시하고, 모든 사람이 미래 기술을 배울 수 있는 환경을 만든다.',
    visionTitle: '비전',
    visionText: '2030년까지 글로벌 AI 로봇 분야 No.1 교육·자격증 기관으로 성장하여 10만 명의 전문 인재를 양성한다.',
    valuesTitle: '핵심 가치',
    values: [
      { title: '혁신 (Innovation)', desc: '끊임없이 새로운 교육 방식을 연구하고 도입합니다.' },
      { title: '신뢰 (Trust)', desc: '검증된 콘텐츠와 공인된 자격증으로 신뢰를 쌓습니다.' },
      { title: '포용 (Inclusion)', desc: '누구나 AI 교육에 접근할 수 있는 환경을 만듭니다.' },
      { title: '글로벌 (Global)', desc: '세계 무대에서 활약할 인재를 육성합니다.' },
    ],
    historyTitle: '연혁',
    history: [
      { year: '2018', event: '글로벌AI로봇협회 설립, 국내 AI 교육과정 론칭' },
      { year: '2019', event: 'AI 로봇 전문가 자격증 1호 발급, 1,000명 수료' },
      { year: '2020', event: '아시아 5개국 교육 파트너십 체결' },
      { year: '2021', event: '온라인 교육 플랫폼 런칭, 수강생 5,000명 달성' },
      { year: '2022', event: '유럽·북미 파트너십 확대, 15개국 진출' },
      { year: '2023', event: '누적 수료생 10,000명 달성, 100개 기업 파트너 확보' },
      { year: '2024', event: 'AI 기반 개인화 학습 시스템 도입, 글로벌 확장 가속화' },
    ],
    teamTitle: '전문가 팀',
    teamDesc: '산업 현장 전문가와 학계 연구자가 함께 최고의 교육을 설계합니다.',
    certBadge: '국제 공인 교육기관',
  },
  services: {
    pageTitle: '서비스',
    pageSubtitle: '글로벌AI로봇협회의 전문 서비스로 AI·로봇 분야의 목표를 달성하세요.',
    serviceList: [
      {
        title: 'AI 전문 교육과정',
        desc: '기초부터 심화까지 체계적인 AI 교육 프로그램을 제공합니다.',
        features: ['머신러닝·딥러닝', '자연어처리(NLP)', '컴퓨터 비전', 'AI 프로젝트 실습'],
      },
      {
        title: '로봇공학 교육',
        desc: '최신 로봇 기술을 실습과 함께 배우는 전문 교육과정입니다.',
        features: ['로봇 하드웨어 설계', 'ROS2 프로그래밍', '자율주행 기술', '산업용 로봇 활용'],
      },
      {
        title: '자격증 시험·발급',
        desc: '국제 공인 AI·로봇 전문가 자격증을 취득하세요.',
        features: ['AI 전문가 자격증', '로봇공학 전문가 자격증', 'AI 비즈니스 자격증', '국제 통용 인증서'],
      },
      {
        title: '기업 맞춤 연수',
        desc: '귀사의 임직원을 위한 맞춤형 AI·로봇 교육 프로그램입니다.',
        features: ['조직 맞춤 커리큘럼', '현장 실습 교육', '성과 측정 시스템', '지속 학습 지원'],
      },
    ],
    processTitle: '서비스 이용 절차',
    processSteps: [
      { title: '상담 신청', desc: '온라인 또는 전화로 무료 교육 상담을 신청합니다.' },
      { title: '과정 선택', desc: '전문 상담사와 함께 최적의 교육과정을 선택합니다.' },
      { title: '교육 시작', desc: '체계적인 커리큘럼으로 학습을 시작합니다.' },
      { title: '자격증 취득', desc: '시험 합격 후 국제 공인 자격증을 발급받습니다.' },
    ],
    partnerTitle: '파트너 기업',
  },
  education: {
    pageTitle: '교육과정',
    pageSubtitle: '목표에 맞는 최적의 AI·로봇 교육과정을 선택하세요.',
    courseTitle: '주요 교육과정',
    courses: [
      {
        title: 'AI 기초 과정',
        level: '입문',
        duration: '4주',
        desc: '프로그래밍 경험 없이도 수강 가능한 AI 입문 과정입니다.',
        topics: ['AI 개요 및 역사', 'Python 기초', '머신러닝 입문', '실습 프로젝트'],
      },
      {
        title: 'AI 전문가 과정',
        level: '중급',
        duration: '12주',
        desc: '딥러닝·NLP·CV를 아우르는 실무 중심 AI 전문가 양성 과정입니다.',
        topics: ['딥러닝·신경망', '자연어처리', '컴퓨터 비전', 'MLOps 실무'],
      },
      {
        title: '로봇공학 과정',
        level: '중급',
        duration: '16주',
        desc: '하드웨어부터 소프트웨어까지 로봇 개발의 모든 것을 배웁니다.',
        topics: ['로봇 메카트로닉스', 'ROS2 프로그래밍', '자율주행·SLAM', '산업용 로봇'],
      },
      {
        title: 'AI 비즈니스 과정',
        level: '관리자',
        duration: '6주',
        desc: 'AI를 비즈니스에 적용하려는 관리자·기획자를 위한 과정입니다.',
        topics: ['AI 전략 수립', 'AI 프로젝트 관리', 'AI 윤리·규제', '사례 연구'],
      },
    ],
    certTitle: '자격증 취득 방법',
    certDesc: '교육과정 수료 후 자격증 시험에 응시하여 국제 공인 자격증을 취득할 수 있습니다.',
    certSteps: [
      { title: '교육 수료', desc: '해당 과정을 80% 이상 수강하세요.' },
      { title: '시험 신청', desc: '온라인 또는 오프라인 시험을 선택하세요.' },
      { title: '시험 응시', desc: '필기·실기 시험을 통과하세요.' },
      { title: '자격증 수령', desc: '합격 후 국제 공인 자격증이 발급됩니다.' },
    ],
    applyTitle: '지금 수강 신청하세요',
    applyDesc: '무료 상담을 통해 나에게 맞는 교육과정을 찾아보세요.',
    applyButton: '수강 신청하기',
  },
  contact: {
    pageTitle: '문의하기',
    pageSubtitle: '궁금한 점이 있으신가요? 언제든지 문의해 주세요.',
    form: {
      name: '이름',
      namePlaceholder: '홍길동',
      email: '이메일',
      emailPlaceholder: 'example@email.com',
      phone: '연락처',
      phonePlaceholder: '010-0000-0000',
      subject: '문의 유형',
      subjectPlaceholder: '교육과정 문의, 자격증 문의, 기업 연수 문의...',
      message: '문의 내용',
      messagePlaceholder: '문의하실 내용을 자세히 적어주세요.',
      submit: '문의 보내기',
      submitSuccess: '문의가 성공적으로 전송되었습니다. 1~2 영업일 내에 답변드리겠습니다.',
    },
    infoTitle: '연락처 정보',
    address: '주소',
    addressValue: '서울특별시 강남구 테헤란로 123 글로벌AI타워 10F',
    phone: '전화',
    phoneValue: '02-1234-5678',
    emailLabel: '이메일',
    emailValue: 'info@globalai-robot.org',
    hours: '운영시간',
    hoursValue: '월–금 09:00–18:00 (한국시간)',
  },
  aiChat: {
    pageTitle: 'AI 상담',
    pageSubtitle: 'AI가 교육과정, 자격증, 수강 신청에 대해 안내해 드립니다.',
    welcomeTitle: '안녕하세요! AI 상담사입니다 👋',
    welcomeDesc: '글로벌AI로봇협회의 교육과정, 자격증, 수강 신청 등 무엇이든 물어보세요.',
    inputPlaceholder: '메시지를 입력하세요...',
    send: '전송',
    suggestions: [
      'AI 기초 과정은 어떤 내용인가요?',
      '자격증 취득 방법을 알려주세요',
      '기업 연수 프로그램이 있나요?',
      '수강 신청은 어떻게 하나요?',
    ],
    disclaimer: 'AI 상담사는 교육 정보를 안내합니다. 정확한 상담은 전문 상담사에게 문의하세요.',
    clearChat: '대화 초기화',
    systemPrompt: '당신은 글로벌AI로봇협회의 AI 상담사입니다. 한국어로 친절하고 전문적으로 답변하세요. 교육과정, 자격증, 수강 신청, 기업 연수 등에 대해 안내합니다. 모르는 내용은 "전문 상담사에게 문의해 주세요"라고 안내하세요.',
  },
};

// =============================================
// 영어 번역
// =============================================
const en: Translations = {
  common: {
    companyName: 'Global AI Robot Association',
    companyNameFull: 'Global AI Robot Association',
    tagline: 'Leading AI Education Institution for the Future',
    learnMore: 'Learn More',
    contactUs: 'Contact Us',
    startNow: 'Get Started',
    viewAll: 'View All',
    submit: 'Submit',
    sending: 'Sending...',
    close: 'Close',
    menu: 'Menu',
    loading: 'Loading...',
  },
  nav: {
    home: 'Home',
    about: 'About',
    services: 'Services',
    education: 'Education',
    contact: 'Contact',
    aiChat: 'AI Chat',
    newChat: 'New Chat',
  },
  home: {
    heroTagline: '# The New Standard in AI Education',
    heroTitle1: 'Leading the',
    heroTitle2: 'Future of',
    heroTitle3: 'AI & Robotics',
    heroDesc: 'Global AI Robot Association is an internationally accredited educational institution in AI and robotics. We develop future industry leaders through structured curricula and official certification programs.',
    heroCta1: 'Start AI Consultation',
    heroCta2: 'View Courses',
    featuresTitle: 'Why Global AI Robot Association?',
    featuresSubtitle: 'Become an AI & robotics expert with our proven education system and internationally recognized certifications.',
    features: [
      { title: 'International Certification', desc: 'Official AI & robotics certification body recognized worldwide.', icon: 'Award' },
      { title: 'AI Curriculum', desc: 'Practice-focused curricula designed by industry professionals.', icon: 'Brain' },
      { title: 'Robotics Hands-on', desc: 'Strengthen field competencies with the latest robots and AI platforms.', icon: 'Cpu' },
      { title: 'Global Network', desc: 'Connect to global job and startup opportunities through 15+ country partnerships.', icon: 'Globe' },
      { title: 'Job Placement', desc: 'Employment support through partnerships with 100+ AI & robotics companies.', icon: 'Briefcase' },
      { title: 'Hybrid Learning', desc: 'Flexible online/offline learning environment for working professionals.', icon: 'Monitor' },
    ],
    statsTitle: 'Global AI Robot Association by the Numbers',
    stats: [
      { value: '10,000+', label: 'Graduates' },
      { value: '50+',     label: 'Courses' },
      { value: '100+',    label: 'Partners' },
      { value: '15+',     label: 'Countries' },
    ],
    ctaTitle: 'Become an Expert for the AI Era',
    ctaDesc: 'Explore our programs and start your journey as an AI & robotics professional today.',
    ctaButton: 'Free Course Consultation',
    certTitle: 'Internationally Recognized Certifications',
    certDesc: 'Differentiate your career with global-standard AI & robotics certifications.',
  },
  about: {
    pageTitle: 'About Us',
    pageSubtitle: 'Setting the global standard for AI and robotics education.',
    missionTitle: 'Mission',
    missionText: 'To establish the global standard for AI and robotics education, creating an environment where anyone can learn future technologies.',
    visionTitle: 'Vision',
    visionText: 'To become the #1 global AI robotics education and certification institution by 2030, developing 100,000 professional talents.',
    valuesTitle: 'Core Values',
    values: [
      { title: 'Innovation', desc: 'Continuously researching and adopting new educational methods.' },
      { title: 'Trust', desc: 'Building credibility through verified content and accredited certifications.' },
      { title: 'Inclusion', desc: 'Creating an environment where anyone can access AI education.' },
      { title: 'Global', desc: 'Nurturing talent to thrive on the world stage.' },
    ],
    historyTitle: 'History',
    history: [
      { year: '2018', event: 'Founded Global AI Robot Association, launched domestic AI curriculum' },
      { year: '2019', event: 'Issued 1st AI Robotics Expert Certificate, 1,000 graduates' },
      { year: '2020', event: 'Established education partnerships across 5 Asian countries' },
      { year: '2021', event: 'Launched online learning platform, reached 5,000 students' },
      { year: '2022', event: 'Expanded to Europe & North America, entered 15 countries' },
      { year: '2023', event: '10,000 cumulative graduates, 100 corporate partners secured' },
      { year: '2024', event: 'Launched AI-powered personalized learning system, accelerated global expansion' },
    ],
    teamTitle: 'Expert Team',
    teamDesc: 'Industry professionals and academic researchers collaborate to design the finest education.',
    certBadge: 'Internationally Accredited Institution',
  },
  services: {
    pageTitle: 'Services',
    pageSubtitle: 'Achieve your AI & robotics goals with our professional services.',
    serviceList: [
      {
        title: 'AI Education Programs',
        desc: 'Structured AI programs from fundamentals to advanced levels.',
        features: ['Machine Learning & Deep Learning', 'Natural Language Processing', 'Computer Vision', 'AI Project Practicum'],
      },
      {
        title: 'Robotics Education',
        desc: 'Professional robotics curriculum combining theory and hands-on practice.',
        features: ['Robot Hardware Design', 'ROS2 Programming', 'Autonomous Navigation', 'Industrial Robots'],
      },
      {
        title: 'Certification Testing & Issuance',
        desc: 'Obtain internationally accredited AI & robotics certifications.',
        features: ['AI Expert Certificate', 'Robotics Expert Certificate', 'AI Business Certificate', 'Internationally Valid Credentials'],
      },
      {
        title: 'Corporate Training',
        desc: 'Customized AI & robotics training programs for your organization.',
        features: ['Custom Curriculum', 'On-site Practice Training', 'Performance Measurement', 'Continuous Learning Support'],
      },
    ],
    processTitle: 'How It Works',
    processSteps: [
      { title: 'Consultation', desc: 'Request a free educational consultation online or by phone.' },
      { title: 'Course Selection', desc: 'Choose the optimal program with a professional advisor.' },
      { title: 'Start Learning', desc: 'Begin learning with a structured curriculum.' },
      { title: 'Get Certified', desc: 'Receive your internationally accredited certificate after passing.' },
    ],
    partnerTitle: 'Partner Companies',
  },
  education: {
    pageTitle: 'Education',
    pageSubtitle: 'Choose the optimal AI & robotics program for your goals.',
    courseTitle: 'Featured Courses',
    courses: [
      {
        title: 'AI Fundamentals',
        level: 'Beginner',
        duration: '4 Weeks',
        desc: 'An introductory AI course with no programming experience required.',
        topics: ['AI Overview & History', 'Python Basics', 'Intro to Machine Learning', 'Practice Project'],
      },
      {
        title: 'AI Professional Course',
        level: 'Intermediate',
        duration: '12 Weeks',
        desc: 'A practice-focused AI expert program covering deep learning, NLP, and CV.',
        topics: ['Deep Learning & Neural Networks', 'NLP', 'Computer Vision', 'MLOps Practices'],
      },
      {
        title: 'Robotics Engineering',
        level: 'Intermediate',
        duration: '16 Weeks',
        desc: 'Master robotics development from hardware to software.',
        topics: ['Robot Mechatronics', 'ROS2 Programming', 'Autonomous Nav & SLAM', 'Industrial Robots'],
      },
      {
        title: 'AI Business Course',
        level: 'Manager',
        duration: '6 Weeks',
        desc: 'Designed for managers and planners who want to apply AI in business.',
        topics: ['AI Strategy', 'AI Project Management', 'AI Ethics & Regulation', 'Case Studies'],
      },
    ],
    certTitle: 'How to Get Certified',
    certDesc: 'After completing a course, sit for the certification exam to obtain an internationally accredited certificate.',
    certSteps: [
      { title: 'Complete Course', desc: 'Attend at least 80% of the course.' },
      { title: 'Register for Exam', desc: 'Choose online or offline examination.' },
      { title: 'Take the Exam', desc: 'Pass the written and practical exams.' },
      { title: 'Receive Certificate', desc: 'Your international certificate is issued upon passing.' },
    ],
    applyTitle: 'Enroll Today',
    applyDesc: 'Find the course that fits you with a free consultation.',
    applyButton: 'Enroll Now',
  },
  contact: {
    pageTitle: 'Contact Us',
    pageSubtitle: 'Have a question? We are here to help.',
    form: {
      name: 'Name',
      namePlaceholder: 'John Doe',
      email: 'Email',
      emailPlaceholder: 'example@email.com',
      phone: 'Phone',
      phonePlaceholder: '+82-10-0000-0000',
      subject: 'Inquiry Type',
      subjectPlaceholder: 'Course inquiry, Certification, Corporate training...',
      message: 'Message',
      messagePlaceholder: 'Please describe your inquiry in detail.',
      submit: 'Send Message',
      submitSuccess: 'Your message has been sent. We will reply within 1–2 business days.',
    },
    infoTitle: 'Contact Information',
    address: 'Address',
    addressValue: 'Global AI Tower 10F, 123 Teheran-ro, Gangnam-gu, Seoul',
    phone: 'Phone',
    phoneValue: '+82-2-1234-5678',
    emailLabel: 'Email',
    emailValue: 'info@globalai-robot.org',
    hours: 'Business Hours',
    hoursValue: 'Mon–Fri 09:00–18:00 (KST)',
  },
  aiChat: {
    pageTitle: 'AI Consultation',
    pageSubtitle: 'Our AI assistant guides you on courses, certifications, and enrollment.',
    welcomeTitle: 'Hello! I\'m your AI Advisor 👋',
    welcomeDesc: 'Ask me anything about Global AI Robot Association — courses, certifications, enrollment, and more.',
    inputPlaceholder: 'Type your message...',
    send: 'Send',
    suggestions: [
      'Tell me about the AI Fundamentals course',
      'How do I get certified?',
      'Do you offer corporate training?',
      'How do I enroll?',
    ],
    disclaimer: 'The AI advisor provides educational information. For detailed consultation, please contact our advisors.',
    clearChat: 'Clear Chat',
    systemPrompt: 'You are an AI advisor for the Global AI Robot Association. Respond in English, kindly and professionally. Guide users on courses, certifications, enrollment, and corporate training. If unsure, say "Please contact our professional advisors."',
  },
};

// =============================================
// 중국어 번역 (简体中文)
// =============================================
const zh: Translations = {
  common: {
    companyName: '全球AI机器人协会',
    companyNameFull: '全球AI机器人协会',
    tagline: '面向未来的AI教育领先机构',
    learnMore: '了解更多',
    contactUs: '联系我们',
    startNow: '立即开始',
    viewAll: '查看全部',
    submit: '提交',
    sending: '发送中...',
    close: '关闭',
    menu: '菜单',
    loading: '加载中...',
  },
  nav: {
    home: '首页',
    about: '关于我们',
    services: '服务',
    education: '教育课程',
    contact: '联系我们',
    aiChat: 'AI咨询',
    newChat: '新对话',
  },
  home: {
    heroTagline: '# AI教育新标准',
    heroTitle1: '引领',
    heroTitle2: 'AI机器人',
    heroTitle3: '教育未来',
    heroDesc: '全球AI机器人协会是人工智能和机器人工程领域的国际认证教育机构。通过系统化课程和官方证书认证，培养引领未来产业的专业人才。',
    heroCta1: '开始AI咨询',
    heroCta2: '查看课程',
    featuresTitle: '为什么选择我们？',
    featuresSubtitle: '通过经过验证的教育体系和国际认证，成为AI和机器人领域的专家。',
    features: [
      { title: '国际认证证书', desc: '在全球范围内获得认可的AI和机器人领域官方证书颁发机构。', icon: 'Award' },
      { title: 'AI课程体系', desc: '由行业专家设计的以实践为中心的系统化课程。', icon: 'Brain' },
      { title: '机器人实训', desc: '利用最新机器人设备和AI平台进行实践教育，强化现场能力。', icon: 'Cpu' },
      { title: '全球网络', desc: '通过15个以上国家的合作伙伴关系，连接全球就业和创业机会。', icon: 'Globe' },
      { title: '就业支持', desc: '与100多家AI机器人领域企业合作，为毕业生提供就业支持。', icon: 'Briefcase' },
      { title: '线上线下混合', desc: '为忙碌的职场人士提供灵活的学习环境。', icon: 'Monitor' },
    ],
    statsTitle: '数字见证实力',
    stats: [
      { value: '10,000+', label: '累计毕业生' },
      { value: '50+',     label: '课程数量' },
      { value: '100+',    label: '合作企业' },
      { value: '15+',     label: '合作国家' },
    ],
    ctaTitle: '成为AI时代的专家',
    ctaDesc: '立即查看课程，开始您的AI和机器人专业之路。',
    ctaButton: '免费课程咨询',
    certTitle: '国际认证证书',
    certDesc: '用全球标准的AI机器人证书提升您的职业竞争力。',
  },
  about: {
    pageTitle: '关于我们',
    pageSubtitle: '致力于打造AI和机器人教育的全球标准。',
    missionTitle: '使命',
    missionText: '建立AI和机器人教育的全球标准，创造人人都能学习未来技术的环境。',
    visionTitle: '愿景',
    visionText: '到2030年成为全球AI机器人领域No.1教育和认证机构，培养10万名专业人才。',
    valuesTitle: '核心价值',
    values: [
      { title: '创新 (Innovation)', desc: '不断研究和引入新的教育方式。' },
      { title: '信任 (Trust)', desc: '通过经过验证的内容和权威认证建立信誉。' },
      { title: '包容 (Inclusion)', desc: '创造人人都能接受AI教育的环境。' },
      { title: '全球化 (Global)', desc: '培养能在世界舞台上发光发热的人才。' },
    ],
    historyTitle: '发展历程',
    history: [
      { year: '2018', event: '全球AI机器人协会成立，推出国内AI课程' },
      { year: '2019', event: '颁发第1张AI机器人专家证书，1000名学员毕业' },
      { year: '2020', event: '与亚洲5个国家建立教育合作关系' },
      { year: '2021', event: '推出在线教育平台，学员突破5000人' },
      { year: '2022', event: '拓展欧洲和北美合作，进入15个国家' },
      { year: '2023', event: '累计毕业生突破10000人，获得100家企业合作伙伴' },
      { year: '2024', event: '引入基于AI的个性化学习系统，加速全球扩张' },
    ],
    teamTitle: '专业团队',
    teamDesc: '行业专家与学术研究人员共同设计顶尖教育课程。',
    certBadge: '国际认证教育机构',
  },
  services: {
    pageTitle: '服务',
    pageSubtitle: '借助我们的专业服务实现您的AI机器人目标。',
    serviceList: [
      {
        title: 'AI专业课程',
        desc: '从基础到高级的系统化AI教育课程。',
        features: ['机器学习与深度学习', '自然语言处理', '计算机视觉', 'AI项目实践'],
      },
      {
        title: '机器人工程课程',
        desc: '理论与实践相结合的专业机器人课程。',
        features: ['机器人硬件设计', 'ROS2编程', '自主导航技术', '工业机器人应用'],
      },
      {
        title: '证书考试与颁发',
        desc: '获取国际认可的AI机器人专业证书。',
        features: ['AI专家证书', '机器人工程专家证书', 'AI商业证书', '国际通用认证'],
      },
      {
        title: '企业定制培训',
        desc: '为贵公司员工量身定制的AI机器人培训。',
        features: ['定制化课程', '现场实践培训', '绩效评估系统', '持续学习支持'],
      },
    ],
    processTitle: '服务流程',
    processSteps: [
      { title: '申请咨询', desc: '通过在线或电话申请免费教育咨询。' },
      { title: '选择课程', desc: '与专业顾问一起选择最适合的课程。' },
      { title: '开始学习', desc: '按照系统化课程开始学习。' },
      { title: '获得证书', desc: '通过考试后颁发国际认可证书。' },
    ],
    partnerTitle: '合作企业',
  },
  education: {
    pageTitle: '教育课程',
    pageSubtitle: '选择最适合您目标的AI机器人课程。',
    courseTitle: '主要课程',
    courses: [
      {
        title: 'AI基础课程',
        level: '入门',
        duration: '4周',
        desc: '无需编程经验即可参加的AI入门课程。',
        topics: ['AI概述与历史', 'Python基础', '机器学习入门', '实践项目'],
      },
      {
        title: 'AI专业课程',
        level: '中级',
        duration: '12周',
        desc: '涵盖深度学习、NLP、CV的实践AI专家培养课程。',
        topics: ['深度学习与神经网络', '自然语言处理', '计算机视觉', 'MLOps实践'],
      },
      {
        title: '机器人工程课程',
        level: '中级',
        duration: '16周',
        desc: '从硬件到软件全方位掌握机器人开发。',
        topics: ['机器人机电一体化', 'ROS2编程', '自主导航与SLAM', '工业机器人'],
      },
      {
        title: 'AI商业课程',
        level: '管理者',
        duration: '6周',
        desc: '为希望将AI应用于业务的管理者和规划者设计的课程。',
        topics: ['AI战略制定', 'AI项目管理', 'AI伦理与法规', '案例研究'],
      },
    ],
    certTitle: '如何获得证书',
    certDesc: '完成课程后参加认证考试，即可获得国际认可证书。',
    certSteps: [
      { title: '完成课程', desc: '至少完成80%的课程内容。' },
      { title: '报名考试', desc: '选择在线或线下考试方式。' },
      { title: '参加考试', desc: '通过笔试和实操考试。' },
      { title: '获取证书', desc: '通过考试后颁发国际认可证书。' },
    ],
    applyTitle: '立即报名',
    applyDesc: '通过免费咨询找到最适合您的课程。',
    applyButton: '立即报名',
  },
  contact: {
    pageTitle: '联系我们',
    pageSubtitle: '有任何问题吗？随时联系我们。',
    form: {
      name: '姓名',
      namePlaceholder: '张三',
      email: '邮箱',
      emailPlaceholder: 'example@email.com',
      phone: '电话',
      phonePlaceholder: '+82-10-0000-0000',
      subject: '咨询类型',
      subjectPlaceholder: '课程咨询、证书咨询、企业培训...',
      message: '咨询内容',
      messagePlaceholder: '请详细描述您的咨询内容。',
      submit: '发送消息',
      submitSuccess: '您的消息已成功发送。我们将在1-2个工作日内回复。',
    },
    infoTitle: '联系方式',
    address: '地址',
    addressValue: '首尔市江南区德黑兰路123号 全球AI大厦10楼',
    phone: '电话',
    phoneValue: '+82-2-1234-5678',
    emailLabel: '邮箱',
    emailValue: 'info@globalai-robot.org',
    hours: '营业时间',
    hoursValue: '周一至周五 09:00–18:00 (韩国时间)',
  },
  aiChat: {
    pageTitle: 'AI咨询',
    pageSubtitle: 'AI助手为您提供课程、证书和报名等相关咨询服务。',
    welcomeTitle: '您好！我是AI咨询助手 👋',
    welcomeDesc: '欢迎咨询全球AI机器人协会的课程、证书、报名等任何问题。',
    inputPlaceholder: '请输入消息...',
    send: '发送',
    suggestions: [
      'AI基础课程包含哪些内容？',
      '如何获得证书？',
      '有企业培训项目吗？',
      '如何报名课程？',
    ],
    disclaimer: 'AI助手提供教育信息。如需详细咨询，请联系专业顾问。',
    clearChat: '清空对话',
    systemPrompt: '您是全球AI机器人协会的AI咨询助手。请用中文友好、专业地回答。为用户介绍课程、证书、报名、企业培训等信息。如果不确定，请说"请联系我们的专业顾问"。',
  },
};

// =============================================
// 힌디어 번역 (हिन्दी)
// =============================================
const hi: Translations = {
  common: {
    companyName: 'ग्लोबल AI रोबोट एसोसिएशन',
    companyNameFull: 'ग्लोबल AI रोबोट एसोसिएशन',
    tagline: 'भविष्य के लिए अग्रणी AI शिक्षा संस्थान',
    learnMore: 'और जानें',
    contactUs: 'संपर्क करें',
    startNow: 'अभी शुरू करें',
    viewAll: 'सभी देखें',
    submit: 'जमा करें',
    sending: 'भेजा जा रहा है...',
    close: 'बंद करें',
    menu: 'मेनू',
    loading: 'लोड हो रहा है...',
  },
  nav: {
    home: 'होम',
    about: 'हमारे बारे में',
    services: 'सेवाएं',
    education: 'शिक्षा',
    contact: 'संपर्क',
    aiChat: 'AI परामर्श',
    newChat: 'नई बातचीत',
  },
  home: {
    heroTagline: '# AI शिक्षा का नया मानक',
    heroTitle1: 'AI और रोबोटिक्स',
    heroTitle2: 'शिक्षा का',
    heroTitle3: 'नया मानक',
    heroDesc: 'ग्लोबल AI रोबोट एसोसिएशन AI और रोबोटिक्स क्षेत्र में एक अंतरराष्ट्रीय मान्यता प्राप्त शैक्षणिक संस्थान है। हम व्यवस्थित पाठ्यक्रम और आधिकारिक प्रमाणन कार्यक्रमों के माध्यम से भविष्य के उद्योग नेताओं को तैयार करते हैं।',
    heroCta1: 'AI परामर्श शुरू करें',
    heroCta2: 'पाठ्यक्रम देखें',
    featuresTitle: 'हमें क्यों चुनें?',
    featuresSubtitle: 'सिद्ध शिक्षा प्रणाली और अंतरराष्ट्रीय प्रमाणन के साथ AI और रोबोटिक्स विशेषज्ञ बनें।',
    features: [
      { title: 'अंतर्राष्ट्रीय प्रमाणन', desc: 'विश्व स्तर पर मान्यता प्राप्त AI और रोबोटिक्स प्रमाणन जारी करने वाला संस्थान।', icon: 'Award' },
      { title: 'AI पाठ्यक्रम', desc: 'उद्योग विशेषज्ञों द्वारा डिज़ाइन किया गया व्यावहारिक पाठ्यक्रम।', icon: 'Brain' },
      { title: 'रोबोटिक्स प्रशिक्षण', desc: 'नवीनतम रोबोट उपकरणों और AI प्लेटफ़ॉर्म के साथ व्यावहारिक शिक्षा।', icon: 'Cpu' },
      { title: 'वैश्विक नेटवर्क', desc: '15+ देशों की साझेदारी के माध्यम से वैश्विक रोजगार और स्टार्टअप अवसर।', icon: 'Globe' },
      { title: 'रोजगार सहायता', desc: '100+ AI रोबोटिक्स कंपनियों के साथ साझेदारी में रोजगार सहायता।', icon: 'Briefcase' },
      { title: 'हाइब्रिड लर्निंग', desc: 'कामकाजी पेशेवरों के लिए ऑनलाइन/ऑफ़लाइन लचीला सीखने का माहौल।', icon: 'Monitor' },
    ],
    statsTitle: 'संख्याओं में हमारी उपलब्धि',
    stats: [
      { value: '10,000+', label: 'स्नातक' },
      { value: '50+',     label: 'पाठ्यक्रम' },
      { value: '100+',    label: 'साझेदार' },
      { value: '15+',     label: 'देश' },
    ],
    ctaTitle: 'AI युग के विशेषज्ञ बनें',
    ctaDesc: 'आज ही हमारे पाठ्यक्रम देखें और AI रोबोटिक्स विशेषज्ञ के रूप में अपनी यात्रा शुरू करें।',
    ctaButton: 'मुफ्त पाठ्यक्रम परामर्श',
    certTitle: 'अंतर्राष्ट्रीय मान्यता प्राप्त प्रमाणन',
    certDesc: 'वैश्विक मानक AI रोबोटिक्स प्रमाणन के साथ अपना करियर अलग करें।',
  },
  about: {
    pageTitle: 'हमारे बारे में',
    pageSubtitle: 'AI और रोबोटिक्स शिक्षा का वैश्विक मानक स्थापित करना।',
    missionTitle: 'मिशन',
    missionText: 'AI और रोबोटिक्स शिक्षा का वैश्विक मानक स्थापित करना और ऐसा वातावरण बनाना जहाँ कोई भी भविष्य की तकनीकें सीख सके।',
    visionTitle: 'विज़न',
    visionText: '2030 तक वैश्विक AI रोबोटिक्स में नंबर 1 शिक्षा और प्रमाणन संस्थान बनना और 1 लाख पेशेवरों को तैयार करना।',
    valuesTitle: 'मूल मूल्य',
    values: [
      { title: 'नवाचार (Innovation)', desc: 'लगातार नई शिक्षण विधियों पर शोध और उन्हें अपनाना।' },
      { title: 'विश्वास (Trust)', desc: 'सत्यापित सामग्री और मान्यता प्राप्त प्रमाणन के माध्यम से विश्वसनीयता बनाना।' },
      { title: 'समावेश (Inclusion)', desc: 'ऐसा वातावरण बनाना जहाँ कोई भी AI शिक्षा तक पहुँच सके।' },
      { title: 'वैश्विक (Global)', desc: 'विश्व मंच पर सफल होने वाली प्रतिभाओं को पोषित करना।' },
    ],
    historyTitle: 'इतिहास',
    history: [
      { year: '2018', event: 'ग्लोबल AI रोबोट एसोसिएशन की स्थापना, AI पाठ्यक्रम लॉन्च' },
      { year: '2019', event: 'पहला AI रोबोटिक्स विशेषज्ञ प्रमाणन जारी, 1000 स्नातक' },
      { year: '2020', event: 'एशिया के 5 देशों में शिक्षा साझेदारी' },
      { year: '2021', event: 'ऑनलाइन लर्निंग प्लेटफॉर्म लॉन्च, 5000 छात्र' },
      { year: '2022', event: 'यूरोप और उत्तरी अमेरिका में विस्तार, 15 देश' },
      { year: '2023', event: '10,000 संचयी स्नातक, 100 कॉर्पोरेट साझेदार' },
      { year: '2024', event: 'AI-आधारित व्यक्तिगत शिक्षा प्रणाली, वैश्विक विस्तार' },
    ],
    teamTitle: 'विशेषज्ञ टीम',
    teamDesc: 'उद्योग पेशेवर और शैक्षणिक शोधकर्ता मिलकर सर्वश्रेष्ठ शिक्षा डिज़ाइन करते हैं।',
    certBadge: 'अंतर्राष्ट्रीय मान्यता प्राप्त संस्थान',
  },
  services: {
    pageTitle: 'सेवाएं',
    pageSubtitle: 'हमारी पेशेवर सेवाओं के साथ अपने AI रोबोटिक्स लक्ष्य प्राप्त करें।',
    serviceList: [
      {
        title: 'AI शिक्षा कार्यक्रम',
        desc: 'मूल बातों से लेकर उन्नत स्तर तक व्यवस्थित AI शिक्षा।',
        features: ['मशीन लर्निंग और डीप लर्निंग', 'प्राकृतिक भाषा प्रसंस्करण', 'कंप्यूटर विज़न', 'AI प्रोजेक्ट प्रैक्टिकम'],
      },
      {
        title: 'रोबोटिक्स शिक्षा',
        desc: 'सिद्धांत और व्यावहारिक प्रशिक्षण का संयोजन।',
        features: ['रोबोट हार्डवेयर डिज़ाइन', 'ROS2 प्रोग्रामिंग', 'स्वायत्त नेविगेशन', 'औद्योगिक रोबोट'],
      },
      {
        title: 'प्रमाणन परीक्षा और जारी करना',
        desc: 'अंतरराष्ट्रीय मान्यता प्राप्त AI रोबोटिक्स प्रमाणन प्राप्त करें।',
        features: ['AI विशेषज्ञ प्रमाणन', 'रोबोटिक्स विशेषज्ञ प्रमाणन', 'AI व्यवसाय प्रमाणन', 'अंतर्राष्ट्रीय मान्य क्रेडेंशियल'],
      },
      {
        title: 'कॉर्पोरेट प्रशिक्षण',
        desc: 'आपके संगठन के लिए कस्टमाइज़ AI रोबोटिक्स प्रशिक्षण।',
        features: ['कस्टम पाठ्यक्रम', 'ऑन-साइट प्रैक्टिकल', 'प्रदर्शन माप', 'निरंतर शिक्षा समर्थन'],
      },
    ],
    processTitle: 'कैसे काम करता है',
    processSteps: [
      { title: 'परामर्श', desc: 'ऑनलाइन या फोन पर मुफ्त शिक्षा परामर्श के लिए आवेदन करें।' },
      { title: 'पाठ्यक्रम चुनें', desc: 'पेशेवर सलाहकार के साथ सर्वोत्तम कार्यक्रम चुनें।' },
      { title: 'सीखना शुरू करें', desc: 'व्यवस्थित पाठ्यक्रम के साथ सीखना शुरू करें।' },
      { title: 'प्रमाणित हों', desc: 'उत्तीर्ण होने के बाद अंतर्राष्ट्रीय प्रमाणन प्राप्त करें।' },
    ],
    partnerTitle: 'साझेदार कंपनियाँ',
  },
  education: {
    pageTitle: 'शिक्षा',
    pageSubtitle: 'अपने लक्ष्यों के लिए सर्वोत्तम AI रोबोटिक्स पाठ्यक्रम चुनें।',
    courseTitle: 'प्रमुख पाठ्यक्रम',
    courses: [
      {
        title: 'AI मूल बातें',
        level: 'शुरुआती',
        duration: '4 सप्ताह',
        desc: 'बिना प्रोग्रामिंग अनुभव के भी शुरू कर सकते हैं।',
        topics: ['AI अवलोकन और इतिहास', 'Python मूल बातें', 'मशीन लर्निंग परिचय', 'प्रैक्टिस प्रोजेक्ट'],
      },
      {
        title: 'AI पेशेवर पाठ्यक्रम',
        level: 'मध्यवर्ती',
        duration: '12 सप्ताह',
        desc: 'डीप लर्निंग, NLP और CV को कवर करने वाला व्यावहारिक पाठ्यक्रम।',
        topics: ['डीप लर्निंग और न्यूरल नेटवर्क', 'NLP', 'कंप्यूटर विज़न', 'MLOps प्रथाएं'],
      },
      {
        title: 'रोबोटिक्स इंजीनियरिंग',
        level: 'मध्यवर्ती',
        duration: '16 सप्ताह',
        desc: 'हार्डवेयर से सॉफ्टवेयर तक रोबोट विकास में महारत।',
        topics: ['रोबोट मेकाट्रोनिक्स', 'ROS2 प्रोग्रामिंग', 'स्वायत्त नेविगेशन', 'औद्योगिक रोबोट'],
      },
      {
        title: 'AI व्यवसाय पाठ्यक्रम',
        level: 'प्रबंधक',
        duration: '6 सप्ताह',
        desc: 'व्यवसाय में AI लागू करने के लिए प्रबंधकों हेतु।',
        topics: ['AI रणनीति', 'AI प्रोजेक्ट प्रबंधन', 'AI नैतिकता और विनियमन', 'केस स्टडी'],
      },
    ],
    certTitle: 'प्रमाणन कैसे प्राप्त करें',
    certDesc: 'पाठ्यक्रम पूरा करने के बाद प्रमाणन परीक्षा दें और अंतरराष्ट्रीय प्रमाणन प्राप्त करें।',
    certSteps: [
      { title: 'पाठ्यक्रम पूरा करें', desc: 'कम से कम 80% पाठ्यक्रम पूरा करें।' },
      { title: 'परीक्षा के लिए पंजीकरण', desc: 'ऑनलाइन या ऑफलाइन परीक्षा चुनें।' },
      { title: 'परीक्षा दें', desc: 'लिखित और व्यावहारिक परीक्षा उत्तीर्ण करें।' },
      { title: 'प्रमाणन प्राप्त करें', desc: 'उत्तीर्ण होने के बाद अंतर्राष्ट्रीय प्रमाणन जारी किया जाता है।' },
    ],
    applyTitle: 'आज ही नामांकन करें',
    applyDesc: 'मुफ्त परामर्श के साथ अपने लिए सबसे उपयुक्त पाठ्यक्रम खोजें।',
    applyButton: 'अभी नामांकन करें',
  },
  contact: {
    pageTitle: 'संपर्क करें',
    pageSubtitle: 'कोई प्रश्न है? हम यहाँ मदद के लिए हैं।',
    form: {
      name: 'नाम',
      namePlaceholder: 'आपका नाम',
      email: 'ईमेल',
      emailPlaceholder: 'example@email.com',
      phone: 'फोन',
      phonePlaceholder: '+91-00000-00000',
      subject: 'पूछताछ का प्रकार',
      subjectPlaceholder: 'पाठ्यक्रम पूछताछ, प्रमाणन, कॉर्पोरेट प्रशिक्षण...',
      message: 'संदेश',
      messagePlaceholder: 'कृपया अपनी पूछताछ विस्तार से बताएं।',
      submit: 'संदेश भेजें',
      submitSuccess: 'आपका संदेश सफलतापूर्वक भेजा गया। हम 1-2 कार्य दिवसों में जवाब देंगे।',
    },
    infoTitle: 'संपर्क जानकारी',
    address: 'पता',
    addressValue: 'ग्लोबल AI टॉवर 10F, 123 तेहरान-रो, गंगनाम-गु, सियोल',
    phone: 'फोन',
    phoneValue: '+82-2-1234-5678',
    emailLabel: 'ईमेल',
    emailValue: 'info@globalai-robot.org',
    hours: 'कार्य समय',
    hoursValue: 'सोम–शुक्र 09:00–18:00 (कोरियाई समय)',
  },
  aiChat: {
    pageTitle: 'AI परामर्श',
    pageSubtitle: 'AI सहायक पाठ्यक्रम, प्रमाणन और नामांकन के बारे में मार्गदर्शन करता है।',
    welcomeTitle: 'नमस्ते! मैं आपका AI सलाहकार हूँ 👋',
    welcomeDesc: 'ग्लोबल AI रोबोट एसोसिएशन के पाठ्यक्रम, प्रमाणन, नामांकन के बारे में कुछ भी पूछें।',
    inputPlaceholder: 'अपना संदेश टाइप करें...',
    send: 'भेजें',
    suggestions: [
      'AI मूल पाठ्यक्रम के बारे में बताएं',
      'प्रमाणन कैसे प्राप्त करें?',
      'क्या कॉर्पोरेट प्रशिक्षण है?',
      'नामांकन कैसे करें?',
    ],
    disclaimer: 'AI सलाहकार शैक्षिक जानकारी प्रदान करता है। विस्तृत परामर्श के लिए हमारे सलाहकारों से संपर्क करें।',
    clearChat: 'बातचीत साफ करें',
    systemPrompt: 'आप ग्लोबल AI रोबोट एसोसिएशन के AI सलाहकार हैं। हिंदी में विनम्रता और पेशेवर तरीके से जवाब दें। पाठ्यक्रम, प्रमाणन, नामांकन और कॉर्पोरेट प्रशिक्षण के बारे में मार्गदर्शन करें। अनिश्चित होने पर कहें "कृपया हमारे विशेषज्ञ सलाहकारों से संपर्क करें।"',
  },
};

// =============================================
// 번역 객체 내보내기
// =============================================
export const translations: Record<Language, Translations> = { ko, en, zh, hi };

'use client';

// =============================================
// 문의하기 페이지
// 문의 폼 + 연락처 정보 2단 레이아웃
// =============================================

import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useScrollAnimation, fadeUpVariants, containerVariants, cardVariants } from '@/hooks/useScrollAnimation';
import GlassCard from '@/components/ui/GlassCard';

export default function ContactPage() {
  const { t } = useLanguage();
  const c = t.contact;

  // 폼 상태 관리
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess]       = useState(false);

  // 스크롤 애니메이션 훅
  const headerAnim  = useScrollAnimation();
  const contentAnim = useScrollAnimation();

  // 입력값 변경 핸들러
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // 폼 제출 핸들러 (실제 API 없이 UX 시뮬레이션)
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // 실제 배포 시 여기에 API 호출 추가
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  // 연락처 정보 리스트
  const contactItems = [
    { icon: MapPin, label: c.address,     value: c.addressValue },
    { icon: Phone,  label: c.phone,       value: c.phoneValue   },
    { icon: Mail,   label: c.emailLabel,  value: c.emailValue   },
    { icon: Clock,  label: c.hours,       value: c.hoursValue   },
  ];

  return (
    <div className="min-h-screen pt-8 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">

      {/* ── 페이지 헤더 ── */}
      <motion.div
        ref={headerAnim.ref}
        variants={fadeUpVariants}
        initial="hidden"
        animate={headerAnim.isInView ? 'visible' : 'hidden'}
        className="mb-16 text-center"
      >
        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-brand-blue/10 text-brand-blue border border-brand-blue/20 mb-4">
          Contact
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
          {c.pageTitle}
        </h1>
        <p className="text-lg text-gray-400 max-w-xl mx-auto">
          {c.pageSubtitle}
        </p>
      </motion.div>

      {/* ── 2단 레이아웃: 폼 + 연락처 ── */}
      <motion.div
        ref={contentAnim.ref}
        variants={containerVariants}
        initial="hidden"
        animate={contentAnim.isInView ? 'visible' : 'hidden'}
        className="grid grid-cols-1 lg:grid-cols-5 gap-8"
      >
        {/* ── 문의 폼 (왼쪽 3칸) ── */}
        <motion.div variants={cardVariants} className="lg:col-span-3">
          <GlassCard className="h-full">

            {/* 제출 성공 화면 */}
            {isSuccess ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200 }}
                  className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-4"
                >
                  <CheckCircle2 size={32} className="text-emerald-400" />
                </motion.div>
                <h3 className="text-xl font-bold text-white mb-2">{t.common.submit}</h3>
                <p className="text-gray-400 max-w-sm">{c.form.submitSuccess}</p>
                <button
                  onClick={() => { setIsSuccess(false); setFormData({ name:'', email:'', phone:'', subject:'', message:'' }); }}
                  className="mt-6 px-6 py-2 text-sm text-brand-blue border border-brand-blue/30 rounded-xl hover:bg-brand-blue/10 transition-colors"
                >
                  {t.common.close}
                </button>
              </div>
            ) : (
              /* 문의 폼 필드 */
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* 이름 + 이메일 */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">{c.form.name}</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={c.form.namePlaceholder}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-blue/50 focus:bg-white/8 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">{c.form.email}</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={c.form.emailPlaceholder}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-blue/50 focus:bg-white/8 transition-colors"
                    />
                  </div>
                </div>

                {/* 전화번호 */}
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">{c.form.phone}</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={c.form.phonePlaceholder}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-blue/50 focus:bg-white/8 transition-colors"
                  />
                </div>

                {/* 문의 유형 */}
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">{c.form.subject}</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder={c.form.subjectPlaceholder}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-blue/50 focus:bg-white/8 transition-colors"
                  />
                </div>

                {/* 메시지 */}
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">{c.form.message}</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={c.form.messagePlaceholder}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-brand-blue/50 focus:bg-white/8 transition-colors resize-none"
                  />
                </div>

                {/* 제출 버튼 */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-brand-blue hover:bg-blue-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 hover:scale-[1.01] shadow-lg shadow-brand-blue/25"
                >
                  {isSubmitting ? (
                    <>
                      {/* 로딩 스피너 */}
                      <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      <span>{t.common.sending}</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>{c.form.submit}</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </GlassCard>
        </motion.div>

        {/* ── 연락처 정보 (오른쪽 2칸) ── */}
        <motion.div variants={cardVariants} className="lg:col-span-2 flex flex-col gap-4">
          <GlassCard className="flex-1">
            <h2 className="text-lg font-semibold text-white mb-6">{c.infoTitle}</h2>
            <div className="space-y-5">
              {contactItems.map(({ icon: Icon, label, value }, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  {/* 아이콘 박스 */}
                  <div className="w-9 h-9 rounded-lg bg-brand-blue/10 border border-brand-blue/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon size={16} className="text-brand-blue" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                    <p className="text-sm text-gray-200">{value}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* AI 상담 바로가기 카드 */}
          <GlassCard variant="blue" className="text-center">
            <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-40 h-20 bg-brand-blue/30 blur-2xl" />
            </div>
            <div className="relative z-10">
              <p className="text-sm text-gray-300 mb-3">
                {t.aiChat.welcomeDesc}
              </p>
              <a
                href="/ai-chat"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-blue/20 hover:bg-brand-blue/30 border border-brand-blue/30 text-brand-blue font-medium rounded-xl transition-all duration-200 text-sm"
              >
                {t.nav.aiChat}
                <Send size={13} />
              </a>
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </div>
  );
}

import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';
import type {
  ExperienceLevel,
  FitnessGoal,
  PainArea,
  UserProfile,
} from '../types/fitguide';
import {
  isSupabaseMockMode,
  requestEmailOtp,
  verifyEmailOtp,
} from '../lib/supabase';

interface OnboardingScreenProps {
  onSkipToDemo: () => void;
  onCompleteAuth: (profile: UserProfile) => void;
}

const GOALS: { label: FitnessGoal; desc: string }[] = [
  { label: '근비대', desc: '탄탄한 근육량 증가' },
  { label: '체지방 감량', desc: '대사량 · 라인 정리' },
  { label: '근력 향상', desc: '기초 파워 · 3대 증량' },
  { label: '체형 교정', desc: '라운드 숄더 · 코어' },
];

const PAIN_AREAS: PainArea[] = ['없음', '무릎', '허리', '어깨', '손목'];
const LEVELS: ExperienceLevel[] = ['초급자', '중급자', '상급자'];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  onSkipToDemo,
  onCompleteAuth,
}) => {
  const [goal, setGoal] = useState<FitnessGoal>('근비대');
  const [cautionArea, setCautionArea] = useState<PainArea>('무릎');
  const [level, setLevel] = useState<ExperienceLevel>('초급자');

  const [email, setEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [allowMockFallback, setAllowMockFallback] = useState(false);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setErrorMsg('올바른 이메일 주소를 입력해 주세요.');
      return;
    }

    setLoading(true);
    const result = await requestEmailOtp(trimmedEmail);
    setLoading(false);

    if (result.ok) {
      setOtpSent(true);
      setAllowMockFallback(result.mockFallback);
      setStatusMsg(result.message);
    } else {
      setErrorMsg(result.message);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    const res = await verifyEmailOtp(email.trim(), otpCode, allowMockFallback);
    setLoading(false);

    if (!res.ok) {
      setErrorMsg(res.message);
      return;
    }

    const namePrefix = email.trim().split('@')[0] || '회원';
    onCompleteAuth({
      email: email.trim(),
      name: `${namePrefix}님`,
      goal,
      cautionArea,
      level,
      streakDays: 1,
      weeklyCompleted: [true, false, false, false, false, false, false],
      isDemoAccount: isSupabaseMockMode || allowMockFallback,
    });
  };

  return (
    <div className="flex flex-col min-h-full bg-slate-50 text-slate-900">
      {/* Top Bar with Skip CTA */}
      <header className="sticky top-0 z-20 flex items-center justify-between px-5 py-3.5 bg-slate-50/95 backdrop-blur-md border-b border-slate-200/70">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-extrabold text-sm flex items-center justify-center">
            F
          </div>
          <span className="font-bold text-base tracking-tight text-slate-900 whitespace-nowrap">
            핏가이드
          </span>
        </div>

        <button
          type="button"
          onClick={onSkipToDemo}
          className="min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
        >
          건너뛰기(Skip)
        </button>
      </header>

      <div className="flex-1 px-5 py-5 space-y-5">
        {/* Progress Commitment & Behavioral Reassurance */}
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span className="font-semibold text-blue-600">
              {otpSent ? '2/2 이메일 인증' : '1/2 30초 맞춤 신체 진단'}
            </span>
            <span>부상 예방 알고리즘 적용</span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: otpSent ? '100%' : '58%' }}
            />
          </div>
        </div>

        {/* Hero Headline */}
        <div className="space-y-1.5">
          <h1 className="text-[22px] font-bold leading-snug tracking-tight text-slate-900 text-balance">
            내 관절과 목표에 딱 맞는
            <br />
            안전 헬스 가이드를 시작하세요
          </h1>
          <p className="text-[13px] text-slate-600 leading-relaxed">
            불편한 부위를 선택하면 무리한 동작을 걸러내고 안전한 대체 운동을 자동으로 추천합니다.
          </p>
        </div>

        {/* Goal Selection */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Target className="w-4 h-4 text-blue-600" />
              <span>주요 운동 목표</span>
            </h2>
            <span className="text-xs text-slate-500">1개 선택</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {GOALS.map((item) => {
              const active = goal === item.label;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setGoal(item.label)}
                  className={`min-h-[56px] p-3 rounded-xl text-left border transition-all active:scale-[0.98] ${
                    active
                      ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                      : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                  }`}
                >
                  <div className="text-sm font-bold">{item.label}</div>
                  <div
                    className={`text-[11px] mt-0.5 ${
                      active ? 'text-blue-100' : 'text-slate-500'
                    }`}
                  >
                    {item.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Caution / Pain Area Selection */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>주의가 필요한 부위</span>
            </h2>
            <span className="text-xs text-emerald-700 font-medium">
              보호 모드 연동
            </span>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {PAIN_AREAS.map((area) => {
              const active = cautionArea === area;
              return (
                <button
                  key={area}
                  type="button"
                  onClick={() => setCautionArea(area)}
                  className={`min-h-[44px] rounded-xl text-xs font-semibold border transition-all whitespace-nowrap ${
                    active
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                  }`}
                >
                  {area}
                </button>
              );
            })}
          </div>
        </section>

        {/* Experience Level */}
        <section className="space-y-2">
          <h2 className="text-sm font-bold text-slate-900">운동 숙련도</h2>
          <div className="grid grid-cols-3 gap-2 p-1 bg-slate-200/70 rounded-xl">
            {LEVELS.map((lvl) => {
              const active = level === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`min-h-[40px] rounded-lg text-xs font-semibold transition-all ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </section>

        {/* Behavioral Preview Card */}
        <div className="rounded-2xl bg-blue-50/90 border border-blue-100 p-3.5 flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
          <p className="text-xs text-slate-700 leading-relaxed">
            <strong className="text-slate-900">{goal}</strong> 목표와{' '}
            <strong className="text-blue-700">
              {cautionArea === '없음' ? '전신 균형' : `${cautionArea} 보호`}
            </strong>{' '}
            기준으로 오늘 바로 따라 할 수 있는 3단계 자세 큐잉이 준비되었습니다.
          </p>
        </div>

        {/* Supabase Email OTP Auth Box */}
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3 shadow-xs">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-900">
                이메일 간편 시작 (OTP)
              </h2>
            </div>
            <span className="text-[11px] text-slate-400">비밀번호 없음</span>
          </div>

          <form onSubmit={handleSendOtp} className="space-y-2.5">
            <label className="block">
              <span className="sr-only">이메일 주소</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-[0.99] disabled:opacity-60 text-white text-sm font-semibold transition-all flex items-center justify-center gap-1.5"
            >
              <span>{loading && !otpSent ? '발송 중...' : otpSent ? '인증번호 다시 받기' : '인증번호 받기'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {otpSent && (
            <form onSubmit={handleVerifyOtp} className="pt-2 border-t border-slate-100 space-y-2.5">
              <label className="block">
                <span className="block text-xs font-medium text-slate-600 mb-1">
                  인증번호 6자리 입력
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="123456"
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center font-mono-num text-base tracking-[0.35em] text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/25 focus:border-blue-600"
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-[0.99] text-white text-sm font-semibold transition-all flex items-center justify-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{loading ? '확인 중...' : '인증 완료 및 시작하기'}</span>
              </button>
            </form>
          )}

          {statusMsg && (
            <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200/70 rounded-xl p-2.5 leading-relaxed">
              {statusMsg}
            </p>
          )}

          {errorMsg && (
            <p className="text-xs text-rose-700 bg-rose-50 border border-rose-200/70 rounded-xl p-2.5 leading-relaxed">
              {errorMsg}
            </p>
          )}
        </section>
      </div>
    </div>
  );
};

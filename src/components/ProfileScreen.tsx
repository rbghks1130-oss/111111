import React from 'react';
import {
  Award,
  CalendarDays,
  CheckCircle2,
  Flame,
  LogOut,
  ShieldCheck,
  User,
} from 'lucide-react';
import type {
  CompletedSession,
  ExperienceLevel,
  FitnessGoal,
  PainArea,
  UserProfile,
} from '../types/fitguide';
import { ACHIEVEMENT_BADGES } from '../data/mockData';

interface ProfileScreenProps {
  profile: UserProfile;
  history: CompletedSession[];
  onUpdateProfile: (patch: Partial<UserProfile>) => void;
  onResetToOnboarding: () => void;
}

const GOALS: FitnessGoal[] = ['근비대', '체지방 감량', '근력 향상', '체형 교정'];
const PAINS: PainArea[] = ['없음', '무릎', '허리', '어깨', '손목'];
const LEVELS: ExperienceLevel[] = ['초급자', '중급자', '상급자'];
const DAYS = ['월', '화', '수', '목', '금', '토', '일'];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  profile,
  history,
  onUpdateProfile,
  onResetToOnboarding,
}) => {
  const totalVolume = history.reduce((acc, h) => acc + h.totalVolumeKg, 0);

  return (
    <div className="flex flex-col min-h-full bg-slate-50 text-slate-900 pb-24">
      <header className="sticky top-0 z-20 px-5 py-3.5 bg-slate-50/95 backdrop-blur-md border-b border-slate-200/70 flex items-center justify-between">
        <h1 className="text-base font-bold text-slate-900">내 운동 프로필</h1>
        <button
          type="button"
          onClick={onResetToOnboarding}
          className="min-h-[40px] px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-rose-600 hover:bg-rose-50 flex items-center gap-1 transition-all"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>온보딩</span>
        </button>
      </header>

      <div className="px-5 pt-4 space-y-5">
        {/* Account Header Card */}
        <section className="rounded-2xl bg-white border border-slate-200 p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shrink-0">
              <User className="w-6 h-6" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h2 className="text-base font-bold text-slate-900 truncate">
                  {profile.name}
                </h2>
                <span className="text-[11px] font-semibold text-blue-600">
                  · {profile.level}
                </span>
              </div>
              <p className="text-xs text-slate-500 truncate">{profile.email}</p>
            </div>
          </div>
          <div className="text-right shrink-0">
            <div className="flex items-center justify-end gap-1 text-amber-600 font-bold text-sm font-mono-num">
              <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>{profile.streakDays}일</span>
            </div>
            <p className="text-[11px] text-slate-400">연속 출석</p>
          </div>
        </section>

        {/* Weekly Attendance & Total Volume Stats */}
        <section className="rounded-2xl bg-slate-900 text-white p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
              <CalendarDays className="w-4 h-4 text-blue-400" />
              이번 주 출석 체크
            </span>
            <span className="text-xs font-mono-num text-blue-300 font-semibold">
              누적 {totalVolume.toLocaleString()}kg
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-center">
            {DAYS.map((day, idx) => {
              const done = profile.weeklyCompleted[idx];
              return (
                <div key={day} className="space-y-1.5">
                  <div
                    className={`h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-colors ${
                      done
                        ? 'bg-blue-600 text-white'
                        : 'bg-white/10 text-slate-400'
                    }`}
                  >
                    {done ? <CheckCircle2 className="w-4 h-4" /> : day}
                  </div>
                  <span className="block text-[10px] text-slate-400">{day}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Live Editable Goal & Caution Settings */}
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>맞춤 신체 · 목표 설정</span>
            </h3>
            <span className="text-[11px] text-slate-400">실시간 반영</span>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-600">운동 목표</p>
            <div className="grid grid-cols-2 gap-1.5">
              {GOALS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => onUpdateProfile({ goal: g })}
                  className={`min-h-[40px] rounded-xl text-xs font-semibold border transition-all ${
                    profile.goal === g
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-600">
              주의 부위 (통증 대체 알고리즘)
            </p>
            <div className="grid grid-cols-5 gap-1.5">
              {PAINS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => onUpdateProfile({ cautionArea: p })}
                  className={`min-h-[40px] rounded-xl text-xs font-semibold border transition-all ${
                    profile.cautionArea === p
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-600">숙련도</p>
            <div className="grid grid-cols-3 gap-1.5">
              {LEVELS.map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onUpdateProfile({ level: lvl })}
                  className={`min-h-[40px] rounded-xl text-xs font-semibold border transition-all ${
                    profile.level === lvl
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Behavioral Psychology Badges */}
        <section className="space-y-2.5">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
            <Award className="w-4 h-4 text-blue-600" />
            <span>성취 배지</span>
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {ACHIEVEMENT_BADGES.map((badge) => (
              <div
                key={badge.id}
                className={`rounded-2xl p-3.5 border space-y-1 ${
                  badge.earned
                    ? 'bg-white border-slate-200'
                    : 'bg-slate-100/70 border-slate-200/60 opacity-65'
                }`}
              >
                <p className="text-xs font-bold text-slate-900">{badge.title}</p>
                <p className="text-[11px] text-slate-500">{badge.subtitle}</p>
                <p
                  className={`text-[10px] font-semibold pt-1 ${
                    badge.earned ? 'text-emerald-600' : 'text-slate-400'
                  }`}
                >
                  {badge.earned ? '획득 완료' : '진행 중'}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Workout History */}
        <section className="space-y-2.5">
          <h3 className="text-sm font-bold text-slate-900">최근 운동 기록</h3>
          <div className="rounded-2xl bg-white border border-slate-200 divide-y divide-slate-100">
            {history.map((item) => (
              <div
                key={item.id}
                className="p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-slate-500">
                    {item.dateLabel} · {item.bodyPart}
                  </p>
                  <p className="text-xs font-bold text-slate-900 truncate mt-0.5">
                    {item.exerciseName}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-bold font-mono-num text-blue-600">
                    {item.totalVolumeKg.toLocaleString()}kg
                  </p>
                  <p className="text-[11px] font-mono-num text-slate-500">
                    {item.totalSets}세트 · {item.durationLabel}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

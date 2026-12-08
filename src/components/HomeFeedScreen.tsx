import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronRight,
  Dumbbell,
  Flame,
  ScanLine,
  Search,
  ShieldCheck,
} from 'lucide-react';
import type {
  BodyPart,
  EquipmentType,
  Exercise,
  UserProfile,
} from '../types/fitguide';

interface HomeFeedScreenProps {
  profile: UserProfile;
  exercises: Exercise[];
  onSelectExercise: (exerciseId: string) => void;
  onOpenScan: () => void;
  onOpenProfile: () => void;
}

const BODY_PARTS: BodyPart[] = ['전체', '가슴', '등', '하체', '어깨', '팔'];
const EQUIPMENTS: EquipmentType[] = ['전체', '맨몸', '덤벨', '바벨', '머신'];

export const HomeFeedScreen: React.FC<HomeFeedScreenProps> = ({
  profile,
  exercises,
  onSelectExercise,
  onOpenScan,
  onOpenProfile,
}) => {
  const [selectedPart, setSelectedPart] = useState<BodyPart>('전체');
  const [selectedEquipment, setSelectedEquipment] = useState<EquipmentType>('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [safeOnly, setSafeOnly] = useState(false);

  const filteredExercises = useMemo(() => {
    return exercises.filter((ex) => {
      const matchPart = selectedPart === '전체' || ex.bodyPart === selectedPart;
      const matchEquip =
        selectedEquipment === '전체' || ex.equipment === selectedEquipment;
      const matchSearch =
        !searchQuery.trim() ||
        ex.name.includes(searchQuery.trim()) ||
        ex.primaryMuscles.some((m) => m.includes(searchQuery.trim()));
      const matchSafety =
        !safeOnly ||
        profile.cautionArea === '없음' ||
        !ex.cautionWarnings.includes(profile.cautionArea);
      return matchPart && matchEquip && matchSearch && matchSafety;
    });
  }, [exercises, selectedPart, selectedEquipment, searchQuery, safeOnly, profile.cautionArea]);

  const completedDaysCount = profile.weeklyCompleted.filter(Boolean).length;

  return (
    <div className="flex flex-col min-h-full bg-slate-50 text-slate-900 pb-24">
      {/* Compact Sticky Top Header */}
      <header className="sticky top-0 z-20 bg-slate-50/95 backdrop-blur-md border-b border-slate-200/70 px-5 py-3.5 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-medium text-slate-500">
            {profile.goal} 루틴 · {profile.level}
          </p>
          <h1 className="text-base font-bold text-slate-900 tracking-tight">
            안녕하세요, {profile.name}
          </h1>
        </div>

        <button
          type="button"
          onClick={onOpenProfile}
          className="min-h-[40px] px-2.5 py-1.5 rounded-xl bg-white border border-slate-200 flex items-center gap-1.5 text-xs font-bold text-slate-800 hover:border-slate-300 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
          aria-label="연속 출석 기록 보기"
        >
          <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
          <span className="tabular-nums">{profile.streakDays}일 연속</span>
        </button>
      </header>

      <div className="px-5 pt-4 space-y-5">
        {/* Behavioral Psychology Commitment & Protection Banner */}
        <section className="rounded-2xl bg-slate-900 text-white p-4 space-y-3 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-300">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>
                  {profile.cautionArea === '없음'
                    ? '전신 균형 코칭 활성화'
                    : `${profile.cautionArea} 보호 모드 작동 중`}
                </span>
              </div>
              <h2 className="text-base font-bold leading-snug text-balance">
                오늘 15분만 채우면 주간 목표 {completedDaysCount + 1}/5 달성
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenScan}
              className="min-h-[40px] px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-[0.97] text-xs font-semibold text-white flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-all"
            >
              <ScanLine className="w-3.5 h-3.5" />
              <span>기구 스캔</span>
            </button>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px] text-slate-300">
            <span>
              {profile.cautionArea === '없음'
                ? '모든 부위 자세 큐잉을 확인하세요'
                : `${profile.cautionArea} 부담 동작은 대체 운동을 함께 안내합니다`}
            </span>
            {profile.cautionArea !== '없음' && (
              <button
                type="button"
                onClick={() => setSafeOnly((prev) => !prev)}
                className={`px-2.5 py-1 rounded-lg font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  safeOnly
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-white/10 text-slate-200 hover:bg-white/15'
                }`}
              >
                {safeOnly ? '안전 동작만 ON' : '안전 동작만'}
              </button>
            )}
          </div>
        </section>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="운동 이름 또는 근육 부위 검색 (예: 스쿼트, 광배근)"
            className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-slate-200 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600"
          />
        </div>

        {/* Body Part Filter Tabs */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-slate-700">타깃 신체 부위</h3>
            <span className="text-[11px] text-slate-500 tabular-nums">
              {filteredExercises.length}개 운동
            </span>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {BODY_PARTS.map((part) => {
              const active = selectedPart === part;
              return (
                <button
                  key={part}
                  type="button"
                  onClick={() => setSelectedPart(part)}
                  className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {part}
                </button>
              );
            })}
          </div>

          {/* Equipment Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {EQUIPMENTS.map((equip) => {
              const active = selectedEquipment === equip;
              return (
                <button
                  key={equip}
                  type="button"
                  onClick={() => setSelectedEquipment(equip)}
                  className={`min-h-[36px] px-3 rounded-lg text-[11px] font-semibold transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-200/70 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {equip === '전체' ? '도구 전체' : equip}
                </button>
              );
            })}
          </div>
        </section>

        {/* Workout Feed Cards */}
        <section className="space-y-3">
          {filteredExercises.length === 0 ? (
            <div className="rounded-2xl bg-white border border-slate-200 p-8 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-800">
                조건에 맞는 운동이 없습니다
              </p>
              <p className="text-xs text-slate-500">
                부위나 도구 필터를 전체로 변경해 보세요.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedPart('전체');
                  setSelectedEquipment('전체');
                  setSearchQuery('');
                  setSafeOnly(false);
                }}
                className="mt-2 min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold"
              >
                필터 초기화
              </button>
            </div>
          ) : (
            filteredExercises.map((ex) => {
              const hasCaution =
                profile.cautionArea !== '없음' &&
                ex.cautionWarnings.includes(profile.cautionArea);

              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => onSelectExercise(ex.id)}
                  className="w-full text-left rounded-2xl bg-white border border-slate-200/90 overflow-hidden hover:border-blue-300 active:scale-[0.99] transition-all shadow-[0_1px_3px_rgba(15,23,42,0.04)]"
                >
                  {ex.imageUrl ? (
                    <div className="relative h-36 w-full bg-slate-200 overflow-hidden">
                      <img
                        src={ex.imageUrl}
                        alt={ex.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2 text-white">
                        <div>
                          <p className="text-[11px] text-slate-200 font-medium">
                            {ex.bodyPart} · {ex.equipment} · {ex.difficulty}
                          </p>
                          <h3 className="text-base font-bold leading-snug">
                            {ex.name}
                          </h3>
                        </div>
                        <span className="text-xs font-mono-num font-semibold text-blue-200 whitespace-nowrap shrink-0">
                          {ex.defaultSets}세트 × {ex.defaultReps}회
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="px-4 pt-3.5 pb-1 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 text-blue-600 flex items-center justify-center shrink-0">
                          <Dumbbell className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] text-slate-500 font-medium">
                            {ex.bodyPart} · {ex.equipment} · {ex.difficulty}
                          </p>
                          <h3 className="text-[15px] font-bold text-slate-900 truncate">
                            {ex.name}
                          </h3>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    </div>
                  )}

                  <div className="px-4 py-3 space-y-2">
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {ex.summary}
                    </p>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                      <span className="truncate">
                        주동근: {ex.primaryMuscles.join(', ')}
                      </span>
                      <span className="font-mono-num shrink-0 ml-2">
                        {ex.durationMin}분 · {ex.calories}kcal
                      </span>
                    </div>

                    {hasCaution && (
                      <div className="flex items-center gap-1.5 pt-1 text-[11px] font-semibold text-amber-700">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>
                          {profile.cautionArea} 주의 필요 · 상세 화면에서 대체 동작 확인
                        </span>
                      </div>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </section>
      </div>
    </div>
  );
};

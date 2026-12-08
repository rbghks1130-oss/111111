import React, { useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  SkipForward,
  Timer,
  Trophy,
} from 'lucide-react';
import type { CompletedSession, Exercise, WorkoutSet } from '../types/fitguide';

interface WorkoutLogScreenProps {
  activeExercise: Exercise;
  allExercises: Exercise[];
  onSwitchExercise: (exerciseId: string) => void;
  onCompleteWorkout: (session: CompletedSession) => void;
  onBackToHome: () => void;
}

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const WorkoutLogScreen: React.FC<WorkoutLogScreenProps> = ({
  activeExercise,
  allExercises,
  onSwitchExercise,
  onCompleteWorkout,
  onBackToHome,
}) => {
  const [elapsedSec, setElapsedSec] = useState(0);
  const [restDuration, setRestDuration] = useState(activeExercise.restSeconds);
  const [restRemaining, setRestRemaining] = useState(activeExercise.restSeconds);
  const [isRestRunning, setIsRestRunning] = useState(false);
  const [restFinishedFlash, setRestFinishedFlash] = useState(false);
  const [savedSummary, setSavedSummary] = useState<CompletedSession | null>(null);

  const [sets, setSets] = useState<WorkoutSet[]>(() =>
    Array.from({ length: activeExercise.defaultSets }, (_, i) => ({
      id: `${activeExercise.id}-set-${i + 1}`,
      setNumber: i + 1,
      weight: activeExercise.defaultWeight,
      reps: activeExercise.defaultReps,
      completed: false,
    }))
  );

  // Reset sets & rest timer when exercise switches
  useEffect(() => {
    setSets(
      Array.from({ length: activeExercise.defaultSets }, (_, i) => ({
        id: `${activeExercise.id}-set-${i + 1}-${Date.now()}`,
        setNumber: i + 1,
        weight: activeExercise.defaultWeight,
        reps: activeExercise.defaultReps,
        completed: false,
      }))
    );
    setRestDuration(activeExercise.restSeconds);
    setRestRemaining(activeExercise.restSeconds);
    setIsRestRunning(false);
    setRestFinishedFlash(false);
    setSavedSummary(null);
  }, [activeExercise]);

  // Elapsed workout timer
  useEffect(() => {
    if (savedSummary) return;
    const interval = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [savedSummary]);

  // Rest countdown timer
  useEffect(() => {
    if (!isRestRunning) return;
    const interval = window.setInterval(() => {
      setRestRemaining((prev) => {
        if (prev <= 1) {
          setIsRestRunning(false);
          setRestFinishedFlash(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isRestRunning]);

  const completedCount = sets.filter((s) => s.completed).length;
  const totalVolume = sets
    .filter((s) => s.completed)
    .reduce((acc, s) => acc + Math.max(s.weight, 1) * s.reps, 0);

  const handleToggleSet = (setId: string) => {
    setSets((prev) =>
      prev.map((s) => {
        if (s.id !== setId) return s;
        const nextCompleted = !s.completed;
        if (nextCompleted) {
          setRestRemaining(restDuration);
          setIsRestRunning(true);
          setRestFinishedFlash(false);
        }
        return { ...s, completed: nextCompleted };
      })
    );
  };

  const handleUpdateSet = (
    setId: string,
    field: 'weight' | 'reps',
    value: number
  ) => {
    setSets((prev) =>
      prev.map((s) =>
        s.id === setId ? { ...s, [field]: Math.max(0, value) } : s
      )
    );
  };

  const handleAddSet = () => {
    const last = sets[sets.length - 1];
    setSets((prev) => [
      ...prev,
      {
        id: `${activeExercise.id}-set-${prev.length + 1}-${Date.now()}`,
        setNumber: prev.length + 1,
        weight: last ? last.weight : activeExercise.defaultWeight,
        reps: last ? last.reps : activeExercise.defaultReps,
        completed: false,
      },
    ]);
  };

  const handleRemoveLastSet = () => {
    if (sets.length <= 1) return;
    setSets((prev) => prev.slice(0, -1));
  };

  const handleSelectRestPreset = (sec: number) => {
    setRestDuration(sec);
    setRestRemaining(sec);
    setIsRestRunning(true);
    setRestFinishedFlash(false);
  };

  const handleFinishSession = () => {
    const finishedSets = completedCount > 0 ? completedCount : sets.length;
    const volume =
      completedCount > 0
        ? totalVolume
        : sets.reduce((acc, s) => acc + Math.max(s.weight, 1) * s.reps, 0);

    const mins = Math.max(1, Math.round(elapsedSec / 60));
    const session: CompletedSession = {
      id: `session-${Date.now()}`,
      dateLabel: '방금 전',
      exerciseName: activeExercise.name,
      bodyPart: activeExercise.bodyPart,
      totalSets: finishedSets,
      totalVolumeKg: volume,
      durationLabel: `${mins}분`,
    };
    setIsRestRunning(false);
    setSavedSummary(session);
    onCompleteWorkout(session);
  };

  const progressRatio =
    restDuration > 0 ? Math.min(1, restRemaining / restDuration) : 0;
  const circleRadius = 44;
  const circumference = 2 * Math.PI * circleRadius;
  const strokeDashoffset = circumference * (1 - progressRatio);

  if (savedSummary) {
    return (
      <div className="flex flex-col min-h-full bg-slate-50 text-slate-900 px-5 py-8 pb-24 justify-center">
        <div className="rounded-3xl bg-white border border-slate-200 p-6 text-center space-y-5 shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-emerald-600">
              오늘의 루틴 완료 · 연속 출석 +1일
            </p>
            <h1 className="text-xl font-bold text-slate-900">
              {savedSummary.exerciseName} 기록 저장됨
            </h1>
            <p className="text-xs text-slate-500">
              꾸준한 기록이 가장 확실한 근성장의 지름길입니다.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-4 border border-slate-100">
            <div>
              <p className="text-[11px] text-slate-500">완료 세트</p>
              <p className="text-base font-bold font-mono-num text-slate-900">
                {savedSummary.totalSets}세트
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">총 볼륨</p>
              <p className="text-base font-bold font-mono-num text-blue-600">
                {savedSummary.totalVolumeKg.toLocaleString()}kg
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">소요 시간</p>
              <p className="text-base font-bold font-mono-num text-slate-900">
                {savedSummary.durationLabel}
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <button
              type="button"
              onClick={onBackToHome}
              className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition-all"
            >
              홈으로 돌아가기
            </button>
            <button
              type="button"
              onClick={() => setSavedSummary(null)}
              className="w-full h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-all"
            >
              추가 세트 계속 기록하기
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-full bg-slate-50 text-slate-900 pb-24">
      {/* Sticky Top Header with Elapsed Session Clock */}
      <header className="sticky top-0 z-20 px-5 py-3.5 bg-slate-50/95 backdrop-blur-md border-b border-slate-200/70 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-medium text-slate-500">
            실시간 운동 기록
          </p>
          <h1 className="text-base font-bold text-slate-900">
            {activeExercise.name}
          </h1>
        </div>
        <div className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-mono-num font-bold flex items-center gap-1.5">
          <Timer className="w-3.5 h-3.5 text-blue-400" />
          <span>{formatClock(elapsedSec)}</span>
        </div>
      </header>

      <div className="px-5 pt-4 space-y-5">
        {/* Quick Exercise Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {allExercises.slice(0, 6).map((ex) => {
            const active = ex.id === activeExercise.id;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => onSwitchExercise(ex.id)}
                className={`min-h-[36px] px-3 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
              >
                {ex.name}
              </button>
            );
          })}
        </div>

        {/* Rest Countdown Timer Card */}
        <section className="rounded-3xl bg-slate-900 text-white p-4 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-slate-400">
                세트 간 휴식 타이머
              </p>
              <p className="text-xs font-semibold text-blue-300 mt-0.5">
                {restFinishedFlash
                  ? '휴식 종료! 다음 세트를 시작하세요'
                  : isRestRunning
                  ? '휴식 카운트다운 진행 중'
                  : '세트 완료 시 자동 시작됩니다'}
              </p>
            </div>
            <div className="flex items-center gap-1">
              {[45, 60, 90, 120].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => handleSelectRestPreset(sec)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-mono-num font-semibold transition-colors ${
                    restDuration === sec
                      ? 'bg-blue-600 text-white'
                      : 'bg-white/10 text-slate-300 hover:bg-white/15'
                  }`}
                >
                  {sec}초
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            {/* Circular SVG Timer Ring */}
            <div className="relative w-28 h-28 flex items-center justify-center shrink-0">
              <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r={circleRadius}
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="7"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={circleRadius}
                  fill="none"
                  stroke={restFinishedFlash ? '#10B981' : '#3B82F6'}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono-num text-xl font-bold tracking-tight">
                  {formatClock(restRemaining)}
                </span>
                <span className="text-[10px] text-slate-400">남은 휴식</span>
              </div>
            </div>

            {/* Timer Controls */}
            <div className="flex-1 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setRestRemaining((prev) => Math.max(0, prev - 15))
                  }
                  className="min-h-[40px] rounded-xl bg-white/10 hover:bg-white/15 text-xs font-mono-num font-semibold flex items-center justify-center gap-1"
                >
                  <Minus className="w-3.5 h-3.5" />
                  <span>15초</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRestRemaining((prev) => prev + 15)}
                  className="min-h-[40px] rounded-xl bg-white/10 hover:bg-white/15 text-xs font-mono-num font-semibold flex items-center justify-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>15초</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (restRemaining === 0) {
                      setRestRemaining(restDuration);
                    }
                    setRestFinishedFlash(false);
                    setIsRestRunning((prev) => !prev);
                  }}
                  className="min-h-[44px] rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  {isRestRunning ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>일시정지</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>시작</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsRestRunning(false);
                    setRestRemaining(0);
                    setRestFinishedFlash(true);
                  }}
                  className="min-h-[44px] rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold flex items-center justify-center gap-1"
                >
                  {restRemaining === 0 ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>리셋</span>
                    </>
                  ) : (
                    <>
                      <SkipForward className="w-3.5 h-3.5" />
                      <span>건너뛰기</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Set Recording Table */}
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              세트 체크 ({completedCount}/{sets.length})
            </h2>
            <span className="text-xs font-mono-num font-semibold text-blue-600">
              누적 {totalVolume.toLocaleString()}kg
            </span>
          </div>

          <div className="grid grid-cols-[44px_1fr_1fr_52px] gap-2 text-[11px] font-semibold text-slate-500 px-1">
            <span className="text-center">세트</span>
            <span className="text-center">중량 (kg)</span>
            <span className="text-center">횟수 (회)</span>
            <span className="text-center">완료</span>
          </div>

          <div className="space-y-2">
            {sets.map((s) => (
              <div
                key={s.id}
                className={`grid grid-cols-[44px_1fr_1fr_52px] gap-2 items-center p-1.5 rounded-xl border transition-colors ${
                  s.completed
                    ? 'bg-emerald-50/70 border-emerald-200'
                    : 'bg-slate-50 border-slate-200/70'
                }`}
              >
                <div className="text-center font-mono-num text-xs font-bold text-slate-700">
                  {s.setNumber}
                </div>

                <input
                  type="number"
                  min={0}
                  step={2.5}
                  value={s.weight}
                  onChange={(e) =>
                    handleUpdateSet(s.id, 'weight', Number(e.target.value))
                  }
                  aria-label={`${s.setNumber}세트 중량`}
                  className="h-10 w-full rounded-lg bg-white border border-slate-200 text-center font-mono-num text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />

                <input
                  type="number"
                  min={1}
                  value={s.reps}
                  onChange={(e) =>
                    handleUpdateSet(s.id, 'reps', Number(e.target.value))
                  }
                  aria-label={`${s.setNumber}세트 횟수`}
                  className="h-10 w-full rounded-lg bg-white border border-slate-200 text-center font-mono-num text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
                />

                <button
                  type="button"
                  onClick={() => handleToggleSet(s.id)}
                  aria-label={`${s.setNumber}세트 완료 체크`}
                  className={`h-11 w-full rounded-xl flex items-center justify-center transition-all active:scale-95 ${
                    s.completed
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-white border border-slate-300 text-slate-400 hover:border-blue-500 hover:text-blue-600'
                  }`}
                >
                  <Check className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={handleAddSet}
              className="min-h-[42px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1 transition-all"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>세트 추가</span>
            </button>
            <button
              type="button"
              onClick={handleRemoveLastSet}
              disabled={sets.length <= 1}
              className="min-h-[42px] rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-45 text-slate-600 text-xs font-semibold flex items-center justify-center gap-1 transition-all"
            >
              <Minus className="w-3.5 h-3.5" />
              <span>세트 삭제</span>
            </button>
          </div>
        </section>

        {/* Complete & Save Workout CTA */}
        <button
          type="button"
          onClick={handleFinishSession}
          className="w-full h-12 rounded-2xl bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-all"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>운동 완료 및 기록 저장</span>
        </button>
      </div>
    </div>
  );
};

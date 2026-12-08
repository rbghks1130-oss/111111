import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRightLeft,
  CheckCircle2,
  Dumbbell,
  Play,
  Wind,
} from 'lucide-react';
import type { Exercise, UserProfile } from '../types/fitguide';
import { MuscleAnatomy3D } from './MuscleAnatomy3D';

interface ExerciseDetailScreenProps {
  exercise: Exercise;
  allExercises: Exercise[];
  profile: UserProfile;
  onBack: () => void;
  onSelectExercise: (exerciseId: string) => void;
  onStartWorkout: (exerciseId: string) => void;
}

export const ExerciseDetailScreen: React.FC<ExerciseDetailScreenProps> = ({
  exercise,
  allExercises,
  profile,
  onBack,
  onSelectExercise,
  onStartWorkout,
}) => {
  const [visualMode, setVisualMode] = useState<'3d' | 'photo'>(
    exercise.imageUrl ? 'photo' : '3d'
  );
  const [angleView, setAngleView] = useState<'front' | 'side'>('front');

  const matchingPainAlt = exercise.painAlternatives.find(
    (alt) => alt.painArea === profile.cautionArea
  );
  const displayAlternatives = matchingPainAlt
    ? [
        matchingPainAlt,
        ...exercise.painAlternatives.filter(
          (alt) => alt.painArea !== profile.cautionArea
        ),
      ]
    : exercise.painAlternatives;

  return (
    <div className="flex flex-col min-h-full bg-slate-50 text-slate-900 pb-28">
      {/* Top App Bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between px-4 py-3 bg-slate-50/95 backdrop-blur-md border-b border-slate-200/70">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl hover:bg-slate-200/60 active:scale-95 transition-all"
          aria-label="뒤로 가기"
        >
          <ArrowLeft className="w-5 h-5 text-slate-800" />
        </button>

        <div className="text-center min-w-0 px-2">
          <p className="text-[11px] font-medium text-slate-500">
            {exercise.bodyPart} · {exercise.equipment} · {exercise.difficulty}
          </p>
          <h1 className="text-sm font-bold text-slate-900 truncate">
            {exercise.name}
          </h1>
        </div>

        <div className="w-[44px]" aria-hidden="true" />
      </header>

      <div className="px-5 pt-4 space-y-5">
        {/* Visual Switcher: Photo vs 3D Muscle Target */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-1 p-1 bg-slate-200/80 rounded-xl">
            <button
              type="button"
              onClick={() => setVisualMode('photo')}
              className={`min-h-[40px] rounded-lg text-xs font-semibold transition-all ${
                visualMode === 'photo'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              자세 가이드 사진
            </button>
            <button
              type="button"
              onClick={() => setVisualMode('3d')}
              className={`min-h-[40px] rounded-lg text-xs font-semibold transition-all ${
                visualMode === '3d'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              3D 근육 타깃
            </button>
          </div>

          {visualMode === 'photo' ? (
            exercise.imageUrl ? (
              <div className="relative rounded-2xl overflow-hidden bg-slate-900 h-52">
                <img
                  src={exercise.imageUrl}
                  alt={exercise.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <p className="text-[11px] text-slate-300">
                      {exercise.englishName}
                    </p>
                    <p className="text-sm font-bold">{exercise.name}</p>
                  </div>
                  <span className="text-xs font-mono-num text-blue-300 font-semibold">
                    추천 {exercise.defaultSets}×{exercise.defaultReps}
                  </span>
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white flex flex-col items-center justify-center h-48 text-center space-y-2">
                <Dumbbell className="w-8 h-8 text-blue-400" />
                <p className="text-sm font-bold">{exercise.name}</p>
                <p className="text-xs text-slate-300 max-w-[240px]">
                  3D 근육 타깃 탭에서 주동근과 보조근 자극 위치를 확인하세요.
                </p>
              </div>
            )
          ) : (
            <MuscleAnatomy3D
              key={exercise.id}
              primaryIds={exercise.muscleIds}
              secondaryIds={exercise.secondaryMuscleIds}
              initialSide={exercise.anatomySide}
              primaryLabel={exercise.primaryMuscles.join(', ')}
              secondaryLabel={exercise.secondaryMuscles.join(', ')}
            />
          )}
        </div>

        {/* Summary & Recommended Volume */}
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-2.5">
          <p className="text-[13px] text-slate-700 leading-relaxed">
            {exercise.summary}
          </p>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center">
            <div>
              <p className="text-[11px] text-slate-500">권장 세트</p>
              <p className="text-sm font-bold font-mono-num text-slate-900">
                {exercise.defaultSets}세트
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">목표 횟수</p>
              <p className="text-sm font-bold font-mono-num text-slate-900">
                {exercise.defaultReps}회
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">휴식 시간</p>
              <p className="text-sm font-bold font-mono-num text-blue-600">
                {exercise.restSeconds}초
              </p>
            </div>
          </div>
        </section>

        {/* 3-Step Core Cueing */}
        <section className="space-y-2.5">
          <h2 className="text-sm font-bold text-slate-900">
            3단계 핵심 자세 큐잉
          </h2>
          <div className="space-y-2">
            {exercise.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="rounded-2xl bg-white border border-slate-200 p-3.5 flex gap-3"
              >
                <div className="w-7 h-7 rounded-lg bg-blue-600 text-white font-mono-num text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  0{step.stepNumber}
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold text-blue-600">
                    {step.phase}
                  </p>
                  <h3 className="text-[13px] font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Front / Side Angle View Guide */}
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-slate-900">
              정면 · 측면 동작 체크
            </h2>
            <div className="flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setAngleView('front')}
                className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-all ${
                  angleView === 'front'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500'
                }`}
              >
                정면 설명
              </button>
              <button
                type="button"
                onClick={() => setAngleView('side')}
                className={`px-2.5 py-1.5 rounded-md text-[11px] font-semibold transition-all ${
                  angleView === 'side'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500'
                }`}
              >
                측면 설명
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 rounded-xl p-3">
            {angleView === 'front'
              ? exercise.viewGuides.front
              : exercise.viewGuides.side}
          </p>
        </section>

        {/* Breathing Guide */}
        <section className="rounded-2xl bg-sky-50/80 border border-sky-200/80 p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-sky-900">
            <Wind className="w-4 h-4 text-sky-600 shrink-0" />
            <h2 className="text-sm font-bold">호흡법 가이드</h2>
          </div>
          <div className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
            <p>
              <strong className="text-slate-900">들이마시기:</strong>{' '}
              {exercise.breathing.inhale}
            </p>
            <p>
              <strong className="text-slate-900">내쉬기:</strong>{' '}
              {exercise.breathing.exhale}
            </p>
            <p className="text-[11px] text-sky-800 pt-1">
              팁: {exercise.breathing.note}
            </p>
          </div>
        </section>

        {/* Pain-Specific Alternative Exercise Recommendation */}
        {displayAlternatives.length > 0 && (
          <section className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>관절 통증 시 대체 운동</span>
              </h2>
              {profile.cautionArea !== '없음' && (
                <span className="text-[11px] font-semibold text-amber-700">
                  내 주의 부위: {profile.cautionArea}
                </span>
              )}
            </div>

            <div className="space-y-2.5">
              {displayAlternatives.map((alt) => {
                const isUserPain = alt.painArea === profile.cautionArea;
                const targetExists = allExercises.some(
                  (e) => e.id === alt.alternativeId
                );

                return (
                  <div
                    key={`${alt.painArea}-${alt.alternativeId}`}
                    className={`rounded-2xl p-4 border space-y-2.5 ${
                      isUserPain
                        ? 'bg-amber-50/90 border-amber-300'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">
                        {alt.painArea} 불편감 발생 시
                      </span>
                      {isUserPain && (
                        <span className="text-[11px] font-semibold text-amber-800 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-600" />
                          맞춤 추천
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {alt.reason}
                    </p>
                    <div className="rounded-xl bg-white/90 border border-slate-200/80 p-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[11px] text-blue-600 font-semibold">
                          안전 대체 동작
                        </p>
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {alt.alternativeName}
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {alt.tip}
                        </p>
                      </div>
                      {targetExists && (
                        <button
                          type="button"
                          onClick={() => onSelectExercise(alt.alternativeId)}
                          className="min-h-[40px] px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 active:scale-95 transition-all"
                        >
                          <ArrowRightLeft className="w-3.5 h-3.5" />
                          <span>전환</span>
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Bottom Action Bar */}
      <div className="sticky bottom-0 z-20 mt-6 px-5 py-3.5 bg-gradient-to-t from-slate-50 via-slate-50/95 to-transparent">
        <button
          type="button"
          onClick={() => onStartWorkout(exercise.id)}
          className="w-full h-12 rounded-2xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white font-bold text-sm shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition-all"
        >
          <Play className="w-4 h-4 fill-white" />
          <span>운동 시작하기</span>
        </button>
      </div>
    </div>
  );
};

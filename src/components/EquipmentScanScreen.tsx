import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  ChevronRight,
  Play,
  ScanLine,
  Settings2,
  ShieldAlert,
} from 'lucide-react';
import type { GymMachine, UserProfile } from '../types/fitguide';

interface EquipmentScanScreenProps {
  machines: GymMachine[];
  profile: UserProfile;
  onOpenExerciseGuide: (exerciseId: string) => void;
  onStartWorkout: (exerciseId: string) => void;
}

export const EquipmentScanScreen: React.FC<EquipmentScanScreenProps> = ({
  machines,
  profile,
  onOpenExerciseGuide,
  onStartWorkout,
}) => {
  const [selectedMachineId, setSelectedMachineId] = useState<string>(
    machines[1]?.id || machines[0].id
  );
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(true);

  const activeMachine =
    machines.find((m) => m.id === selectedMachineId) || machines[0];

  const handleSimulateScan = () => {
    setIsScanning(true);
    setScanComplete(false);
    window.setTimeout(() => {
      const currentIdx = machines.findIndex((m) => m.id === selectedMachineId);
      const nextMachine = machines[(currentIdx + 1) % machines.length];
      setSelectedMachineId(nextMachine.id);
      setIsScanning(false);
      setScanComplete(true);
    }, 850);
  };

  const activePainTip =
    profile.cautionArea !== '없음'
      ? activeMachine.painTips[profile.cautionArea]
      : activeMachine.painTips['허리'];

  return (
    <div className="flex flex-col min-h-full bg-slate-50 text-slate-900 pb-24">
      <header className="sticky top-0 z-20 px-5 py-3.5 bg-slate-50/95 backdrop-blur-md border-b border-slate-200/70 flex items-center justify-between">
        <div>
          <p className="text-[11px] font-medium text-slate-500">
            스마트 카메라 기구 인식
          </p>
          <h1 className="text-base font-bold text-slate-900">
            헬스장 기구 스캔 가이드
          </h1>
        </div>
        <button
          type="button"
          onClick={handleSimulateScan}
          disabled={isScanning}
          className="min-h-[40px] px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0"
        >
          <Camera className="w-3.5 h-3.5" />
          <span>{isScanning ? '스캔 중...' : '재스캔'}</span>
        </button>
      </header>

      <div className="px-5 pt-4 space-y-5">
        {/* Camera Viewfinder Frame */}
        <section className="relative rounded-3xl overflow-hidden bg-slate-950 h-60 shadow-md">
          <img
            src={activeMachine.imageUrl}
            alt={activeMachine.name}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              isScanning ? 'opacity-60' : 'opacity-90'
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-slate-950/40" />

          {/* Viewfinder Corner Reticle */}
          <div className="absolute inset-5 pointer-events-none">
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-blue-400 rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-blue-400 rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-blue-400 rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-blue-400 rounded-br-lg" />

            {isScanning && (
              <div className="absolute left-2 right-2 top-0 h-0.5 bg-blue-400 shadow-[0_0_12px_#60A5FA] animate-scan-beam" />
            )}
          </div>

          <div className="absolute top-3 left-5 right-5 flex items-center justify-between text-[11px] text-white">
            <span className="font-medium text-blue-200 flex items-center gap-1.5">
              <ScanLine className="w-3.5 h-3.5 text-blue-400" />
              {isScanning ? '기구 형태 및 핀 위치 분석 중...' : '인식 완료'}
            </span>
            {scanComplete && (
              <span className="text-emerald-300 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {activeMachine.targetPart} 머신
              </span>
            )}
          </div>

          <div className="absolute bottom-4 left-5 right-5 text-white">
            <p className="text-[11px] text-slate-300">{activeMachine.brandModel}</p>
            <h2 className="text-base font-bold leading-snug">
              {activeMachine.name}
            </h2>
          </div>
        </section>

        {/* Quick Machine Selector */}
        <section className="space-y-2">
          <p className="text-xs font-bold text-slate-700">
            주변 기구 빠른 선택 (테스트 전환)
          </p>
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {machines.map((machine) => {
              const active = machine.id === activeMachine.id;
              return (
                <button
                  key={machine.id}
                  type="button"
                  onClick={() => {
                    setSelectedMachineId(machine.id);
                    setScanComplete(true);
                  }}
                  className={`min-h-[40px] px-3 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {machine.name.split(' (')[0]}
                </button>
              );
            })}
          </div>
        </section>

        {/* Personalized Setup Checklist */}
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Settings2 className="w-4 h-4 text-blue-600" />
              <span>내 신체 맞춤 기구 세팅</span>
            </h3>
            <span className="text-[11px] font-medium text-slate-500">
              {profile.level} 기준
            </span>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            <div className="py-2.5 flex flex-col gap-0.5">
              <span className="text-[11px] font-semibold text-blue-600">
                1. 안장 · 패드 높이
              </span>
              <span className="text-slate-800 leading-relaxed">
                {activeMachine.setupGuide.seatHeight}
              </span>
            </div>
            <div className="py-2.5 flex flex-col gap-0.5">
              <span className="text-[11px] font-semibold text-blue-600">
                2. 시작 핀 무게 추천
              </span>
              <span className="text-slate-800 leading-relaxed">
                {activeMachine.setupGuide.recommendedWeight}
              </span>
            </div>
            <div className="py-2.5 flex flex-col gap-0.5">
              <span className="text-[11px] font-semibold text-blue-600">
                3. 그립 및 발 위치
              </span>
              <span className="text-slate-800 leading-relaxed">
                {activeMachine.setupGuide.gripOrStance}
              </span>
            </div>
            <div className="pt-2.5 flex flex-col gap-0.5">
              <span className="text-[11px] font-semibold text-blue-600">
                4. 안전핀 체크
              </span>
              <span className="text-slate-800 leading-relaxed">
                {activeMachine.setupGuide.safetyPin}
              </span>
            </div>
          </div>
        </section>

        {/* Caution Area Tip */}
        <section className="rounded-2xl bg-amber-50 border border-amber-200 p-4 space-y-1.5">
          <div className="flex items-center gap-1.5 text-amber-900">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
            <h3 className="text-xs font-bold">
              {profile.cautionArea === '없음'
                ? '관절 보호 세팅 팁'
                : `${profile.cautionArea} 주의 회원 맞춤 세팅 팁`}
            </h3>
          </div>
          <p className="text-xs text-amber-950/90 leading-relaxed">
            {activePainTip}
          </p>
        </section>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onOpenExerciseGuide(activeMachine.linkedExerciseId)}
            className="min-h-[48px] px-3 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 active:scale-[0.98] text-slate-900 text-xs font-bold flex items-center justify-center gap-1 transition-all"
          >
            <span>동작 가이드 보기</span>
            <ChevronRight className="w-4 h-4 text-slate-400" />
          </button>
          <button
            type="button"
            onClick={() => onStartWorkout(activeMachine.linkedExerciseId)}
            className="min-h-[48px] px-3 rounded-2xl bg-blue-600 hover:bg-blue-700 active:scale-[0.98] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            <span>바로 운동 시작</span>
          </button>
        </div>
      </div>
    </div>
  );
};

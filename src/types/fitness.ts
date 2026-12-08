export type UserGoal = '근비대' | '체지방 감량' | '체력·코어 강화' | '통증 없는 재활 입문';

export type PainArea = '무릎' | '허리' | '손목' | '어깨' | '목/승모근' | '통증 없음';

export type BodyPart = '전체' | '가슴' | '등' | '하체' | '어깨' | '팔';

export type EquipmentType = '전체' | '맨몸' | '덤벨' | '바벨' | '머신' | '케이블';

export type ScreenTab = 'onboarding' | 'home' | 'guide' | 'scan' | 'logger' | 'profile';

export interface ExerciseStep {
  phase: string;
  description: string;
  tone: 'blue' | 'emerald';
}

export interface AlternativeExercise {
  exerciseId: string;
  painTarget: string;
  reason: string;
}

export interface WorkoutSetItem {
  id: string;
  setNumber: number;
  weight: number;
  reps: number;
  completed: boolean;
}

export interface MachineSetupGuide {
  machineCode: string;
  machineName: string;
  confidence: number;
  padSettingLabel: string;
  padSettingValue: string;
  recommendedWeight: number;
  gripWidth: string;
  safetyTip: string;
}

export interface Exercise {
  id: string;
  name: string;
  shortCue: string;
  bodyPart: Exclude<BodyPart, '전체'>;
  equipment: Exclude<EquipmentType, '전체'>;
  primeMover: string;
  synergist: string;
  durationMin: number;
  satisfactionRate: number;
  socialProofCount: number;
  safeForPain: PainArea[];
  cautionAvoid: PainArea[];
  imageUrl?: string;
  frontTip: string;
  sideTip: string;
  steps: [ExerciseStep, ExerciseStep, ExerciseStep];
  wrongCue: string;
  rightCue: string;
  nextSetCue: string;
  defaultRestSec: number;
  defaultSets: WorkoutSetItem[];
  alternatives: AlternativeExercise[];
  machineSetup?: MachineSetupGuide;
}

export interface PainCareHistoryItem {
  id: string;
  date: string;
  text: string;
  dotColor: 'emerald' | 'blue';
}

export interface UserProfile {
  email: string;
  name: string;
  heightCm: number;
  goal: UserGoal;
  painAreas: PainArea[];
  painCareEnabled: boolean;
  isMockSession: boolean;
  streakDays: number;
  completedWorkoutsCount: number;
  weeklyGrowth: Record<'가슴' | '등' | '어깨' | '하체' | '코어', number>;
  painHistory: PainCareHistoryItem[];
}

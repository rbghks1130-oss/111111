export type ScreenId =
  | 'onboarding'
  | 'home'
  | 'detail'
  | 'scan'
  | 'workout'
  | 'profile';

export type FitnessGoal = '근비대' | '체지방 감량' | '근력 향상' | '체형 교정';
export type PainArea = '없음' | '무릎' | '허리' | '어깨' | '손목';
export type ExperienceLevel = '초급자' | '중급자' | '상급자';

export type BodyPart = '전체' | '가슴' | '등' | '하체' | '어깨' | '팔';
export type EquipmentType = '전체' | '맨몸' | '덤벨' | '바벨' | '머신';

export interface UserProfile {
  email: string;
  name: string;
  goal: FitnessGoal;
  cautionArea: PainArea;
  level: ExperienceLevel;
  streakDays: number;
  weeklyCompleted: boolean[]; // 7 days Mon-Sun
  isDemoAccount: boolean;
}

export interface ExerciseStep {
  stepNumber: number;
  phase: string;
  title: string;
  description: string;
}

export interface PainAlternative {
  painArea: Exclude<PainArea, '없음'>;
  reason: string;
  alternativeId: string;
  alternativeName: string;
  tip: string;
}

export interface Exercise {
  id: string;
  name: string;
  englishName: string;
  bodyPart: Exclude<BodyPart, '전체'>;
  equipment: Exclude<EquipmentType, '전체'>;
  difficulty: ExperienceLevel;
  durationMin: number;
  calories: number;
  imageUrl?: string;
  primaryMuscles: string[];
  secondaryMuscles: string[];
  muscleIds: string[]; // maps to SVG anatomical regions
  secondaryMuscleIds: string[];
  anatomySide: 'front' | 'back';
  summary: string;
  steps: ExerciseStep[];
  breathing: {
    inhale: string;
    exhale: string;
    note: string;
  };
  viewGuides: {
    front: string;
    side: string;
  };
  painAlternatives: PainAlternative[];
  cautionWarnings: PainArea[];
  defaultSets: number;
  defaultReps: number;
  defaultWeight: number;
  restSeconds: number;
}

export interface GymMachine {
  id: string;
  name: string;
  brandModel: string;
  targetPart: Exclude<BodyPart, '전체'>;
  linkedExerciseId: string;
  imageUrl: string;
  setupGuide: {
    seatHeight: string;
    recommendedWeight: string;
    gripOrStance: string;
    safetyPin: string;
  };
  painTips: Record<Exclude<PainArea, '없음'>, string>;
}

export interface WorkoutSet {
  id: string;
  setNumber: number;
  weight: number;
  reps: number;
  completed: boolean;
}

export interface CompletedSession {
  id: string;
  dateLabel: string;
  exerciseName: string;
  bodyPart: Exclude<BodyPart, '전체'>;
  totalSets: number;
  totalVolumeKg: number;
  durationLabel: string;
}

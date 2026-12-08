/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useRef, useState } from 'react';
import { Battery, Wifi } from 'lucide-react';
import {
  DEFAULT_DEMO_PROFILE,
  EXERCISES,
  GYM_MACHINES,
  INITIAL_HISTORY,
} from './data/mockData';
import type {
  CompletedSession,
  ScreenId,
  UserProfile,
} from './types/fitguide';
import { OnboardingScreen } from './components/OnboardingScreen';
import { HomeFeedScreen } from './components/HomeFeedScreen';
import { ExerciseDetailScreen } from './components/ExerciseDetailScreen';
import { EquipmentScanScreen } from './components/EquipmentScanScreen';
import { WorkoutLogScreen } from './components/WorkoutLogScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { BottomNav } from './components/BottomNav';

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('onboarding');
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_DEMO_PROFILE);
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>(
    EXERCISES[0].id
  );
  const [history, setHistory] = useState<CompletedSession[]>(INITIAL_HISTORY);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const selectedExercise = useMemo(
    () => EXERCISES.find((e) => e.id === selectedExerciseId) || EXERCISES[0],
    [selectedExerciseId]
  );

  const scrollToTop = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  const navigateTo = (next: ScreenId) => {
    setScreen(next);
    scrollToTop();
  };

  const handleSkipOnboarding = () => {
    setProfile(DEFAULT_DEMO_PROFILE);
    navigateTo('home');
  };

  const handleCompleteOnboardingAuth = (newProfile: UserProfile) => {
    setProfile(newProfile);
    navigateTo('home');
  };

  const handleOpenExercise = (exerciseId: string) => {
    setSelectedExerciseId(exerciseId);
    navigateTo('detail');
  };

  const handleStartWorkout = (exerciseId: string) => {
    setSelectedExerciseId(exerciseId);
    navigateTo('workout');
  };

  const handleCompleteWorkout = (session: CompletedSession) => {
    setHistory((prev) => [session, ...prev]);
    setProfile((prev) => {
      const nextWeekly = [...prev.weeklyCompleted];
      const nextEmptyIdx = nextWeekly.findIndex((done) => !done);
      if (nextEmptyIdx !== -1) {
        nextWeekly[nextEmptyIdx] = true;
      }
      return {
        ...prev,
        streakDays: prev.streakDays + 1,
        weeklyCompleted: nextWeekly,
      };
    });
  };

  const handleUpdateProfile = (patch: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  };

  const showBottomNav = screen !== 'onboarding' && screen !== 'detail';

  return (
    <div className="min-h-screen w-full bg-slate-950 flex flex-col items-center justify-center sm:py-6 sm:px-4">
      {/* Centered 390px Mobile Smartphone Frame */}
      <div className="relative w-full min-h-screen sm:min-h-0 sm:w-[390px] sm:h-[824px] bg-slate-50 sm:rounded-[48px] sm:border-[8px] sm:border-slate-800 sm:shadow-[0_32px_90px_rgba(0,0,0,0.7)] flex flex-col overflow-hidden">
        {/* Smartphone Status Bar & Dynamic Island (visible in desktop phone frame) */}
        <div className="hidden sm:flex items-center justify-between px-7 pt-3 pb-1.5 bg-slate-50 text-slate-900 select-none shrink-0 z-40">
          <span className="font-mono-num text-[11px] font-bold tracking-tight">
            9:41
          </span>
          <div
            aria-hidden="true"
            className="w-[96px] h-[24px] bg-slate-950 rounded-full flex items-center justify-end pr-2.5"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-slate-800 ring-1 ring-slate-700" />
          </div>
          <div className="flex items-center gap-1.5 text-slate-900">
            <Wifi className="w-3.5 h-3.5" />
            <Battery className="w-4 h-4" />
          </div>
        </div>

        {/* Scrollable Screen Viewport */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto phone-scroll flex flex-col relative"
        >
          {screen === 'onboarding' && (
            <OnboardingScreen
              onSkipToDemo={handleSkipOnboarding}
              onCompleteAuth={handleCompleteOnboardingAuth}
            />
          )}

          {screen === 'home' && (
            <HomeFeedScreen
              profile={profile}
              exercises={EXERCISES}
              onSelectExercise={handleOpenExercise}
              onOpenScan={() => navigateTo('scan')}
              onOpenProfile={() => navigateTo('profile')}
            />
          )}

          {screen === 'detail' && (
            <ExerciseDetailScreen
              exercise={selectedExercise}
              allExercises={EXERCISES}
              profile={profile}
              onBack={() => navigateTo('home')}
              onSelectExercise={handleOpenExercise}
              onStartWorkout={handleStartWorkout}
            />
          )}

          {screen === 'scan' && (
            <EquipmentScanScreen
              machines={GYM_MACHINES}
              profile={profile}
              onOpenExerciseGuide={handleOpenExercise}
              onStartWorkout={handleStartWorkout}
            />
          )}

          {screen === 'workout' && (
            <WorkoutLogScreen
              activeExercise={selectedExercise}
              allExercises={EXERCISES}
              onSwitchExercise={(id) => setSelectedExerciseId(id)}
              onCompleteWorkout={handleCompleteWorkout}
              onBackToHome={() => navigateTo('home')}
            />
          )}

          {screen === 'profile' && (
            <ProfileScreen
              profile={profile}
              history={history}
              onUpdateProfile={handleUpdateProfile}
              onResetToOnboarding={() => navigateTo('onboarding')}
            />
          )}

          {showBottomNav && (
            <div className="mt-auto sticky bottom-0 z-30">
              <BottomNav activeScreen={screen} onNavigate={navigateTo} />
            </div>
          )}
        </div>

        {/* Subtle Home Indicator Bar on Desktop Frame */}
        <div
          aria-hidden="true"
          className="hidden sm:flex justify-center py-1.5 bg-white border-t border-slate-100 shrink-0"
        >
          <div className="w-28 h-1 rounded-full bg-slate-300" />
        </div>
      </div>
    </div>
  );
}

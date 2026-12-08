import React from 'react';
import {
  BookOpen,
  Home,
  ScanLine,
  Timer,
  User,
} from 'lucide-react';
import type { ScreenId } from '../types/fitguide';

interface BottomNavProps {
  activeScreen: ScreenId;
  onNavigate: (screen: ScreenId) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeScreen,
  onNavigate,
}) => {
  const navItems: {
    id: ScreenId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    isCenterScan?: boolean;
  }[] = [
    { id: 'home', label: '홈', icon: Home },
    { id: 'detail', label: '가이드', icon: BookOpen },
    { id: 'scan', label: '기구 스캔', icon: ScanLine, isCenterScan: true },
    { id: 'workout', label: '운동 기록', icon: Timer },
    { id: 'profile', label: '프로필', icon: User },
  ];

  return (
    <nav
      aria-label="하단 주 메뉴"
      className="sticky bottom-0 z-30 w-full bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 pt-1.5 pb-2.5"
    >
      <div className="grid grid-cols-5 items-end">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeScreen === item.id;

          if (item.isCenterScan) {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="flex flex-col items-center justify-center min-h-[48px] -mt-4 group"
              >
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md transition-all active:scale-95 ${
                    active
                      ? 'bg-blue-600 text-white shadow-blue-600/30'
                      : 'bg-slate-900 text-white group-hover:bg-blue-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span
                  className={`text-[10px] font-semibold mt-1 whitespace-nowrap ${
                    active ? 'text-blue-600' : 'text-slate-600'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center justify-center min-h-[48px] rounded-xl active:scale-95 transition-all"
            >
              <Icon
                className={`w-5 h-5 transition-colors ${
                  active ? 'text-blue-600' : 'text-slate-400'
                }`}
              />
              <span
                className={`text-[10px] mt-1 whitespace-nowrap ${
                  active
                    ? 'font-bold text-blue-600'
                    : 'font-medium text-slate-500'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

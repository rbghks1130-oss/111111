import React, { useState } from 'react';
import { RotateCw } from 'lucide-react';

interface MuscleAnatomy3DProps {
  primaryIds: string[];
  secondaryIds?: string[];
  initialSide?: 'front' | 'back';
  primaryLabel?: string;
  secondaryLabel?: string;
}

export const MuscleAnatomy3D: React.FC<MuscleAnatomy3DProps> = ({
  primaryIds,
  secondaryIds = [],
  initialSide = 'front',
  primaryLabel,
  secondaryLabel,
}) => {
  const [side, setSide] = useState<'front' | 'back'>(initialSide);

  const getMuscleFill = (id: string) => {
    if (primaryIds.includes(id)) return 'url(#primaryMuscleGrad)';
    if (secondaryIds.includes(id)) return 'url(#secondaryMuscleGrad)';
    return 'url(#baseMuscleGrad)';
  };

  const getMuscleStroke = (id: string) => {
    if (primaryIds.includes(id)) return '#1D4ED8';
    if (secondaryIds.includes(id)) return '#0284C7';
    return '#CBD5E1';
  };

  return (
    <div className="relative rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 p-4 text-white overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <div>
          <p className="text-[11px] font-medium text-slate-400">3D 타깃 근육 분석</p>
          <p className="text-sm font-semibold text-white">
            {side === 'front' ? '전면 해부도 (Front)' : '후면 해부도 (Back)'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSide((prev) => (prev === 'front' ? 'back' : 'front'))}
          className="min-h-[40px] px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 active:scale-[0.97] transition-all flex items-center gap-1.5 text-xs font-medium text-slate-100 whitespace-nowrap shrink-0"
        >
          <RotateCw className="w-3.5 h-3.5 text-blue-400" />
          <span>{side === 'front' ? '후면 보기' : '전면 보기'}</span>
        </button>
      </div>

      {/* Subtle 3D floor grid perspective */}
      <div className="relative flex justify-center items-center py-2">
        <div
          aria-hidden="true"
          className="absolute bottom-1 w-44 h-8 rounded-full bg-blue-500/15 blur-md"
        />

        <svg
          viewBox="0 0 200 265"
          className="w-44 h-56 drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)] transition-transform duration-300"
          role="img"
          aria-label={side === 'front' ? '전면 근육 타깃 모델' : '후면 근육 타깃 모델'}
        >
          <defs>
            <linearGradient id="baseMuscleGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
            <linearGradient id="primaryMuscleGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <linearGradient id="secondaryMuscleGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#0284C7" stopOpacity="0.7" />
            </linearGradient>
            <linearGradient id="bodySilhouette" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>

          {/* Head & Neck */}
          <ellipse cx="100" cy="24" rx="13" ry="15" fill="url(#bodySilhouette)" stroke="#475569" strokeWidth="1.2" />
          <rect x="93" y="38" width="14" height="10" rx="4" fill="#334155" />

          {/* Torso Base */}
          <path
            d="M66 50 Q100 45 134 50 L127 128 Q100 135 73 128 Z"
            fill="url(#bodySilhouette)"
            stroke="#475569"
            strokeWidth="1.2"
          />

          {side === 'front' ? (
            <g>
              {/* Shoulders (Deltoids) */}
              <path
                d="M52 54 Q61 46 72 52 L69 72 Q55 70 50 60 Z"
                fill={getMuscleFill('shoulders')}
                stroke={getMuscleStroke('shoulders')}
                strokeWidth="1"
              />
              <path
                d="M148 54 Q139 46 128 52 L131 72 Q145 70 150 60 Z"
                fill={getMuscleFill('shoulders')}
                stroke={getMuscleStroke('shoulders')}
                strokeWidth="1"
              />

              {/* Chest (Pectorals) */}
              <path
                d="M72 53 Q86 52 99 57 L99 78 Q82 81 71 71 Z"
                fill={getMuscleFill('chest')}
                stroke={getMuscleStroke('chest')}
                strokeWidth="1"
              />
              <path
                d="M128 53 Q114 52 101 57 L101 78 Q118 81 129 71 Z"
                fill={getMuscleFill('chest')}
                stroke={getMuscleStroke('chest')}
                strokeWidth="1"
              />

              {/* Core / Abs */}
              <rect
                x="84"
                y="82"
                width="32"
                height="40"
                rx="8"
                fill={getMuscleFill('core')}
                stroke={getMuscleStroke('core')}
                strokeWidth="1"
              />
              <line x1="100" y1="84" x2="100" y2="120" stroke="#1E293B" strokeWidth="1" opacity="0.6" />
              <line x1="86" y1="95" x2="114" y2="95" stroke="#1E293B" strokeWidth="1" opacity="0.6" />
              <line x1="86" y1="107" x2="114" y2="107" stroke="#1E293B" strokeWidth="1" opacity="0.6" />

              {/* Biceps */}
              <path
                d="M50 64 Q58 66 64 74 L60 98 Q50 96 47 84 Z"
                fill={getMuscleFill('biceps')}
                stroke={getMuscleStroke('biceps')}
                strokeWidth="1"
              />
              <path
                d="M150 64 Q142 66 136 74 L140 98 Q150 96 153 84 Z"
                fill={getMuscleFill('biceps')}
                stroke={getMuscleStroke('biceps')}
                strokeWidth="1"
              />

              {/* Forearms */}
              <path
                d="M47 99 L59 101 L53 130 L42 128 Z"
                fill={getMuscleFill('forearms')}
                stroke={getMuscleStroke('forearms')}
                strokeWidth="1"
              />
              <path
                d="M153 99 L141 101 L147 130 L158 128 Z"
                fill={getMuscleFill('forearms')}
                stroke={getMuscleStroke('forearms')}
                strokeWidth="1"
              />

              {/* Quads (Legs Front) */}
              <path
                d="M73 131 Q86 134 97 135 L95 192 Q80 194 71 182 Z"
                fill={getMuscleFill('quads')}
                stroke={getMuscleStroke('quads')}
                strokeWidth="1"
              />
              <path
                d="M127 131 Q114 134 103 135 L105 192 Q120 194 129 182 Z"
                fill={getMuscleFill('quads')}
                stroke={getMuscleStroke('quads')}
                strokeWidth="1"
              />

              {/* Calves Front */}
              <path
                d="M73 197 L92 197 L88 244 L76 244 Z"
                fill="#334155"
                stroke="#475569"
                strokeWidth="1"
              />
              <path
                d="M127 197 L108 197 L112 244 L124 244 Z"
                fill="#334155"
                stroke="#475569"
                strokeWidth="1"
              />
            </g>
          ) : (
            <g>
              {/* Rear Shoulders */}
              <path
                d="M52 54 Q61 46 72 52 L69 72 Q55 70 50 60 Z"
                fill={getMuscleFill('shoulders')}
                stroke={getMuscleStroke('shoulders')}
                strokeWidth="1"
              />
              <path
                d="M148 54 Q139 46 128 52 L131 72 Q145 70 150 60 Z"
                fill={getMuscleFill('shoulders')}
                stroke={getMuscleStroke('shoulders')}
                strokeWidth="1"
              />

              {/* Upper Back / Traps */}
              <path
                d="M76 49 L100 44 L124 49 L115 76 L100 84 L85 76 Z"
                fill={getMuscleFill('upper-back')}
                stroke={getMuscleStroke('upper-back')}
                strokeWidth="1"
              />

              {/* Lats */}
              <path
                d="M70 67 L86 78 L98 112 L75 106 Z"
                fill={getMuscleFill('lats')}
                stroke={getMuscleStroke('lats')}
                strokeWidth="1"
              />
              <path
                d="M130 67 L114 78 L102 112 L125 106 Z"
                fill={getMuscleFill('lats')}
                stroke={getMuscleStroke('lats')}
                strokeWidth="1"
              />

              {/* Triceps */}
              <path
                d="M50 64 Q58 66 64 74 L60 98 Q50 96 47 84 Z"
                fill={getMuscleFill('triceps')}
                stroke={getMuscleStroke('triceps')}
                strokeWidth="1"
              />
              <path
                d="M150 64 Q142 66 136 74 L140 98 Q150 96 153 84 Z"
                fill={getMuscleFill('triceps')}
                stroke={getMuscleStroke('triceps')}
                strokeWidth="1"
              />

              {/* Forearms */}
              <path
                d="M47 99 L59 101 L53 130 L42 128 Z"
                fill={getMuscleFill('forearms')}
                stroke={getMuscleStroke('forearms')}
                strokeWidth="1"
              />
              <path
                d="M153 99 L141 101 L147 130 L158 128 Z"
                fill={getMuscleFill('forearms')}
                stroke={getMuscleStroke('forearms')}
                strokeWidth="1"
              />

              {/* Glutes */}
              <path
                d="M72 118 Q86 116 99 124 L98 148 Q80 151 70 138 Z"
                fill={getMuscleFill('glutes')}
                stroke={getMuscleStroke('glutes')}
                strokeWidth="1"
              />
              <path
                d="M128 118 Q114 116 101 124 L102 148 Q120 151 130 138 Z"
                fill={getMuscleFill('glutes')}
                stroke={getMuscleStroke('glutes')}
                strokeWidth="1"
              />

              {/* Hamstrings */}
              <path
                d="M73 151 L97 151 L94 194 L73 191 Z"
                fill={getMuscleFill('hamstrings')}
                stroke={getMuscleStroke('hamstrings')}
                strokeWidth="1"
              />
              <path
                d="M127 151 L103 151 L106 194 L127 191 Z"
                fill={getMuscleFill('hamstrings')}
                stroke={getMuscleStroke('hamstrings')}
                strokeWidth="1"
              />

              {/* Calves Back */}
              <path
                d="M73 197 L92 197 L88 244 L76 244 Z"
                fill="#334155"
                stroke="#475569"
                strokeWidth="1"
              />
              <path
                d="M127 197 L108 197 L112 244 L124 244 Z"
                fill="#334155"
                stroke="#475569"
                strokeWidth="1"
              />
            </g>
          )}
        </svg>
      </div>

      {/* Clean Legend with explicit text */}
      <div className="mt-2 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-sm bg-blue-500 shrink-0" />
          <span className="text-slate-200 font-medium">
            주동근: {primaryLabel || '타깃 부위'}
          </span>
        </div>
        {secondaryLabel && (
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-sm bg-sky-400 shrink-0" />
            <span className="text-slate-400">보조근: {secondaryLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
};

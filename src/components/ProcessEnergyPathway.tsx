import { motion } from 'motion/react';
import { computePathProgressPercent } from '../utils/processJourney';

interface ProcessEnergyPathwayProps {
  activeStageIndex: number;
  isSectionVisible: boolean;
  prefersReducedMotion: boolean;
}

const DESKTOP_PATH =
  'M 135 44 C 250 18, 320 70, 445 44 C 570 18, 635 70, 755 44 C 875 18, 945 70, 1065 44';

const STAGE_PROGRESS_LENGTHS = [0.02, 0.34, 0.67, 1];
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProcessEnergyPathway({
  activeStageIndex,
  isSectionVisible,
  prefersReducedMotion,
}: ProcessEnergyPathwayProps) {
  const shouldAnimate = isSectionVisible && !prefersReducedMotion;
  const clampedIndex = Math.max(0, Math.min(3, activeStageIndex));
  const targetPathLength = STAGE_PROGRESS_LENGTHS[clampedIndex] ?? 1;
  const verticalProgressScale = computePathProgressPercent(clampedIndex, 4) / 100;

  return (
    <>
      {/* Desktop Horizontal 3D Energy Pathway */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-1 left-0 right-0 z-0 hidden lg:block"
      >
        <svg
          viewBox="0 0 1200 88"
          fill="none"
          preserveAspectRatio="none"
          className="h-24 w-full overflow-visible"
        >
          <defs>
            <linearGradient id="nvProcessBaseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.22" />
            </linearGradient>

            <linearGradient id="nvProcessActiveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8B5CF6" />
              <stop offset="55%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>

            <filter id="nvProcessGlow" x="-15%" y="-80%" width="130%" height="260%">
              <feGaussianBlur stdDeviation="4.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Base ambient waveguide */}
          <path
            d={DESKTOP_PATH}
            stroke="url(#nvProcessBaseGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Sequential illuminated energy beam */}
          <motion.path
            d={DESKTOP_PATH}
            stroke="url(#nvProcessActiveGrad)"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#nvProcessGlow)"
            initial={{ pathLength: 0.02 }}
            animate={{ pathLength: targetPathLength }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.75, ease: EASE_OUT }}
          />

          {/* Stage anchor nodes */}
          {[135, 445, 755, 1065].map((cx, i) => {
            const reached = i <= clampedIndex;
            const current = i === clampedIndex;
            return (
              <g key={cx}>
                {current && shouldAnimate && (
                  <circle
                    cx={cx}
                    cy={44}
                    r={12}
                    fill={i === 3 ? '#22D3EE' : '#8B5CF6'}
                    opacity="0.25"
                  >
                    <animate
                      attributeName="r"
                      values="7;15;7"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.45;0.05;0.45"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
                <circle
                  cx={cx}
                  cy={44}
                  r={reached ? 5.5 : 4}
                  fill={reached ? (i >= 2 ? '#22D3EE' : '#8B5CF6') : '#64748B'}
                  opacity={reached ? 1 : 0.45}
                />
              </g>
            );
          })}

          {/* Flowing energy particles along the cubic Bezier pathway */}
          {shouldAnimate && (
            <>
              <circle r="4" fill="#22D3EE" filter="url(#nvProcessGlow)">
                <animateMotion dur="4.2s" repeatCount="indefinite" path={DESKTOP_PATH} />
              </circle>
              <circle r="3" fill="#A78BFA" filter="url(#nvProcessGlow)">
                <animateMotion
                  dur="4.2s"
                  begin="-1.4s"
                  repeatCount="indefinite"
                  path={DESKTOP_PATH}
                />
              </circle>
              <circle r="3" fill="#60A5FA" filter="url(#nvProcessGlow)">
                <animateMotion
                  dur="4.2s"
                  begin="-2.8s"
                  repeatCount="indefinite"
                  path={DESKTOP_PATH}
                />
              </circle>
            </>
          )}
        </svg>
      </div>

      {/* Tablet 2x2 Connected Row Pathways */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden sm:block lg:hidden"
      >
        <div className="absolute top-11 left-[20%] right-[20%] h-[2px] rounded-full bg-gradient-to-r from-[#8B5CF6]/40 via-[#3B82F6]/45 to-[#8B5CF6]/40" />
        <div className="absolute top-[calc(50%+56px)] left-[20%] right-[20%] h-[2px] rounded-full bg-gradient-to-r from-[#3B82F6]/40 via-[#22D3EE]/50 to-[#22D3EE]/45" />
      </div>

      {/* Mobile Vertical Energy Spine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 bottom-10 left-6 z-0 w-[2px] rounded-full bg-[#CBD5E1]/60 dark:bg-white/[0.1] sm:hidden"
      >
        <motion.div
          animate={{ scaleY: Math.max(0.08, verticalProgressScale) }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.65, ease: EASE_OUT }}
          className="h-full w-full origin-top rounded-full bg-gradient-to-b from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE] shadow-[0_0_12px_rgba(59,130,246,0.65)]"
        />
        {shouldAnimate && (
          <motion.span
            animate={{ top: ['0%', '96%'], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-[3px] h-2 w-2 rounded-full bg-[#22D3EE] shadow-[0_0_10px_#22D3EE]"
          />
        )}
      </div>
    </>
  );
}

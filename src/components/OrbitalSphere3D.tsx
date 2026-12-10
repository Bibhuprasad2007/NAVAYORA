import { useId } from 'react';
import { useTheme } from '../context/ThemeContext';

export function OrbitalSphere3D() {
  const uid = useId().replace(/:/g, '');
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div
      data-testid="hero-orbital-3d"
      role="img"
      aria-label="Animated 3D obsidian sphere with continuously rotating purple and electric blue orbital rings"
      className="relative aspect-square w-full max-w-[460px] flex items-center justify-center select-none"
      style={{ perspective: '1100px' }}
    >
      {/* Subtle purple and electric-blue ambient radial aura */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[12%] rounded-full blur-2xl transition-opacity duration-300 ${
          isLight
            ? 'bg-[radial-gradient(circle_at_38%_38%,rgba(124,58,237,0.22)_0%,rgba(37,99,235,0.16)_48%,transparent_74%)]'
            : 'bg-[radial-gradient(circle_at_38%_38%,rgba(139,92,246,0.28)_0%,rgba(59,130,246,0.18)_48%,transparent_74%)]'
        }`}
      />

      {/* 3D Perspective Assembly */}
      <div
        className="relative flex h-full w-full items-center justify-center animate-orbital-precess"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Central Floating Dark Obsidian Sphere (opaque obsidian core for crisp 3D front/back ring occlusion) */}
        <div
          className="relative flex h-[43%] w-[43%] items-center justify-center animate-sphere-float"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className={`relative h-full w-full overflow-hidden rounded-full border ${
              isLight ? 'border-[#7C3AED]/35 bg-[#191933]' : 'border-white/15 bg-[#06060D]'
            }`}
            style={{
              background: isLight
                ? 'radial-gradient(circle at 34% 28%, #5B439B 0%, #272252 34%, #141736 68%, #0C0F24 100%)'
                : 'radial-gradient(circle at 34% 28%, #342A5C 0%, #19192E 28%, #0B0B16 62%, #05050A 100%)',
              boxShadow: isLight
                ? 'inset -14px -16px 32px rgba(37,99,235,0.38), inset 14px 12px 26px rgba(124,58,237,0.42), 0 28px 54px -14px rgba(79,70,229,0.38), 0 0 34px -8px rgba(37,99,235,0.26)'
                : 'inset -16px -18px 36px rgba(59,130,246,0.34), inset 14px 12px 28px rgba(139,92,246,0.36), 0 0 56px -10px rgba(139,92,246,0.45), 0 0 40px -12px rgba(59,130,246,0.35)',
            }}
          >
            {/* Subtle rotating internal geodesic mesh */}
            <svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full opacity-35 animate-orbit-cw-slow"
            >
              <defs>
                <linearGradient id={`${uid}-mesh`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor={isLight ? '#A78BFA' : '#8B5CF6'} stopOpacity="0.9" />
                  <stop offset="100%" stopColor={isLight ? '#60A5FA' : '#3B82F6'} stopOpacity="0.7" />
                </linearGradient>
              </defs>
              <g fill="none" stroke={`url(#${uid}-mesh)`} strokeWidth="0.9">
                <ellipse cx="100" cy="100" rx="92" ry="34" transform="rotate(24 100 100)" />
                <ellipse cx="100" cy="100" rx="92" ry="34" transform="rotate(-38 100 100)" />
                <ellipse cx="100" cy="100" rx="88" ry="62" transform="rotate(12 100 100)" />
                <circle cx="100" cy="100" r="76" strokeDasharray="4 6" opacity="0.55" />
              </g>
            </svg>

            {/* Glossy top-left architectural glass specular highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 left-[14%] h-[36%] w-[56%] -rotate-12 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.34)_0%,rgba(167,139,250,0.12)_55%,transparent_78%)]"
            />
          </div>
        </div>

        {/* Orbital Ring 1: Primary Diagonal Purple-Blue Metallic Ring (bottom-left to top-right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5%] flex items-center justify-center"
          style={{
            transform: 'rotateX(68deg) rotateY(-28deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <svg
            viewBox="0 0 400 400"
            className="h-full w-full animate-orbit-cw-fast"
            style={{
              filter: isLight
                ? 'drop-shadow(0 8px 14px rgba(124,58,237,0.28))'
                : 'drop-shadow(0 0 12px rgba(139,92,246,0.42))',
            }}
          >
            <defs>
              <linearGradient id={`${uid}-r1-body`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.96" />
                <stop offset="35%" stopColor="#1B1B30" stopOpacity="0.96" />
                <stop offset="68%" stopColor="#3B82F6" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#19192C" stopOpacity="0.96" />
              </linearGradient>
              <linearGradient id={`${uid}-r1-rim`} x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C4B5FD" />
                <stop offset="50%" stopColor="#60A5FA" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
            <circle
              cx="200"
              cy="200"
              r="176"
              fill="none"
              stroke={`url(#${uid}-r1-body)`}
              strokeWidth="16"
            />
            <circle
              cx="200"
              cy="200"
              r="184"
              fill="none"
              stroke={`url(#${uid}-r1-rim)`}
              strokeWidth="2.5"
              opacity="0.95"
            />
            <circle
              cx="200"
              cy="200"
              r="168"
              fill="none"
              stroke="#A78BFA"
              strokeWidth="1.5"
              opacity="0.68"
            />
            <circle cx="376" cy="200" r="4.5" fill="#E9D5FF" />
          </svg>
        </div>

        {/* Orbital Ring 2: Cross-Axis Electric-Blue Metallic Ring (top-left to bottom-right) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[2%] flex items-center justify-center"
          style={{
            transform: 'rotateX(62deg) rotateY(32deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <svg
            viewBox="0 0 400 400"
            className="h-full w-full animate-orbit-ccw-med"
            style={{
              filter: isLight
                ? 'drop-shadow(0 8px 14px rgba(37,99,235,0.26))'
                : 'drop-shadow(0 0 12px rgba(59,130,246,0.44))',
            }}
          >
            <defs>
              <linearGradient id={`${uid}-r2-body`} x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.96" />
                <stop offset="40%" stopColor="#161628" stopOpacity="0.95" />
                <stop offset="75%" stopColor="#8B5CF6" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#1A1A2E" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient id={`${uid}-r2-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#93C5FD" />
                <stop offset="55%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#A78BFA" />
              </linearGradient>
            </defs>
            <circle
              cx="200"
              cy="200"
              r="178"
              fill="none"
              stroke={`url(#${uid}-r2-body)`}
              strokeWidth="14"
            />
            <circle
              cx="200"
              cy="200"
              r="185"
              fill="none"
              stroke={`url(#${uid}-r2-rim)`}
              strokeWidth="2.5"
              opacity="0.95"
            />
            <circle
              cx="200"
              cy="200"
              r="171"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="1.5"
              opacity="0.65"
            />
            <circle cx="200" cy="22" r="4" fill="#BAE6FD" />
          </svg>
        </div>

        {/* Orbital Ring 3: Steep Vertical-Inclined Violet-Cobalt Ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[7%] flex items-center justify-center"
          style={{
            transform: 'rotateX(36deg) rotateY(-56deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          <svg
            viewBox="0 0 400 400"
            className="h-full w-full animate-orbit-cw-slow"
            style={{
              filter: isLight
                ? 'drop-shadow(0 8px 12px rgba(124,58,237,0.24))'
                : 'drop-shadow(0 0 10px rgba(139,92,246,0.38))',
            }}
          >
            <defs>
              <linearGradient id={`${uid}-r3-rim`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#C4B5FD" />
              </linearGradient>
            </defs>
            <circle
              cx="200"
              cy="200"
              r="174"
              fill="none"
              stroke="#17172A"
              strokeWidth="12"
              opacity="0.96"
            />
            <circle
              cx="200"
              cy="200"
              r="180"
              fill="none"
              stroke={`url(#${uid}-r3-rim)`}
              strokeWidth="2.4"
              opacity="0.95"
            />
            <circle
              cx="200"
              cy="200"
              r="168"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="1.4"
              strokeDasharray="170 60"
              opacity="0.75"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

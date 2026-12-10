import { motion } from 'motion/react';

interface ProcessStageVisualProps {
  step: string;
  isActive: boolean;
  isReached: boolean;
  isSectionVisible: boolean;
  prefersReducedMotion: boolean;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProcessStageVisual({
  step,
  isActive,
  isReached,
  isSectionVisible,
  prefersReducedMotion,
}: ProcessStageVisualProps) {
  const shouldAnimate = isSectionVisible && !prefersReducedMotion;

  return (
    <div
      aria-hidden="true"
      className={`relative h-36 w-full overflow-hidden rounded-xl border transition-all duration-300 [perspective:800px] ${
        isActive
          ? 'border-[#7C3AED]/45 bg-[#F8FAFC]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_10px_28px_-14px_rgba(124,58,237,0.3)] dark:border-[#22D3EE]/35 dark:bg-[#07070F]/90 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_30px_-14px_rgba(59,130,246,0.45)]'
          : 'border-[#E2E8F0]/90 bg-[#F1F5F9]/70 dark:border-white/[0.08] dark:bg-[#080812]/80'
      }`}
    >
      {step === '01' && (
        <DiscoverStageVisual
          isActive={isActive}
          shouldAnimate={shouldAnimate}
        />
      )}
      {step === '02' && (
        <DesignStageVisual
          isActive={isActive}
          shouldAnimate={shouldAnimate}
        />
      )}
      {step === '03' && (
        <DevelopStageVisual
          isActive={isActive}
          shouldAnimate={shouldAnimate}
        />
      )}
      {step === '04' && (
        <LaunchStageVisual
          isActive={isActive}
          isReached={isReached}
          shouldAnimate={shouldAnimate}
        />
      )}
    </div>
  );
}

function DiscoverStageVisual({
  isActive,
  shouldAnimate,
}: {
  isActive: boolean;
  shouldAnimate: boolean;
}) {
  const infoNodes = [
    { pos: 'left-[14%] top-[24%] h-2 w-2', tone: 'bg-[#8B5CF6]', delay: 0, dx: 6, dy: -8 },
    { pos: 'left-[26%] top-[68%] h-1.5 w-1.5', tone: 'bg-[#22D3EE]', delay: 0.4, dx: -5, dy: -6 },
    { pos: 'left-[48%] top-[20%] h-2.5 w-2.5', tone: 'bg-[#3B82F6]', delay: 0.8, dx: 4, dy: 7 },
    { pos: 'left-[72%] top-[28%] h-2 w-2', tone: 'bg-[#22D3EE]', delay: 1.1, dx: -6, dy: 5 },
    { pos: 'left-[82%] top-[68%] h-1.5 w-1.5', tone: 'bg-[#A78BFA]', delay: 0.2, dx: 5, dy: -7 },
    { pos: 'left-[62%] top-[76%] h-2 w-2', tone: 'bg-[#3B82F6]', delay: 0.9, dx: -4, dy: -6 },
  ];

  return (
    <div className="relative h-full w-full overflow-hidden">
      {/* Subtle tactical radar circles */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-24 w-24 rounded-full border border-[#7C3AED]/20 dark:border-[#8B5CF6]/20" />
        <div className="absolute h-14 w-14 rounded-full border border-dashed border-[#2563EB]/25 dark:border-[#22D3EE]/25" />
      </div>

      {/* Floating information particles */}
      {infoNodes.map((node, i) => (
        <motion.span
          key={i}
          animate={
            shouldAnimate
              ? {
                  x: [0, node.dx, 0],
                  y: [0, node.dy, 0],
                  opacity: isActive ? [0.55, 1, 0.55] : [0.35, 0.75, 0.35],
                  scale: isActive ? [0.95, 1.25, 0.95] : [0.9, 1.05, 0.9],
                }
              : { opacity: 0.7 }
          }
          transition={{
            duration: 3.2 + i * 0.35,
            delay: node.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute rounded-full ${node.pos} ${node.tone} shadow-[0_0_10px_currentColor]`}
        />
      ))}

      {/* Scanning light sweep */}
      <motion.div
        animate={
          shouldAnimate
            ? { y: [-24, 132, -24] }
            : { y: 48 }
        }
        transition={{
          duration: isActive ? 2.6 : 4.2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-[#22D3EE]/25 to-[#8B5CF6]/30 dark:via-[#22D3EE]/30 dark:to-[#8B5CF6]/35"
      >
        <div className="absolute inset-x-0 bottom-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
      </motion.div>

      {/* 3D Magnifying Glass / Discovery Lens */}
      <div className="relative z-10 flex h-full w-full items-center justify-center [transform-style:preserve-3d]">
        <motion.div
          animate={
            shouldAnimate
              ? {
                  rotateY: isActive ? [-12, 14, -12] : [-6, 6, -6],
                  rotateX: isActive ? [8, -8, 8] : [3, -3, 3],
                  y: [0, -4, 0],
                }
              : undefined
          }
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex items-center justify-center"
        >
          <div
            className={`relative flex h-14 w-14 items-center justify-center rounded-full border-2 backdrop-blur-md transition-all duration-300 ${
              isActive
                ? 'border-[#22D3EE] bg-gradient-to-br from-[#8B5CF6]/25 via-[#3B82F6]/20 to-[#22D3EE]/25 shadow-[0_0_24px_rgba(34,211,238,0.45)]'
                : 'border-[#7C3AED]/60 bg-gradient-to-br from-[#7C3AED]/15 to-[#2563EB]/15 dark:border-[#8B5CF6]/65'
            }`}
          >
            {/* Specular lens arc */}
            <div className="absolute top-1.5 left-2 h-3 w-5 -rotate-25 rounded-full bg-white/45 blur-[0.5px]" />
            {/* Inner discovery reticle */}
            <div className="h-3 w-3 rounded-full border border-[#22D3EE] bg-[#22D3EE]/30 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
          </div>
          {/* Lens Handle */}
          <div className="absolute -bottom-3.5 -right-3.5 h-5 w-1.5 -rotate-45 rounded-full bg-gradient-to-b from-[#22D3EE] to-[#8B5CF6] shadow-[0_0_10px_rgba(139,92,246,0.6)]" />
        </motion.div>
      </div>
    </div>
  );
}

function DesignStageVisual({
  isActive,
  shouldAnimate,
}: {
  isActive: boolean;
  shouldAnimate: boolean;
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-3">
      {/* Blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45 dark:opacity-35 bg-[linear-gradient(to_right,rgba(124,58,237,0.16)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.16)_1px,transparent_1px)] bg-[size:16px_16px]"
      />

      {/* Animated assembling wireframe website frame */}
      <motion.div
        animate={
          shouldAnimate
            ? {
                rotateX: isActive ? [4, -3, 4] : 2,
                rotateY: isActive ? [-8, 8, -8] : -4,
                y: [0, -3, 0],
              }
            : undefined
        }
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className={`relative z-10 flex h-28 w-[84%] flex-col gap-2 rounded-lg border p-2.5 backdrop-blur-md transition-colors duration-300 ${
          isActive
            ? 'border-[#8B5CF6]/70 bg-white/85 shadow-[0_0_22px_rgba(139,92,246,0.3)] dark:border-[#8B5CF6]/70 dark:bg-[#111122]/90'
            : 'border-[#CBD5E1] bg-white/75 dark:border-white/15 dark:bg-[#10101D]/80'
        }`}
      >
        {/* Corner blueprint anchor handles */}
        <span className="absolute -top-1 -left-1 h-2 w-2 rounded-[2px] border border-[#8B5CF6] bg-white dark:bg-[#080810]" />
        <span className="absolute -top-1 -right-1 h-2 w-2 rounded-[2px] border border-[#22D3EE] bg-white dark:bg-[#080810]" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-[2px] border border-[#22D3EE] bg-white dark:bg-[#080810]" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 rounded-[2px] border border-[#8B5CF6] bg-white dark:bg-[#080810]" />

        {/* Wireframe Top Navbar assembling from left */}
        <motion.div
          animate={
            shouldAnimate
              ? { x: [0, 0], opacity: [0.45, 1, 1, 0.45], scaleX: [0.88, 1, 1, 0.88] }
              : { opacity: 1 }
          }
          transition={{ duration: 3.6, repeat: Infinity, ease: EASE_OUT }}
          className="flex items-center justify-between rounded border border-dashed border-[#7C3AED]/45 bg-[#7C3AED]/10 px-2 py-1 dark:border-[#8B5CF6]/55 dark:bg-[#8B5CF6]/15 origin-left"
        >
          <span className="h-1.5 w-6 rounded-full bg-[#7C3AED]/70 dark:bg-[#A78BFA]" />
          <div className="flex gap-1">
            <span className="h-1 w-3 rounded-full bg-[#64748B]/50 dark:bg-white/30" />
            <span className="h-1 w-3 rounded-full bg-[#64748B]/50 dark:bg-white/30" />
          </div>
        </motion.div>

        {/* Assembling Hero + Card Grid */}
        <div className="grid flex-1 grid-cols-12 gap-2">
          <motion.div
            animate={
              shouldAnimate
                ? { y: [8, 0, 0, 8], opacity: [0.4, 1, 1, 0.4] }
                : { opacity: 1, y: 0 }
            }
            transition={{ duration: 3.6, delay: 0.25, repeat: Infinity, ease: EASE_OUT }}
            className="col-span-7 flex flex-col justify-between rounded border border-[#2563EB]/40 bg-[#2563EB]/10 p-1.5 dark:border-[#3B82F6]/45 dark:bg-[#3B82F6]/15"
          >
            <div className="space-y-1">
              <div className="h-2 w-4/5 rounded bg-[#7C3AED]/55 dark:bg-[#A78BFA]/70" />
              <div className="h-1.5 w-3/5 rounded bg-[#64748B]/40 dark:bg-white/25" />
            </div>
            <div className="h-2.5 w-10 rounded bg-gradient-to-r from-[#7C3AED] to-[#2563EB] opacity-85" />
          </motion.div>

          <motion.div
            animate={
              shouldAnimate
                ? { x: [10, 0, 0, 10], opacity: [0.35, 1, 1, 0.35] }
                : { opacity: 1, x: 0 }
            }
            transition={{ duration: 3.6, delay: 0.45, repeat: Infinity, ease: EASE_OUT }}
            className="col-span-5 flex flex-col gap-1.5"
          >
            <div className="flex-1 rounded border border-dashed border-[#22D3EE]/60 bg-[#22D3EE]/12" />
            <div className="h-4 rounded border border-[#8B5CF6]/45 bg-[#8B5CF6]/12" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

function DevelopStageVisual({
  isActive,
  shouldAnimate,
}: {
  isActive: boolean;
  shouldAnimate: boolean;
}) {
  return (
    <div className="relative flex h-full w-full items-center justify-center gap-2.5 overflow-hidden p-3">
      {/* Electric-blue illumination ambient */}
      <div
        className={`pointer-events-none absolute -right-6 -bottom-6 h-28 w-28 rounded-full bg-[#3B82F6]/25 blur-xl transition-opacity duration-300 ${
          isActive ? 'opacity-100' : 'opacity-45'
        }`}
      />

      {/* Code editor pane */}
      <div className="relative z-10 flex h-26 w-[44%] flex-col justify-between rounded-lg border border-[#3B82F6]/40 bg-[#0F172A] p-2 shadow-sm dark:border-[#3B82F6]/50 dark:bg-[#090C18]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] font-semibold text-[#22D3EE]">&lt;/&gt;</span>
          <span className="font-mono text-[8px] text-[#60A5FA]">TSX</span>
        </div>
        <div className="space-y-1.5">
          {[
            { w: 'w-4/5', color: 'bg-[#8B5CF6]', delay: 0 },
            { w: 'w-3/5', color: 'bg-[#3B82F6]', delay: 0.2 },
            { w: 'w-full', color: 'bg-[#22D3EE]', delay: 0.4 },
            { w: 'w-2/3', color: 'bg-[#60A5FA]', delay: 0.6 },
          ].map((line, i) => (
            <motion.div
              key={i}
              animate={
                shouldAnimate
                  ? { scaleX: [0.45, 1, 0.75, 1], opacity: [0.55, 1, 0.75, 1] }
                  : { scaleX: 1, opacity: 0.9 }
              }
              transition={{
                duration: 2.8,
                delay: line.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`h-1.5 origin-left rounded-full ${line.w} ${line.color}`}
            />
          ))}
        </div>
        <div className="flex gap-1">
          <span className="h-1 w-4 rounded-full bg-[#3B82F6]/45" />
          <span className="h-1 w-2.5 rounded-full bg-[#22D3EE]/55" />
        </div>
      </div>

      {/* Live morphing browser preview */}
      <motion.div
        animate={
          shouldAnimate
            ? {
                y: [2, -3, 2],
                rotateY: isActive ? [8, -4, 8] : 3,
              }
            : undefined
        }
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
        className={`relative z-10 flex h-26 w-[52%] flex-col justify-between overflow-hidden rounded-lg border p-2 transition-all duration-300 ${
          isActive
            ? 'border-[#22D3EE]/70 bg-white/95 shadow-[0_0_24px_rgba(59,130,246,0.42)] dark:border-[#3B82F6]/80 dark:bg-[#0F172A]/95'
            : 'border-[#CBD5E1] bg-white/85 dark:border-white/15 dark:bg-[#111528]'
        }`}
      >
        <div className="flex items-center gap-1 border-b border-slate-200/80 pb-1 dark:border-white/10">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
          <span className="ml-1 h-1.5 flex-1 rounded-full bg-slate-200 dark:bg-white/15" />
        </div>

        <motion.div
          animate={
            shouldAnimate
              ? { opacity: [0.65, 1, 0.65] }
              : { opacity: 1 }
          }
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          className="my-1.5 flex-1 rounded bg-gradient-to-br from-[#3B82F6]/25 via-[#8B5CF6]/20 to-[#22D3EE]/25 p-1.5"
        >
          <div className="h-2 w-4/5 rounded bg-gradient-to-r from-[#3B82F6] to-[#22D3EE]" />
          <div className="mt-1 h-1 w-3/5 rounded bg-[#64748B]/45 dark:bg-white/35" />
        </motion.div>

        <div className="grid grid-cols-2 gap-1">
          <div className="h-3.5 rounded bg-[#3B82F6]/20 border border-[#3B82F6]/30" />
          <div className="h-3.5 rounded bg-[#8B5CF6]/20 border border-[#8B5CF6]/30" />
        </div>
      </motion.div>
    </div>
  );
}

function LaunchStageVisual({
  isActive,
  isReached,
  shouldAnimate,
}: {
  isActive: boolean;
  isReached: boolean;
  shouldAnimate: boolean;
}) {
  const lit = isActive || isReached;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden p-3">
      {/* Illuminated final energy rail */}
      <motion.div
        animate={
          shouldAnimate
            ? { opacity: lit ? [0.7, 1, 0.7] : [0.25, 0.5, 0.25] }
            : { opacity: lit ? 0.95 : 0.35 }
        }
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute inset-x-3 bottom-2 h-[2px] rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#22D3EE] shadow-[0_0_12px_rgba(34,211,238,0.85)]"
      />

      {/* Completed Flagship Website Browser */}
      <motion.div
        animate={
          shouldAnimate
            ? {
                y: [0, -4, 0],
                rotateX: isActive ? [3, -2, 3] : 1,
                rotateY: isActive ? [-6, 6, -6] : -2,
              }
            : undefined
        }
        transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
        className={`relative z-10 flex h-26 w-[84%] flex-col justify-between overflow-hidden rounded-lg border p-2.5 backdrop-blur-md transition-all duration-300 ${
          lit
            ? 'border-[#22D3EE]/75 bg-gradient-to-br from-[#0F172A] via-[#131429] to-[#0B1120] text-white shadow-[0_0_26px_rgba(34,211,238,0.38)]'
            : 'border-[#CBD5E1] bg-white/90 text-[#111827] dark:border-white/15 dark:bg-[#111122]'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
          </div>

          {/* Glowing Launch Signal Beacon */}
          <div className="relative flex items-center gap-1">
            <span className="relative flex h-3 w-3 items-center justify-center">
              {shouldAnimate && (
                <motion.span
                  animate={{ scale: [1, 2.4], opacity: [0.85, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute inset-0 rounded-full bg-[#22D3EE]"
                />
              )}
              <span className="relative h-2 w-2 rounded-full bg-[#22D3EE] shadow-[0_0_10px_#22D3EE]" />
            </span>
            <span className="h-1.5 w-6 rounded-full bg-[#22D3EE]/45" />
          </div>
        </div>

        {/* Completed flagship hero & CTA */}
        <div className="my-1 rounded-md bg-gradient-to-r from-[#8B5CF6]/35 via-[#3B82F6]/30 to-[#22D3EE]/30 p-2">
          <div className="h-2 w-3/4 rounded-full bg-white/90" />
          <div className="mt-1 h-1.5 w-1/2 rounded-full bg-white/55" />
          <div className="mt-1.5 flex items-center gap-1.5">
            <span className="h-2.5 w-9 rounded bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]" />
            <span className="h-2.5 w-7 rounded border border-white/30 bg-white/10" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1">
          <span className="h-2.5 rounded bg-[#8B5CF6]/30" />
          <span className="h-2.5 rounded bg-[#3B82F6]/30" />
          <span className="h-2.5 rounded bg-[#22D3EE]/35" />
        </div>
      </motion.div>
    </div>
  );
}

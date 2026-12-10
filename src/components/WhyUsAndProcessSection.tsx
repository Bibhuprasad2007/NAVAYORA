import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { PROCESS_STEPS, type ProcessStep } from '../data/agencyData';
import {
  computeProcessCardTilt,
  computeScrollStageIndex,
  getStageConnectionStatus,
  PROCESS_STAGE_CONFIGS,
} from '../utils/processJourney';
import { ProcessEnergyPathway } from './ProcessEnergyPathway';
import { ProcessStageVisual } from './ProcessStageVisual';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ProcessStageCardProps {
  item: ProcessStep;
  index: number;
  activeStageIndex: number;
  isSectionVisible: boolean;
  prefersReducedMotion: boolean;
  canHover: boolean;
  onHoverStage: (index: number | null) => void;
  onSelectStage: (index: number) => void;
}

function ProcessStageCard({
  item,
  index,
  activeStageIndex,
  isSectionVisible,
  prefersReducedMotion,
  canHover,
  onHoverStage,
  onSelectStage,
}: ProcessStageCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const liftY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(20);

  const springCfg = { stiffness: 250, damping: 24, mass: 0.65 };
  const smoothRotateX = useSpring(rotateX, springCfg);
  const smoothRotateY = useSpring(rotateY, springCfg);
  const smoothLiftY = useSpring(liftY, { stiffness: 280, damping: 25 });
  const smoothGlareX = useSpring(glareX, { stiffness: 220, damping: 26 });
  const smoothGlareY = useSpring(glareY, { stiffness: 220, damping: 26 });

  const darkGlare = useMotionTemplate`radial-gradient(280px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(34, 211, 238, 0.16), rgba(139, 92, 246, 0.12) 45%, transparent 78%)`;
  const lightGlare = useMotionTemplate`radial-gradient(280px circle at ${smoothGlareX}% ${smoothGlareY}%, rgba(37, 99, 235, 0.12), rgba(124, 58, 237, 0.08) 45%, transparent 78%)`;

  const connectionStatus = getStageConnectionStatus(index, activeStageIndex);
  const isActive = connectionStatus === 'active' || isHovered;
  const isReached = connectionStatus !== 'upcoming';
  const stageConfig = PROCESS_STAGE_CONFIGS[index] ?? PROCESS_STAGE_CONFIGS[0];

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    onHoverStage(index);
    if (e.pointerType === 'mouse' && canHover) {
      setIsHovered(true);
      if (!prefersReducedMotion) {
        liftY.set(-8);
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !canHover || prefersReducedMotion) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const tilt = computeProcessCardTilt(
      e.clientX,
      e.clientY,
      el.getBoundingClientRect(),
      7,
    );
    rotateX.set(tilt.rotateX);
    rotateY.set(tilt.rotateY);
    glareX.set(tilt.glareX);
    glareY.set(tilt.glareY);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    onHoverStage(null);
    rotateX.set(0);
    rotateY.set(0);
    liftY.set(0);
    glareX.set(50);
    glareY.set(20);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      animate={
        prefersReducedMotion || isSectionVisible
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 28 }
      }
      transition={{
        duration: prefersReducedMotion ? 0 : 0.6,
        delay: prefersReducedMotion ? 0 : index * 0.1,
        ease: EASE_OUT_EXPO,
      }}
      className="relative h-full pl-10 sm:pl-0"
    >
      {/* Mobile vertical node dot */}
      <span
        aria-hidden="true"
        className={`absolute left-[19px] top-8 z-10 h-3 w-3 rounded-full border-2 transition-all duration-300 sm:hidden ${
          isActive
            ? 'scale-125 border-[#22D3EE] bg-[#8B5CF6] shadow-[0_0_12px_rgba(34,211,238,0.9)]'
            : isReached
              ? 'border-[#3B82F6] bg-[#3B82F6]/40'
              : 'border-[#CBD5E1] bg-white dark:border-white/25 dark:bg-[#080810]'
        }`}
      />

      {/* Ambient gentle float container (pauses when section off-screen) */}
      <motion.div
        animate={
          isSectionVisible && !prefersReducedMotion && !isHovered
            ? { y: [0, -4, 0] }
            : { y: 0 }
        }
        transition={{
          duration: 4.8,
          delay: stageConfig.floatDelaySec,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="h-full"
      >
        <motion.article
          ref={cardRef}
          data-testid={`process-stage-${item.step}`}
          data-stage-status={connectionStatus}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={() => onSelectStage(index)}
          style={
            prefersReducedMotion || !canHover
              ? undefined
              : {
                  rotateX: smoothRotateX,
                  rotateY: smoothRotateY,
                  y: smoothLiftY,
                  transformPerspective: 1100,
                }
          }
          className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 backdrop-blur-xl transition-all duration-300 ${
            isActive
              ? 'border-[#7C3AED]/70 bg-white/95 shadow-[0_24px_52px_-18px_rgba(124,58,237,0.28),0_8px_24px_-12px_rgba(37,99,235,0.22)] dark:border-[#22D3EE]/55 dark:bg-[#11111E]/90 dark:shadow-[0_26px_60px_-20px_rgba(59,130,246,0.5),0_0_30px_-10px_rgba(139,92,246,0.4)]'
              : isReached
                ? 'border-[#7C3AED]/35 bg-white/88 shadow-[var(--nv-shadow-card)] dark:border-[#8B5CF6]/35 dark:bg-[#11111C]/80 dark:shadow-[0_14px_34px_-22px_rgba(139,92,246,0.3)]'
                : 'border-[#E2E8F0] bg-white/82 shadow-[var(--nv-shadow-card)] hover:border-[#7C3AED]/50 dark:border-white/[0.08] dark:bg-[#11111C]/72 dark:shadow-none dark:hover:border-[#8B5CF6]/50'
          }`}
        >
          {/* Neon gradient rim on active/hovered stage */}
          <div
            aria-hidden="true"
            className={`services-gradient-border pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-[#7C3AED] via-[#2563EB] to-[#0891B2] dark:from-[#8B5CF6] dark:via-[#3B82F6] dark:to-[#22D3EE] transition-opacity duration-300 ${
              isActive ? 'opacity-100' : isReached ? 'opacity-40' : 'opacity-0'
            }`}
          />

          {/* Glass reflection / cursor specular highlight */}
          <motion.div
            aria-hidden="true"
            style={{ background: lightGlare }}
            className={`pointer-events-none absolute inset-0 rounded-2xl dark:hidden transition-opacity duration-300 ${
              isHovered || isActive ? 'opacity-100' : 'opacity-0'
            }`}
          />
          <motion.div
            aria-hidden="true"
            style={{ background: darkGlare }}
            className={`pointer-events-none absolute inset-0 hidden rounded-2xl dark:block transition-opacity duration-300 ${
              isHovered || isActive ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Top glass edge reflection line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/25"
          />

          <div className="relative z-10">
            <div className="flex items-center justify-between gap-3">
              <div
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full border font-mono text-xs font-semibold tabular-nums transition-all duration-300 ${
                  isActive
                    ? 'border-[#7C3AED] bg-gradient-to-br from-[#7C3AED] to-[#2563EB] text-white shadow-[0_0_18px_rgba(124,58,237,0.45)] dark:border-[#22D3EE]/70 dark:from-[#8B5CF6] dark:via-[#3B82F6] dark:to-[#0891B2] dark:shadow-[0_0_20px_rgba(34,211,238,0.45)]'
                    : isReached
                      ? 'border-[#7C3AED]/55 bg-[#7C3AED]/10 text-[#5B21B6] dark:border-[#8B5CF6]/55 dark:bg-[#8B5CF6]/15 dark:text-white'
                      : 'border-[#7C3AED]/35 bg-[#F8FAFC] text-[#111827] dark:border-[#8B5CF6]/35 dark:bg-[#080810] dark:text-white'
                }`}
              >
                {item.step}
              </div>

              <span
                className={`font-mono text-[11px] tracking-wide transition-colors duration-300 ${
                  isActive
                    ? 'text-[#7C3AED] dark:text-[#22D3EE]'
                    : 'text-[#64748B]/75 dark:text-[#A1A1AA]/70'
                }`}
              >
                {stageConfig.accentLabel}
              </span>
            </div>

            {/* Interactive 3D Stage-Specific Mini Viewport */}
            <div className="mt-4">
              <ProcessStageVisual
                step={item.step}
                isActive={isActive}
                isReached={isReached}
                isSectionVisible={isSectionVisible}
                prefersReducedMotion={prefersReducedMotion}
              />
            </div>

            <h3 className="mt-5 font-display text-xl font-semibold text-[#111827] dark:text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
              {item.description}
            </p>
          </div>

          <p className="relative z-10 mt-5 border-t border-[#E2E8F0] dark:border-white/[0.08] pt-4 text-xs text-[#64748B] dark:text-[#A1A1AA]">
            {item.outcome}
          </p>
        </motion.article>
      </motion.div>
    </motion.div>
  );
}

export function WhyUsAndProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [canHover, setCanHover] = useState(true);
  const [hoveredStageIndex, setHoveredStageIndex] = useState<number | null>(null);
  const [pinnedStageIndex, setPinnedStageIndex] = useState<number | null>(null);
  const [ambientStageIndex, setAmbientStageIndex] = useState(0);
  const [scrollStageIndex, setScrollStageIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.78', 'end 0.38'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest <= 0.02 || latest >= 0.98) {
      setScrollStageIndex(null);
      return;
    }
    setScrollStageIndex(computeScrollStageIndex(latest, PROCESS_STEPS.length));
  });

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(hoverQuery.matches);
    sync();

    if (typeof hoverQuery.addEventListener === 'function') {
      hoverQuery.addEventListener('change', sync);
      return () => hoverQuery.removeEventListener('change', sync);
    }
    hoverQuery.addListener(sync);
    return () => hoverQuery.removeListener(sync);
  }, []);

  useEffect(() => {
    const target = sectionRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      setIsSectionVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsSectionVisible(entry.isIntersecting);
      },
      { threshold: 0.06 },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isSectionVisible || prefersReducedMotion || hoveredStageIndex !== null) {
      return;
    }

    const interval = window.setInterval(() => {
      setAmbientStageIndex((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 2800);

    return () => window.clearInterval(interval);
  }, [isSectionVisible, prefersReducedMotion, hoveredStageIndex]);

  const activeStageIndex =
    hoveredStageIndex ?? pinnedStageIndex ?? scrollStageIndex ?? ambientStageIndex;

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] dark:border-white/[0.06] dark:bg-[#080810] py-20 sm:py-28 transition-colors duration-200"
    >
      {/* Ambient architectural purple / electric-blue / cyan backdrop glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 left-[12%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.09)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(139,92,246,0.16)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute top-[20%] left-[42%] h-[340px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.08)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.14)_0%,transparent_70%)] blur-3xl" />
        <div className="absolute -bottom-32 right-[8%] h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(8,145,178,0.08)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(34,211,238,0.12)_0%,transparent_70%)] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#7C3AED] dark:text-[#A78BFA]">
              Our Process
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-white">
              From Idea to Launch
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
            A transparent four-stage workflow designed to keep strategy, design, and engineering aligned.
          </p>
        </div>

        {/* Interactive Stage Selector Pill-Free Breadcrumb Trail */}
        <div className="mt-8 flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#A1A1AA]">
          {PROCESS_STEPS.map((stepItem, idx) => {
            const isCurr = idx === activeStageIndex;
            const isPast = idx < activeStageIndex;
            return (
              <div key={stepItem.step} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPinnedStageIndex((prev) => (prev === idx ? null : idx))}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#22D3EE] ${
                    isCurr
                      ? 'text-[#7C3AED] dark:text-[#22D3EE]'
                      : isPast
                        ? 'text-[#111827] dark:text-white/85'
                        : 'text-[#64748B] hover:text-[#111827] dark:text-[#A1A1AA] dark:hover:text-white'
                  }`}
                >
                  <span className="font-mono tabular-nums">{stepItem.step}.</span>
                  <span>{stepItem.title}</span>
                </button>
                {idx < PROCESS_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`h-px w-4 transition-colors duration-300 ${
                      isPast
                        ? 'bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]'
                        : 'bg-[#CBD5E1] dark:bg-white/15'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="relative mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 [perspective:1200px]">
          <ProcessEnergyPathway
            activeStageIndex={activeStageIndex}
            isSectionVisible={isSectionVisible}
            prefersReducedMotion={prefersReducedMotion}
          />

          {PROCESS_STEPS.map((item, idx) => (
            <ProcessStageCard
              key={item.step}
              item={item}
              index={idx}
              activeStageIndex={activeStageIndex}
              isSectionVisible={isSectionVisible}
              prefersReducedMotion={prefersReducedMotion}
              canHover={canHover}
              onHoverStage={setHoveredStageIndex}
              onSelectStage={(clickedIdx) =>
                setPinnedStageIndex((prev) => (prev === clickedIdx ? null : clickedIdx))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Layers, X } from 'lucide-react';
import { CONCEPT_PROJECTS, type ConceptProject } from '../data/agencyData';
import {
  computeTunnelCardTransform,
  getTunnelResponsiveMetrics,
  type GalleryWing,
  type TunnelResponsiveMetrics,
} from '../utils/gallery3d';
import { useTheme } from '../context/ThemeContext';

interface PortfolioSectionProps {
  onRequestConcept: (serviceTitle: string) => void;
}

interface WingSlot {
  project: ConceptProject;
  wing: GalleryWing;
  slotIndex: number;
  slotsPerWing: number;
}

const BASE_DRIFT_SPEED = 0.036; // cycles per second for a calm, continuous inward flow
const HOVER_DRIFT_MULTIPLIER = 0.14;
const STATIC_REDUCED_MOTION_CYCLES = 0.08;

export function PortfolioSection({ onRequestConcept }: PortfolioSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { theme } = useTheme();
  const isLight = theme === 'light';
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isHoveredRef = useRef(false);
  const isVisibleRef = useRef(true);
  const elapsedCyclesRef = useRef(STATIC_REDUCED_MOTION_CYCLES);
  const speedMultiplierRef = useRef(1);

  const [selectedProject, setSelectedProject] = useState<ConceptProject | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [viewportWidth, setViewportWidth] = useState<number>(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  const metrics: TunnelResponsiveMetrics = useMemo(
    () => getTunnelResponsiveMetrics(viewportWidth),
    [viewportWidth]
  );

  // Split the 10 distinct industry concepts across balanced left & right perspective wings
  const wingSlots: WingSlot[] = useMemo(() => {
    const leftProjects = CONCEPT_PROJECTS.filter((_, idx) => idx % 2 === 0);
    const rightProjects = CONCEPT_PROJECTS.filter((_, idx) => idx % 2 === 1);

    const left: WingSlot[] = leftProjects.map((project, slotIndex) => ({
      project,
      wing: 'left',
      slotIndex,
      slotsPerWing: leftProjects.length,
    }));

    const right: WingSlot[] = rightProjects.map((project, slotIndex) => ({
      project,
      wing: 'right',
      slotIndex,
      slotsPerWing: rightProjects.length,
    }));

    return [...left, ...right];
  }, []);

  // Track responsive viewport width
  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Apply 3D transforms to card nodes cleanly without triggering React re-renders
  const applyFrameTransforms = useMemo(() => {
    return (cycles: number, currentMetrics: TunnelResponsiveMetrics) => {
      wingSlots.forEach((slot, index) => {
        const node = cardRefs.current[index];
        if (!node) return;

        const t = computeTunnelCardTransform({
          slotIndex: slot.slotIndex,
          slotsPerWing: slot.slotsPerWing,
          wing: slot.wing,
          elapsedCycles: cycles,
          metrics: currentMetrics,
        });

        node.style.transform = `translate3d(-50%, -50%, 0) translate3d(${t.x}px, ${t.y}px, ${t.z}px) scale(${t.scale}) rotateY(${t.rotateY}deg) rotateX(${t.rotateX}deg)`;
        node.style.opacity = String(t.opacity);
        node.style.zIndex = String(t.zIndex);
        node.style.pointerEvents = t.pointerInteractive ? 'auto' : 'none';
      });
    };
  }, [wingSlots]);

  // Continuous 60fps infinite 3D perspective animation loop, paused when offscreen or reduced-motion
  useEffect(() => {
    applyFrameTransforms(elapsedCyclesRef.current, metrics);

    if (prefersReducedMotion) {
      return;
    }

    const sectionEl = sectionRef.current;
    let observer: IntersectionObserver | null = null;
    if (sectionEl && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          isVisibleRef.current = entries.some((entry) => entry.isIntersecting);
        },
        { threshold: 0.05 }
      );
      observer.observe(sectionEl);
    }

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dtSeconds = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (isVisibleRef.current && !selectedProject) {
        const targetMult = isHoveredRef.current ? HOVER_DRIFT_MULTIPLIER : 1;
        speedMultiplierRef.current += (targetMult - speedMultiplierRef.current) * 0.08;
        elapsedCyclesRef.current =
          (elapsedCyclesRef.current + dtSeconds * BASE_DRIFT_SPEED * speedMultiplierRef.current) % 1000;
        applyFrameTransforms(elapsedCyclesRef.current, metrics);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, [applyFrameTransforms, metrics, prefersReducedMotion, selectedProject]);

  // Escape key dismissal for concept details modal
  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-x-clip border-b border-[#E2E8F0] bg-[#EEF3FB] dark:border-white/[0.06] dark:bg-[#06060D] py-14 sm:py-20 transition-colors duration-200"
    >
      {/* Ambient architectural purple-blue tunnel depth glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className={`absolute left-1/2 top-1/2 h-[540px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl ${
            isLight
              ? 'bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.11)_0%,rgba(37,99,235,0.08)_42%,transparent_72%)]'
              : 'bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.16)_0%,rgba(59,130,246,0.10)_42%,transparent_72%)]'
          }`}
        />
        <div className="absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-[#EEF3FB]/90 dark:from-[#06060D]/90 to-transparent z-30" />
        <div className="absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-[#EEF3FB]/90 dark:from-[#06060D]/90 to-transparent z-30" />
      </div>

      {/* 3D Perspective Stage */}
      <div
        data-testid="projects-tunnel-stage"
        className="relative mx-auto w-full overflow-hidden select-none"
        style={{
          height: `${metrics.stageHeightPx}px`,
          perspective: `${metrics.perspectivePx}px`,
          perspectiveOrigin: '50% 50%',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Seamless borderless horizon depth glow behind central text */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[480px] sm:h-[460px] sm:w-[620px] -translate-x-1/2 -translate-y-1/2 ${
            isLight
              ? 'bg-[radial-gradient(ellipse_at_center,rgba(238,243,251,0.94)_0%,rgba(37,99,235,0.06)_45%,transparent_75%)]'
              : 'bg-[radial-gradient(ellipse_at_center,rgba(6,6,13,0.92)_0%,rgba(59,130,246,0.06)_45%,transparent_75%)]'
          }`}
        />

        {/* Infinite Flowing Left & Right 3D Project Cards */}
        <div
          className="absolute inset-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {wingSlots.map((slot, index) => {
            const { project } = slot;
            const isFailed = Boolean(failedImages[project.id]);
            return (
              <button
                key={project.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                type="button"
                onClick={() => setSelectedProject(project)}
                onMouseEnter={() => {
                  isHoveredRef.current = true;
                }}
                onMouseLeave={() => {
                  isHoveredRef.current = false;
                }}
                onFocus={() => {
                  isHoveredRef.current = true;
                }}
                onBlur={() => {
                  isHoveredRef.current = false;
                }}
                aria-label={`View project: ${project.title} (${project.categoryLabel})`}
                className="group absolute left-1/2 top-1/2 cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-xl will-change-transform"
                style={{
                  width: `${metrics.cardWidth}px`,
                  height: `${metrics.cardHeight}px`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl border border-[#CBD5E1] bg-white shadow-[0_20px_50px_-14px_rgba(15,23,42,0.22)] transition-[transform,border-color,box-shadow,filter] duration-200 ease-out group-hover:scale-[1.06] group-hover:border-[#7C3AED]/75 group-hover:shadow-[0_0_32px_rgba(124,58,237,0.26)] group-focus-visible:scale-[1.06] group-focus-visible:border-[#2563EB] dark:border-white/[0.14] dark:bg-[#0E0E1A] dark:shadow-[0_24px_64px_rgba(0,0,0,0.78)] dark:group-hover:border-[#8B5CF6]/75 dark:group-hover:shadow-[0_0_40px_rgba(139,92,246,0.34)] dark:group-focus-visible:border-[#3B82F6]">
                  {!isFailed ? (
                    <img
                      src={project.imagePath}
                      alt={project.imageAlt}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => markImageFailed(project.id)}
                      className="h-full w-full object-cover transition-[filter,transform] duration-300 group-hover:brightness-110 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.12),#FFFFFF_75%)] dark:bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.22),#0B0B14_75%)] p-5 text-center">
                      <Layers className="h-7 w-7 text-[#2563EB] dark:text-[#3B82F6]" aria-hidden="true" />
                      <span className="font-display text-sm font-medium text-[#111827] dark:text-white">
                        {project.title}
                      </span>
                    </div>
                  )}

                  {/* Hover / Focus Project Details Overlay (kept deep slate scrim for readability over dark UI screenshots) */}
                  <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#06060D]/95 via-[#06060D]/60 to-transparent p-2.5 sm:p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                    <p className="text-[10px] sm:text-xs font-medium text-[#A78BFA] truncate">
                      {project.categoryLabel}
                    </p>
                    <div className="mt-0.5 flex items-center justify-between gap-2">
                      <span className="font-display text-[11px] sm:text-sm font-semibold text-white leading-tight truncate">
                        {project.title}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-0.5 text-[10px] sm:text-xs font-semibold text-[#60A5FA] whitespace-nowrap">
                        View Project
                        <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Clean Central Focal Typography */}
        <div className="pointer-events-none relative z-40 flex h-full w-full items-center justify-center px-5">
          <div className="max-w-[330px] sm:max-w-[440px] px-5 py-6 sm:px-8 sm:py-8 text-center">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#7C3AED] dark:text-[#A78BFA]">
              Concept Projects
            </p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.08] text-[#111827] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              OUR CREATIVE WORK
            </h2>
            <p className="mt-2.5 text-sm sm:text-base font-medium leading-relaxed text-[#475569] dark:text-[#A1A1AA]">
              Digital Experiences. Real Possibilities.
            </p>
            <p className="mt-2 text-[11px] sm:text-xs text-[#64748B] dark:text-[#A1A1AA]/75 whitespace-nowrap">
              Select any preview to view details
            </p>
          </div>
        </div>
      </div>

      {/* Accessible Concept Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="concept-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 dark:bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-2xl dark:border-white/15 dark:bg-[#11111C]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#7C3AED] dark:text-[#A78BFA]">
                  Concept Project <span aria-hidden="true" className="mx-1.5 text-[#CBD5E1] dark:text-white/25">·</span>{' '}
                  {selectedProject.categoryLabel}
                </p>
                <h3
                  id="concept-modal-title"
                  className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#111827] dark:text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] transition-colors hover:text-[#111827] dark:border-white/10 dark:bg-[#080810] dark:text-[#A1A1AA] dark:hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] dark:border-white/[0.08] dark:bg-[#080810]">
              {!failedImages[selectedProject.id] ? (
                <img
                  src={selectedProject.imagePath}
                  alt={selectedProject.imageAlt}
                  referrerPolicy="no-referrer"
                  className="max-h-[280px] sm:max-h-[320px] w-full object-cover"
                />
              ) : (
                <div className="flex h-[240px] w-full items-center justify-center text-[#64748B] dark:text-[#A1A1AA]">
                  {selectedProject.title}
                </div>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#475569] dark:text-[#A1A1AA]">
              {selectedProject.summary}
            </p>

            <div className="mt-4 border-t border-[#E2E8F0] dark:border-white/[0.08] pt-4">
              <p className="text-xs font-semibold tracking-wide text-[#111827] dark:text-white">
                Key Architectural Highlights
              </p>
              <ul className="mt-2.5 space-y-2">
                {selectedProject.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#475569] dark:text-[#A1A1AA]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB] dark:text-[#3B82F6]" aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-[#64748B] dark:text-[#A1A1AA]/80">{selectedProject.scopeNote}</p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-3 border-t border-[#E2E8F0] dark:border-white/[0.08] pt-4">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="min-h-[42px] rounded-lg border border-[#CBD5E1] bg-white px-4 py-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#111827] dark:border-white/15 dark:bg-transparent dark:text-[#A1A1AA] dark:hover:text-white cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const service = selectedProject.recommendedService;
                  setSelectedProject(null);
                  onRequestConcept(service);
                }}
                className="min-h-[42px] rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#2563EB] dark:from-[#8B5CF6] dark:to-[#3B82F6] px-5 py-2 text-sm font-semibold text-white transition-all hover:brightness-110 cursor-pointer"
              >
                Request Similar Project
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

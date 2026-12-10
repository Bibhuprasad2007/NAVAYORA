import { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { ServiceItem } from '../data/agencyData';
import { computeCardTilt, getServiceEntranceDelay } from '../utils/serviceCardTilt';
import { ServiceAnimatedIcon } from './ServiceAnimatedIcon';

interface InteractiveServiceCardProps {
  service: ServiceItem;
  index: number;
  isSectionVisible: boolean;
  prefersReducedMotion: boolean;
  canHover: boolean;
  onSelectService: (serviceTitle: string) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function InteractiveServiceCard({
  service,
  index,
  isSectionVisible,
  prefersReducedMotion,
  canHover,
  onSelectService,
}: InteractiveServiceCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const touchTimerRef = useRef<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isTouchActive, setIsTouchActive] = useState(false);
  const [isFocusedWithin, setIsFocusedWithin] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const liftY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(22);

  const tiltSpring = { stiffness: 260, damping: 24, mass: 0.6 };
  const smoothRotateX = useSpring(rotateX, tiltSpring);
  const smoothRotateY = useSpring(rotateY, tiltSpring);
  const smoothLiftY = useSpring(liftY, { stiffness: 300, damping: 26 });
  const smoothGlowX = useSpring(glowX, { stiffness: 220, damping: 28 });
  const smoothGlowY = useSpring(glowY, { stiffness: 220, damping: 28 });

  const darkSpotlight = useMotionTemplate`radial-gradient(320px circle at ${smoothGlowX}% ${smoothGlowY}%, rgba(139, 92, 246, 0.2), rgba(59, 130, 246, 0.11) 46%, transparent 78%)`;
  const lightSpotlight = useMotionTemplate`radial-gradient(320px circle at ${smoothGlowX}% ${smoothGlowY}%, rgba(124, 58, 237, 0.11), rgba(37, 99, 235, 0.065) 46%, transparent 78%)`;

  useEffect(() => {
    return () => {
      if (touchTimerRef.current !== null) {
        window.clearTimeout(touchTimerRef.current);
      }
    };
  }, []);

  const resetTilt = () => {
    setIsHovered(false);
    rotateX.set(0);
    rotateY.set(0);
    liftY.set(0);
    glowX.set(50);
    glowY.set(22);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse' && canHover) {
      setIsHovered(true);
      if (!prefersReducedMotion) {
        liftY.set(-6);
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !canHover || prefersReducedMotion) {
      return;
    }
    const element = cardRef.current;
    if (!element) {
      return;
    }
    const next = computeCardTilt(
      e.clientX,
      e.clientY,
      element.getBoundingClientRect(),
      6.5,
    );
    rotateX.set(next.rotateX);
    rotateY.set(next.rotateY);
    glowX.set(next.glowX);
    glowY.set(next.glowY);
    liftY.set(-6);
  };

  const handlePointerLeave = () => {
    resetTilt();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse' && canHover) {
      return;
    }
    setIsTouchActive(true);
    if (touchTimerRef.current !== null) {
      window.clearTimeout(touchTimerRef.current);
    }
    touchTimerRef.current = window.setTimeout(() => {
      setIsTouchActive(false);
    }, 650);
  };

  const isIconActive = isHovered || isTouchActive || isFocusedWithin;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      animate={
        prefersReducedMotion || isSectionVisible
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 24 }
      }
      transition={{
        duration: prefersReducedMotion ? 0 : 0.55,
        delay: prefersReducedMotion ? 0 : getServiceEntranceDelay(index),
        ease: EASE_OUT_EXPO,
      }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        data-testid={`service-card-${service.id}`}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onFocusCapture={() => setIsFocusedWithin(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsFocusedWithin(false);
          }
        }}
        style={
          prefersReducedMotion || !canHover
            ? undefined
            : {
                rotateX: smoothRotateX,
                rotateY: smoothRotateY,
                y: smoothLiftY,
                transformPerspective: 1000,
              }
        }
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border bg-white p-7 transition-[border-color,box-shadow,transform] duration-200 active:scale-[0.988] dark:bg-[#11111C] ${
          isTouchActive
            ? 'border-[#7C3AED]/75 shadow-[0_20px_44px_-16px_rgba(124,58,237,0.26),0_6px_18px_-10px_rgba(37,99,235,0.20)] dark:border-[#8B5CF6]/70 dark:shadow-[0_22px_50px_-20px_rgba(139,92,246,0.45)]'
            : 'border-[#E2E8F0] shadow-[var(--nv-shadow-card)] hover:border-[#7C3AED]/65 hover:shadow-[0_22px_48px_-16px_rgba(124,58,237,0.26),0_8px_24px_-12px_rgba(37,99,235,0.2)] dark:border-white/[0.08] dark:shadow-none dark:hover:border-[#8B5CF6]/60 dark:hover:shadow-[0_24px_55px_-20px_rgba(139,92,246,0.45),0_12px_32px_-18px_rgba(59,130,246,0.35)]'
        }`}
      >
        {/* Purple & Electric-Blue Glowing Perimeter Ring */}
        <div
          aria-hidden="true"
          className={`services-gradient-border pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-[#7C3AED]/95 via-[#2563EB]/90 to-[#7C3AED]/95 dark:from-[#8B5CF6]/90 dark:via-[#3B82F6]/85 dark:to-[#8B5CF6]/90 transition-opacity duration-300 ${
            isHovered || isTouchActive || isFocusedWithin ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Cursor-Tracking Internal Gradient Lighting (Light & Dark paired) */}
        <motion.div
          aria-hidden="true"
          style={{ background: lightSpotlight }}
          className={`pointer-events-none absolute inset-0 rounded-2xl dark:hidden transition-opacity duration-300 ${
            isHovered || isTouchActive ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <motion.div
          aria-hidden="true"
          style={{ background: darkSpotlight }}
          className={`pointer-events-none absolute inset-0 hidden rounded-2xl dark:block transition-opacity duration-300 ${
            isHovered || isTouchActive ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Subtle Animated Ambient Gradient Accent Inside Card */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-gradient-to-br from-[#7C3AED]/15 via-[#2563EB]/12 to-transparent blur-2xl dark:from-[#8B5CF6]/20 dark:via-[#3B82F6]/15 transition-opacity duration-500 ${
            isHovered || isTouchActive ? 'opacity-100' : 'opacity-30'
          }`}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-4">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-200 ${
                isIconActive
                  ? 'border-[#7C3AED]/40 bg-gradient-to-br from-[#7C3AED]/18 to-[#2563EB]/18 shadow-[0_8px_18px_-8px_rgba(124,58,237,0.35)] dark:border-[#8B5CF6]/45 dark:from-[#8B5CF6]/30 dark:to-[#3B82F6]/30 dark:shadow-[0_8px_20px_-8px_rgba(139,92,246,0.55)]'
                  : 'border-[#E2E8F0] bg-gradient-to-br from-[#7C3AED]/10 to-[#2563EB]/10 dark:border-white/10 dark:from-[#8B5CF6]/15 dark:to-[#3B82F6]/15'
              }`}
            >
              <ServiceAnimatedIcon
                iconName={service.iconName}
                isActive={isIconActive}
                prefersReducedMotion={prefersReducedMotion}
              />
            </div>
            <span className="font-mono text-xs tabular-nums text-[#64748B] transition-colors duration-200 group-hover:text-[#7C3AED] dark:text-[#A1A1AA] dark:group-hover:text-[#A78BFA]">
              {service.number}
            </span>
          </div>

          <h3 className="mt-6 font-display text-xl font-semibold text-[#111827] dark:text-white">
            {service.title}
          </h3>
          <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
            {service.description}
          </p>
        </div>

        <div className="relative z-10 mt-6 border-t border-[#E2E8F0] dark:border-white/[0.07] pt-5">
          <p className="text-xs leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
            {service.deliverables.join(' · ')}
          </p>
          <button
            type="button"
            onClick={() => onSelectService(service.title)}
            className="group/btn relative mt-4 inline-flex min-h-[40px] -ml-2.5 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-[#111827] transition-all duration-200 hover:bg-[#7C3AED]/[0.07] hover:text-[#7C3AED] active:scale-[0.98] dark:text-white dark:hover:bg-[#8B5CF6]/[0.12] dark:hover:text-[#A78BFA] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6]"
          >
            <span className="relative after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-[#7C3AED] after:to-[#2563EB] after:transition-transform after:duration-200 group-hover/btn:after:scale-x-100 dark:after:from-[#8B5CF6] dark:after:to-[#3B82F6]">
              Inquire about {service.title}
            </span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1"
              aria-hidden="true"
            />
          </button>
        </div>
      </motion.article>
    </motion.div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SERVICES } from '../data/agencyData';
import { SERVICE_PARTICLES } from '../utils/serviceCardTilt';
import { InteractiveServiceCard } from './InteractiveServiceCard';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncHoverCapability = () => {
      setCanHover(hoverQuery.matches);
    };
    syncHoverCapability();

    if (typeof hoverQuery.addEventListener === 'function') {
      hoverQuery.addEventListener('change', syncHoverCapability);
      return () => hoverQuery.removeEventListener('change', syncHoverCapability);
    }
    hoverQuery.addListener(syncHoverCapability);
    return () => hoverQuery.removeListener(syncHoverCapability);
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
      {
        threshold: 0.08,
      },
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-[#F1F5F9]/75 dark:border-white/[0.06] dark:bg-[#11111C]/40 py-20 sm:py-28 transition-colors duration-200"
    >
      {/* Low-intensity purple-blue ambient lighting & animated gradient */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-services-ambient absolute -top-28 -left-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.10)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(139,92,246,0.14)_0%,transparent_70%)] blur-2xl" />
        <div className="animate-services-ambient absolute -bottom-32 -right-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.09)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(59,130,246,0.14)_0%,transparent_70%)] blur-2xl" />
        <div className="animate-services-gradient absolute inset-x-[-10%] top-[24%] h-[56%] rounded-full bg-gradient-to-r from-[#7C3AED]/[0.05] via-[#2563EB]/[0.06] to-[#7C3AED]/[0.05] dark:from-[#8B5CF6]/[0.07] dark:via-[#3B82F6]/[0.07] dark:to-[#8B5CF6]/[0.07] blur-3xl" />

        {/* Subtle floating particles */}
        {SERVICE_PARTICLES.map((particle) => (
          <motion.span
            key={particle.id}
            animate={
              prefersReducedMotion
                ? { opacity: particle.opacityDark * 0.7 }
                : {
                    y: [0, -14, 0],
                    x: [0, particle.tone === 'purple' ? 5 : -5, 0],
                    opacity: [
                      particle.opacityLight,
                      particle.opacityDark,
                      particle.opacityLight,
                    ],
                  }
            }
            transition={{
              duration: particle.durationSec,
              delay: particle.delaySec,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`absolute rounded-full ${particle.positionClass} ${
              particle.tone === 'purple'
                ? 'bg-[#7C3AED]/45 dark:bg-[#A78BFA]/70 dark:shadow-[0_0_8px_rgba(139,92,246,0.45)]'
                : 'bg-[#2563EB]/45 dark:bg-[#60A5FA]/70 dark:shadow-[0_0_8px_rgba(59,130,246,0.45)]'
            }`}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
              Services
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-white">
              What We Do
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
            End-to-end web design and frontend engineering tailored for startups, growing brands, and digital-first enterprises.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <InteractiveServiceCard
              key={service.id}
              service={service}
              index={index}
              isSectionVisible={isSectionVisible}
              prefersReducedMotion={prefersReducedMotion}
              canHover={canHover}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

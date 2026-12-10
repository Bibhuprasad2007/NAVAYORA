import { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, Code2, Globe2, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onStartProject: () => void;
  onExploreWork: () => void;
}

export function HeroSection({ onStartProject, onExploreWork }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const visualParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-white/[0.06] pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32"
    >
      {/* Subtle architectural background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.18)_0%,rgba(59,130,246,0.10)_42%,transparent_72%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-160px] left-[-12%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(59,130,246,0.12)_0%,transparent_68%)] blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left: Primary Narrative & CTA */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#A1A1AA]">
            Web Design &amp; Development <span aria-hidden="true" className="mx-2 text-white/25">·</span> Serving India &amp; USA
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.2rem,3.85vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-white">
            Building Digital Experiences That{' '}
            <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#3B82F6] bg-clip-text text-transparent">
              Move Businesses Forward.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
            We design and develop powerful websites that help brands stand out, connect with customers, and grow in the digital world.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex min-h-[46px] items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-[0_0_32px_-8px_rgba(139,92,246,0.6)] transition-all duration-200 hover:brightness-110 active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080810]"
            >
              <span>Start a Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-white/15 bg-[#11111C] px-6 py-3 text-sm sm:text-base font-medium text-white transition-all duration-200 hover:border-[#8B5CF6]/60 hover:bg-[#161625] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              Explore Our Work
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/[0.08] pt-6 text-sm text-[#A1A1AA]">
            <div className="flex items-center gap-2 whitespace-nowrap">
              <Sparkles className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <span>Creative Design</span>
            </div>
            <span aria-hidden="true" className="hidden sm:inline text-white/20">·</span>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <Code2 className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
              <span>Modern Development</span>
            </div>
            <span aria-hidden="true" className="hidden sm:inline text-white/20">·</span>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <Globe2 className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <span>Global Reach</span>
            </div>
          </div>
        </motion.div>

        {/* Right: 3D Orbital Digital Visual with Subtle Parallax */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: visualParallaxY }}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex w-full max-w-[480px] items-center justify-center lg:col-span-5 lg:max-w-none"
        >
          <div className="relative aspect-square w-full max-w-[480px] flex items-center justify-center">
            {/* Ambient rotating orbital rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 rounded-full border border-[#8B5CF6]/20 animate-orbit-slow"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-9 rounded-full border border-dashed border-[#3B82F6]/25 animate-orbit-reverse"
            />

            {!heroImgFailed ? (
              <div className="relative z-10 h-[88%] w-[88%] overflow-hidden rounded-full [mask-image:radial-gradient(circle,black_58%,transparent_98%)]">
                <img
                  src="/src/assets/images/hero_orbital_visual_1796885846131.jpg"
                  alt="Abstract 3D dark obsidian sphere with glowing purple and electric blue orbital rings"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover scale-[1.06]"
                />
              </div>
            ) : (
              <div className="relative z-10 flex h-[84%] w-[84%] items-center justify-center rounded-full bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.28)_0%,rgba(59,130,246,0.14)_45%,#080810_85%)]">
                <div className="h-44 w-44 rounded-full border border-[#8B5CF6]/50 bg-[#11111C]/90 shadow-[0_0_80px_rgba(139,92,246,0.35)]" />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

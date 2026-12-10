import { motion, useReducedMotion } from 'motion/react';
import { PROCESS_STEPS } from '../data/agencyData';

export function WhyUsAndProcessSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="border-b border-[#E2E8F0] dark:border-white/[0.06] py-20 sm:py-28 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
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

        <div className="relative mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Connected horizontal timeline bar on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-9 left-8 right-8 hidden h-px bg-gradient-to-r from-[#7C3AED]/30 via-[#2563EB]/30 to-[#7C3AED]/30 dark:from-[#8B5CF6]/40 dark:via-[#3B82F6]/40 dark:to-[#8B5CF6]/40 lg:block"
          />

          {PROCESS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[var(--nv-shadow-card)] dark:border-white/[0.08] dark:bg-[#11111C] dark:shadow-none transition-colors duration-200"
            >
              <div>
                <div className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#7C3AED]/40 bg-[#F8FAFC] font-mono text-xs font-medium tabular-nums text-[#111827] dark:border-[#8B5CF6]/40 dark:bg-[#080810] dark:text-white">
                  {item.step}
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-[#111827] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>

              <p className="mt-6 border-t border-[#E2E8F0] dark:border-white/[0.07] pt-4 text-xs text-[#64748B] dark:text-[#A1A1AA]">
                {item.outcome}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

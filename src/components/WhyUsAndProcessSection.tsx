import { motion, useReducedMotion } from 'motion/react';
import {
  Gauge,
  MessageSquare,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
} from 'lucide-react';
import { ADVANTAGES, PROCESS_STEPS, type AdvantageItem } from '../data/agencyData';

function renderAdvantageIcon(iconName: AdvantageItem['iconName']) {
  const cls = 'h-5 w-5 text-[#3B82F6]';
  switch (iconName) {
    case 'Sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'Smartphone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'Gauge':
      return <Gauge className={cls} aria-hidden="true" />;
    case 'Users':
      return <Users className={cls} aria-hidden="true" />;
    case 'MessageSquare':
      return <MessageSquare className={cls} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={cls} aria-hidden="true" />;
  }
}

export function WhyUsAndProcessSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-white/[0.06] bg-[#11111C]/40 py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#60A5FA]">
              Why NAVAYORA
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Why Brands Choose NAVAYORA
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADVANTAGES.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: prefersReducedMotion ? 0 : idx * 0.04,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl border border-white/[0.08] bg-[#11111C] p-6 sm:p-7"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#080810]">
                  {renderAdvantageIcon(item.iconName)}
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section id="process" className="border-b border-white/[0.06] py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#A78BFA]">
                Our Process
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                From Idea to Launch
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              A transparent four-stage workflow designed to keep strategy, design, and engineering aligned.
            </p>
          </div>

          <div className="relative mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Connected horizontal timeline bar on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-9 left-8 right-8 hidden h-px bg-gradient-to-r from-[#8B5CF6]/40 via-[#3B82F6]/40 to-[#8B5CF6]/40 lg:block"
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
                className="relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#11111C] p-6"
              >
                <div>
                  <div className="relative z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#8B5CF6]/40 bg-[#080810] font-mono text-xs font-medium tabular-nums text-white">
                    {item.step}
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {item.description}
                  </p>
                </div>

                <p className="mt-6 border-t border-white/[0.07] pt-4 text-xs text-[#A1A1AA]">
                  {item.outcome}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

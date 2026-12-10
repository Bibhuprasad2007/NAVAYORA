import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PRICING_TIERS, type PricingTier } from '../data/agencyData';
import { PricingCard } from './PricingCard';

interface PricingSectionProps {
  onSelectPackage: (tier: PricingTier) => void;
  onRequestConsultation: () => void;
}

export function PricingSection({
  onSelectPackage,
  onRequestConsultation,
}: PricingSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-b border-[#E2E8F0] bg-[#F1F5F9]/75 dark:border-white/[0.06] dark:bg-[#11111C]/40 py-20 sm:py-28 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#2563EB] dark:text-[#60A5FA]">
              Pricing &amp; Packages
            </p>
            <h2
              id="pricing-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-white"
            >
              Tailored Packages Built Around Your Goals
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
            Every project is scoped around your objectives, page architecture, and custom technical requirements.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, index) => (
            <PricingCard
              key={tier.id}
              tier={tier}
              index={index}
              onSelect={onSelectPackage}
            />
          ))}
        </div>

        {/* Consultation Guidance Callout */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-10 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-[var(--nv-shadow-card)] dark:border-white/[0.08] dark:bg-[#11111C] dark:shadow-none transition-colors duration-200"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#7C3AED]/45 to-transparent dark:via-[#8B5CF6]/45"
          />

          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#111827] dark:text-white">
                Not sure which package is right for you?
              </h3>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
                Tell us about your project, and we&apos;ll help you find the right solution for your business.
              </p>
            </div>

            <button
              type="button"
              onClick={onRequestConsultation}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#7C3AED] to-[#2563EB] dark:from-[#8B5CF6] dark:to-[#3B82F6] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.98] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6]"
            >
              <span>Get a Free Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

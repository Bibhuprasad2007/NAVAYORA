import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import type { PricingTier } from '../data/agencyData';

interface PricingCardProps {
  tier: PricingTier;
  index: number;
  onSelect: (tier: PricingTier) => void;
}

export function PricingCard({ tier, index, onSelect }: PricingCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const isFeatured = Boolean(tier.featured);

  return (
    <motion.article
      data-testid={`pricing-card-${tier.id}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{
        duration: 0.45,
        delay: prefersReducedMotion ? 0 : index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border px-7 pt-9 pb-7 sm:px-8 sm:pt-10 sm:pb-8 transition-all duration-200 ${
        isFeatured
          ? 'border-[#7C3AED]/65 bg-gradient-to-b from-[#F5F3FF] via-white to-white shadow-[var(--nv-shadow-featured)] hover:-translate-y-1.5 hover:border-[#7C3AED] dark:border-[#8B5CF6]/65 dark:from-[#17162B] dark:via-[#11111C] dark:to-[#11111C] dark:shadow-[0_22px_54px_-20px_rgba(139,92,246,0.5)] dark:hover:border-[#8B5CF6]'
          : 'border-[#E2E8F0] bg-white shadow-[var(--nv-shadow-card)] hover:-translate-y-1 hover:border-[#7C3AED]/50 hover:shadow-[0_18px_40px_-18px_rgba(124,58,237,0.20)] dark:border-white/[0.08] dark:bg-[#11111C] dark:shadow-none dark:hover:border-[#8B5CF6]/50 dark:hover:shadow-[0_18px_45px_-22px_rgba(139,92,246,0.40)]'
      }`}
    >
      {/* Subtle top purple-to-electric-blue gradient accent on recommended package */}
      {isFeatured && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#2563EB] dark:from-[#8B5CF6] dark:via-[#6366F1] dark:to-[#3B82F6]"
        />
      )}

      {tier.badge && (
        <span className="absolute right-7 top-3.5 sm:right-8 bg-gradient-to-r from-[#7C3AED] to-[#2563EB] dark:from-[#A78BFA] dark:to-[#60A5FA] bg-clip-text text-xs font-semibold tracking-wide text-transparent whitespace-nowrap">
          {tier.badge}
        </span>
      )}

      <div>
        <h3 className="font-display text-2xl font-bold tracking-tight text-[#111827] dark:text-white">
          {tier.name}
        </h3>

        <p className="mt-2 min-h-[2.75rem] text-sm leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
          {tier.audience}
        </p>

        {/* Custom quote / budget pricing indicator */}
        <div className="mt-6 border-y border-[#E2E8F0] dark:border-white/[0.08] py-5">
          <p
            className={`font-display text-xl sm:text-[1.35rem] font-bold tracking-tight ${
              isFeatured
                ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] dark:from-[#C4B5FD] dark:to-[#60A5FA] bg-clip-text text-transparent'
                : 'text-[#111827] dark:text-white'
            }`}
          >
            {tier.priceDisplay}
          </p>
          <p className="mt-1 text-xs text-[#64748B] dark:text-[#A1A1AA]">
            {tier.priceSubtext}
          </p>
        </div>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#475569] dark:text-white/75">
            Included Features
          </p>
          <ul className="mt-4 space-y-3">
            {tier.includes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm leading-snug text-[#475569] dark:text-[#A1A1AA]"
              >
                <Check
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    isFeatured
                      ? 'text-[#7C3AED] dark:text-[#A78BFA]'
                      : 'text-[#2563EB] dark:text-[#3B82F6]'
                  }`}
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 pt-4">
        <button
          type="button"
          onClick={() => onSelect(tier)}
          className={`flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] dark:focus-visible:ring-[#8B5CF6] ${
            isFeatured
              ? 'bg-gradient-to-r from-[#7C3AED] to-[#2563EB] dark:from-[#8B5CF6] dark:to-[#3B82F6] text-white shadow-sm hover:brightness-110 active:scale-[0.99]'
              : 'border border-[#CBD5E1] bg-[#F8FAFC] text-[#111827] hover:border-[#7C3AED]/60 hover:bg-[#EEF2FF] dark:border-white/15 dark:bg-[#080810] dark:text-white dark:hover:border-[#8B5CF6]/60 dark:hover:bg-[#161625]'
          }`}
        >
          <span>{tier.ctaLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  );
}

import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Quote } from 'lucide-react';
import { PRICING_TIERS, TESTIMONIAL_SLOTS, type PricingTier } from '../data/agencyData';

interface PricingAndTestimonialsSectionProps {
  onSelectPackage: (tier: PricingTier) => void;
}

export function PricingAndTestimonialsSection({
  onSelectPackage,
}: PricingAndTestimonialsSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Pricing */}
      <section id="pricing" className="border-b border-white/[0.06] bg-[#11111C]/40 py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#60A5FA]">
              Engagement Packages
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Flexible Solutions for Every Business
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
              Every project is tailored to your scope. Final pricing depends on project requirements, page architecture, and custom functionality.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier, idx) => (
              <motion.div
                key={tier.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex flex-col justify-between rounded-2xl border p-7 sm:p-8 ${
                  tier.featured
                    ? 'border-[#8B5CF6]/60 bg-gradient-to-b from-[#161627] to-[#11111C] shadow-[0_20px_50px_-24px_rgba(139,92,246,0.45)]'
                    : 'border-white/[0.08] bg-[#11111C]'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold text-white">
                      {tier.name}
                    </h3>
                    {tier.featured && (
                      <span className="text-xs font-medium text-[#A78BFA]">
                        Most Requested Scope
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#A78BFA]">
                    {tier.audience}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">
                    {tier.description}
                  </p>

                  <div className="mt-6 border-t border-white/[0.08] pt-5">
                    <p className="text-xs font-medium tracking-wide text-white/80">
                      Scope Highlights
                    </p>
                    <ul className="mt-4 space-y-3">
                      {tier.includes.map((line) => (
                        <li key={line} className="flex items-start gap-2.5 text-sm text-[#A1A1AA]">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-4">
                  <p className="mb-3 text-xs text-[#A1A1AA]">
                    Custom estimate based on project requirements
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectPackage(tier)}
                    className={`flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                      tier.featured
                        ? 'bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] text-white hover:brightness-110'
                        : 'border border-white/15 bg-[#080810] text-white hover:border-[#8B5CF6]/60 hover:bg-[#161625]'
                    }`}
                  >
                    <span>Get a Quote</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials (Honest Placeholder Layout) */}
      <section id="testimonials" className="border-b border-white/[0.06] py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#A78BFA]">
                Client Perspectives
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                What Clients Say
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#A1A1AA]">
              Reserved space for genuine, verified client testimonials. Placeholder slots below are ready to be replaced with published client reviews.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIAL_SLOTS.map((slot) => (
              <article
                key={slot.id}
                className="flex flex-col justify-between rounded-2xl border border-dashed border-white/[0.14] bg-[#11111C]/70 p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Quote className="h-5 w-5 text-[#8B5CF6]/70" aria-hidden="true" />
                    <span className="text-xs text-[#A1A1AA]">{slot.label}</span>
                  </div>
                  <p className="mt-5 text-sm sm:text-[15px] italic leading-relaxed text-[#A1A1AA]">
                    &ldquo;{slot.quotePlaceholder}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-white/[0.07] pt-4">
                  <p className="font-display text-sm font-semibold text-white/85">
                    {slot.authorPlaceholder}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A1A1AA]">
                    {slot.roleCompanyPlaceholder}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

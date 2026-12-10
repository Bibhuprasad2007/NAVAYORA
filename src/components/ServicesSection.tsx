import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Code2,
  Layers,
  Palette,
  RefreshCw,
  Rocket,
  ShoppingBag,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/agencyData';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

function renderServiceIcon(iconName: ServiceItem['iconName']) {
  const iconClass = 'h-5 w-5 text-[#A78BFA] transition-colors duration-200 group-hover:text-white';
  switch (iconName) {
    case 'Palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'Code2':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'ShoppingBag':
      return <ShoppingBag className={iconClass} aria-hidden="true" />;
    case 'Rocket':
      return <Rocket className={iconClass} aria-hidden="true" />;
    case 'Layers':
      return <Layers className={iconClass} aria-hidden="true" />;
    case 'RefreshCw':
      return <RefreshCw className={iconClass} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="services" className="border-b border-white/[0.06] bg-[#11111C]/40 py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#60A5FA]">
              Services
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              What We Do
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
            End-to-end web design and frontend engineering tailored for startups, growing brands, and digital-first enterprises.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#11111C] p-7 transition-all duration-200 hover:-translate-y-1 hover:border-[#8B5CF6]/50 hover:shadow-[0_18px_45px_-22px_rgba(139,92,246,0.45)]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-[#8B5CF6]/15 to-[#3B82F6]/15 transition-colors duration-200 group-hover:from-[#8B5CF6]/30 group-hover:to-[#3B82F6]/30">
                    {renderServiceIcon(service.iconName)}
                  </div>
                  <span className="font-mono text-xs tabular-nums text-[#A1A1AA]">
                    {service.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#A1A1AA]">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <p className="text-xs leading-relaxed text-[#A1A1AA]">
                  {service.deliverables.join(' · ')}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors duration-150 hover:text-[#A78BFA] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded"
                >
                  <span>Inquire about {service.title}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

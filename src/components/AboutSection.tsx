import { motion, useReducedMotion } from 'motion/react';
import { AboutGlassBlocks3D } from './AboutGlassBlocks3D';

const DEFINING_PILLARS = [
  {
    number: '01.',
    title: 'Design With Purpose',
    detail:
      'Every design decision is made to create intuitive experiences, communicate your brand identity, and connect with your audience.',
  },
  {
    number: '02.',
    title: 'Technology That Performs',
    detail:
      'We focus on clean development, responsive layouts, and modern technologies to build fast, scalable, and reliable websites.',
  },
  {
    number: '03.',
    title: 'A Global Perspective',
    detail:
      'We work with a global mindset, serving businesses and ambitious ideas across India, the USA, and beyond.',
  },
];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-b border-[#E2E8F0] dark:border-white/[0.06] py-20 sm:py-28 transition-colors duration-200"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <AboutGlassBlocks3D />
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-[#7C3AED] dark:text-[#A78BFA]">
              About NAVAYORA
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111827] dark:text-white">
              We Build Digital Experiences That Create Impact.
            </h2>

            <div className="mt-5 space-y-3 text-base leading-relaxed text-[#475569] dark:text-[#A1A1AA]">
              <p>
                NAVAYORA is a web design and development agency focused on transforming ideas into meaningful digital experiences.
              </p>
              <p>
                We combine creative design, modern technology, and strategic thinking to build websites that are visually engaging, user-friendly, and built for performance.
              </p>
              <p>
                From startups to growing businesses, we help brands establish a strong digital presence through thoughtful design and reliable development.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#2563EB] dark:text-[#60A5FA]">
                What Defines Us
              </h3>
              <div className="mt-3 divide-y divide-[#E2E8F0] border-t border-[#E2E8F0] dark:divide-white/[0.08] dark:border-white/[0.08]">
                {DEFINING_PILLARS.map((pillar) => (
                  <div key={pillar.title} className="py-4 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-4">
                    <h4 className="font-display text-base font-semibold text-[#111827] dark:text-white sm:col-span-5">
                      <span className="mr-2 font-mono text-sm text-[#7C3AED] dark:text-[#A78BFA]">{pillar.number}</span>
                      {pillar.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#64748B] dark:text-[#A1A1AA] sm:col-span-7 sm:mt-0">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-1 gap-6 border-t border-[#E2E8F0] dark:border-white/[0.08] pt-10 md:grid-cols-2 lg:gap-8"
        >
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-[var(--nv-shadow-card)] dark:border-white/[0.08] dark:bg-[#11111C]/75 dark:shadow-none transition-colors duration-200">
            <div className="mb-4 h-0.5 w-10 rounded-full bg-[#7C3AED] dark:bg-[#8B5CF6]" />
            <h3 className="font-display text-xl font-semibold text-[#111827] dark:text-white">Our Mission</h3>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
              To empower businesses with impactful digital experiences that turn ideas into opportunities and help brands grow online.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-[var(--nv-shadow-card)] dark:border-white/[0.08] dark:bg-[#11111C]/75 dark:shadow-none transition-colors duration-200">
            <div className="mb-4 h-0.5 w-10 rounded-full bg-[#2563EB] dark:bg-[#3B82F6]" />
            <h3 className="font-display text-xl font-semibold text-[#111827] dark:text-white">Our Approach</h3>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#64748B] dark:text-[#A1A1AA]">
              We believe great websites are more than just beautiful designs. They should communicate clearly, deliver value, and create meaningful experiences for every visitor.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

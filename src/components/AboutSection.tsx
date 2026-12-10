import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Compass } from 'lucide-react';

const PILLARS = [
  {
    title: 'Strategy-First Digital Architecture',
    detail: 'Every layout, hierarchy decision, and user journey is mapped to clear business objectives.',
  },
  {
    title: 'Performance-Engineered Craft',
    detail: 'Built with clean semantics, lightweight assets, and responsive precision across every screen.',
  },
  {
    title: 'India & USA Cross-Border Delivery',
    detail: 'Structured communication and reliable execution for ambitious teams across regions.',
  },
];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="about" className="border-b border-white/[0.06] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11111C]">
              {!imgFailed ? (
                <img
                  src="/src/assets/images/about_abstract_studio_1796885845331.jpg"
                  alt="Abstract dark glass architectural planes illuminated with subtle purple and electric blue rim light"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[300px] w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_top_right,rgba(139,92,246,0.2),rgba(17,17,28,1)_70%)] p-8 text-center">
                  <Compass className="h-10 w-10 text-[#8B5CF6]" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">NAVAYORA Studio</p>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#A78BFA]">
              About NAVAYORA
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              We Turn Ideas Into Digital Experiences.
            </h2>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#A1A1AA]">
              NAVAYORA is a creative web design and development agency focused on building modern, user-friendly, and performance-driven digital experiences. We combine creativity, technology, and strategy to help businesses establish a powerful online presence.
            </p>

            <div className="mt-8 divide-y divide-white/[0.08] border-t border-white/[0.08]">
              {PILLARS.map((pillar) => (
                <div key={pillar.title} className="py-4 sm:grid sm:grid-cols-12 sm:items-baseline sm:gap-4">
                  <h3 className="font-display text-base font-semibold text-white sm:col-span-5">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#A1A1AA] sm:col-span-7 sm:mt-0">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

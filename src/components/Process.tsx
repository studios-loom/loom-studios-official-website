import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/studio';

export function Process() {
  return (
    <section
      id="process"
      className="w-full scroll-mt-20 border-b border-stone bg-cream"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 py-14 sm:py-16 lg:py-20">
        {/* Eyebrow */}
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-olive mb-2">
          HOW WE WORK // 01&ndash;04
        </p>

        {/* Heading & baseline-aligned meta on desktop */}
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 sm:gap-6 mb-8 lg:mb-10">
          <h2
            id="process-heading"
            className="font-display text-[2.15rem] sm:text-[2.65rem] leading-[1.04] text-ink"
          >
            Four straightforward steps
          </h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-olive shrink-0">
            DIRECT WITH LOOM STUDIOS &middot; WEEKLY DEMOS
          </p>
        </div>

        {/* 4-column hairline grid on desktop, single column with horizontal hairlines on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-stone bg-paper">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.07,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={[
                'group relative flex flex-col justify-between p-6 lg:p-7 overflow-hidden transition-colors duration-200 hover:bg-cream/65',
                idx < PROCESS_STEPS.length - 1 ? 'border-b md:border-b-0 border-stone' : '',
                idx === 0 || idx === 1 ? 'md:border-b lg:border-b-0 md:border-stone' : '',
                idx % 2 === 0 ? 'md:border-r md:border-stone' : '',
                idx < 3 ? 'lg:border-r lg:border-stone' : 'lg:border-r-0',
              ].join(' ')}
            >
              {/* Subtle top progress bar revealed on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-accent origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
              />

              <div>
                <div className="flex items-center justify-between border-b border-stone pb-3 mb-4 transition-colors duration-200 group-hover:border-accent">
                  <span className="inline-block font-mono text-[12px] font-semibold tracking-[0.08em] text-ink transition-transform duration-200 group-hover:-translate-y-[2px]">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-sans text-[1.125rem] font-bold text-ink leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[0.9375rem] leading-[1.55] text-ink">
                  {step.description}
                </p>
              </div>

              {/* Bottom monospace artifact output footer */}
              <div className="mt-6 border-t border-stone pt-3 transition-colors duration-200 group-hover:border-accent">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-olive transition-colors duration-200 group-hover:text-ink">
                  {step.output}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

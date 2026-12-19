import { motion } from 'motion/react';
import { FounderDoodle } from './FounderDoodle';

export function Hero() {
  return (
    <section
      id="top"
      className="w-full scroll-mt-20 border-b border-stone bg-cream"
      aria-label="Introduction"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Desktop 2-column asymmetric spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column (Desktop) / Top (Mobile): Loom Studios Pitch */}
          <div className="lg:col-span-7 flex flex-col justify-center lg:border-r lg:border-stone px-5 py-10 sm:px-8 sm:py-14 lg:px-14 lg:py-16">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-olive"
            >
              <span>Independent Design &amp; Engineering</span>
              <span className="text-stone" aria-hidden="true">
                /
              </span>
              <span>Est. Lucknow, IN</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[3.1rem] sm:text-[4.5rem] lg:text-[5.25rem] xl:text-[6.25rem] leading-[0.94] tracking-[-0.02em] text-ink"
            >
              LOOM
              <br />
              STUDIOS
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-[520px] text-[1.0625rem] sm:text-[1.1875rem] leading-[1.55] text-ink"
            >
              We turn rough ideas into fast, custom websites, Android apps, and
              SaaS MVPs. No templates, no agency bloat.
            </motion.p>

            {/* Action row */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
            >
              <a
                href="#inquire"
                className="studio-btn-primary inline-flex h-12 items-center justify-center px-7 text-[0.9375rem] font-semibold tracking-[0.01em]"
              >
                Start a Project
              </a>
              <a
                href="#work"
                className="inline-flex w-fit self-center sm:self-auto items-center border-b border-ink pb-0.5 py-1 text-[0.9375rem] font-medium text-ink transition-colors hover:border-accent hover:text-olive"
              >
                Flip through our work &darr;
              </a>
            </motion.div>

            {/* Subtle editorial ledger strip at bottom of pitch column */}
            <div className="mt-10 lg:mt-14 grid grid-cols-3 border-t border-stone pt-4 gap-4 max-w-[520px]">
              <div>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-olive">
                  Focus
                </p>
                <p className="mt-1 text-[0.875rem] font-medium text-ink">
                  MVPs &amp; Web
                </p>
              </div>
              <div className="border-l border-stone pl-4">
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-olive">
                  Sprint Avg
                </p>
                <p className="mt-1 text-[0.875rem] font-medium text-ink">
                  2&ndash;6 Weeks
                </p>
              </div>
              <div className="border-l border-stone pl-4">
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-olive">
                  Booking
                </p>
                <p className="mt-1 font-mono text-[0.8125rem] font-medium text-ink">
                  Q1 2027
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (Desktop) / Bottom (Mobile): Doodle Founder & Speech Bubbles */}
          <div className="lg:col-span-5 flex flex-col justify-end border-t border-stone lg:border-t-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-14">
            <FounderDoodle />
          </div>
        </div>
      </div>
    </section>
  );
}

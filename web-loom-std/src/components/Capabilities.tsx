import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CAPABILITIES, type TimelineSegment } from '../data/studio';

interface CapabilitiesProps {
  onSelectScope: (scopeOption: string) => void;
}

const WORKING_TERMS = [
  { label: 'COMMUNICATION', value: 'Direct Slack / WhatsApp' },
  { label: 'UPDATES', value: 'Weekly live staging link' },
  { label: 'OWNERSHIP', value: 'Full Git repo & cloud accounts' },
];

const SEGMENT_TONE_CLASS: Record<TimelineSegment['tone'], string> = {
  ink: 'bg-ink text-cream',
  accent: 'bg-accent text-ink',
  stone: 'bg-stone text-ink',
};

export function Capabilities({ onSelectScope }: CapabilitiesProps) {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const current =
    CAPABILITIES.find((item) => item.id === activeId) ?? CAPABILITIES[0];

  const handleBookScope = () => {
    onSelectScope(current.scopeOption);
    const target = document.getElementById('inquire');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="capabilities"
      className="w-full scroll-mt-20 border-b border-stone bg-cream"
      aria-labelledby="capabilities-heading"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Column (Sticky on desktop, header + terms + dynamic timeline bar) */}
          <div className="lg:col-span-5 lg:border-r border-stone bg-cream">
            <div className="lg:sticky lg:top-16 px-4 pt-8 pb-6 sm:px-6 lg:px-10 lg:py-16 border-b border-stone lg:border-b-0">
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-olive mb-2">
                CAPABILITIES // SPRINT SCOPE
              </p>
              <h2
                id="capabilities-heading"
                className="font-display text-[2rem] sm:text-[2.65rem] lg:text-[3.15rem] leading-[1.02] text-ink"
              >
                How we can help
              </h2>
              <p className="mt-4 max-w-[390px] text-[0.975rem] lg:text-[1rem] leading-[1.55] text-ink">
                Pick the engagement shape that fits where your product is today.
                Fixed scope, direct communication, zero account managers.
              </p>

              {/* Studio Working Terms Block */}
              <div className="mt-7 border border-stone bg-paper divide-y divide-stone">
                {WORKING_TERMS.map((term) => (
                  <div
                    key={term.label}
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 px-3.5 py-2.5 font-mono text-[11px]"
                  >
                    <span className="uppercase tracking-[0.06em] text-olive shrink-0">
                      {term.label}
                    </span>
                    <span className="text-ink font-medium sm:text-right">
                      {term.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Dynamic Mini Sprint Timeline Bar */}
              <div className="mt-7 border border-stone bg-paper p-4">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 mb-3">
                  <motion.span
                    key={`cadence-title-${current.id}`}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-olive"
                  >
                    SPRINT CADENCE // {current.label.toUpperCase()}
                  </motion.span>
                  <motion.span
                    key={`cadence-dur-${current.id}`}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="font-mono text-[10.5px] font-semibold text-ink shrink-0"
                  >
                    {current.timeline}
                  </motion.span>
                </div>

                {/* Keyed bar + legend so every tab switch triggers a fresh staggered fill-in */}
                <div key={`cadence-body-${current.id}`}>
                  {/* Segmented flat bar */}
                  <div
                    className="flex w-full h-3.5 border border-ink bg-cream overflow-hidden"
                    aria-hidden="true"
                  >
                    {current.sprintPhases.map((seg, idx) => (
                      <motion.div
                        key={`${current.id}-${seg.week}-${idx}`}
                        style={{
                          width: `${seg.widthPercent}%`,
                          transformOrigin: 'left center',
                        }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: 0.9,
                          delay: idx * 0.24,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={[
                          'h-full',
                          SEGMENT_TONE_CLASS[seg.tone],
                          idx < current.sprintPhases.length - 1
                            ? 'border-r border-cream'
                            : '',
                        ].join(' ')}
                      />
                    ))}
                  </div>

                  {/* Phase legend aligned under bar (2×2 on <640px, 4 cols on sm+) */}
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-2">
                    {current.sprintPhases.map((seg, idx) => (
                      <motion.div
                        key={`${current.id}-legend-${seg.week}-${idx}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.55,
                          delay: idx * 0.24,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="min-w-0"
                      >
                        <div className="flex items-center gap-1.5">
                          <span
                            className={[
                              'inline-block h-2 w-2 shrink-0 border border-ink/40',
                              seg.tone === 'ink'
                                ? 'bg-ink'
                                : seg.tone === 'accent'
                                  ? 'bg-accent'
                                  : 'bg-stone',
                            ].join(' ')}
                            aria-hidden="true"
                          />
                          <span className="font-mono text-[10px] font-semibold text-ink truncate">
                            {seg.week}
                          </span>
                        </div>
                        <p className="mt-0.5 font-sans text-[11.5px] leading-snug text-olive truncate">
                          {seg.label}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Tabbed Ledger */}
          <div className="lg:col-span-7 px-4 py-8 sm:px-6 sm:py-12 lg:px-12 lg:py-16">
            {/* Flat Border-Tab Buttons (crisp 2×2 on mobile/tablet, 4×1 on wide desktop) */}
            <div
              role="tablist"
              aria-label="Engagement options"
              className="grid grid-cols-2 xl:grid-cols-4 border border-ink bg-paper"
            >
              {CAPABILITIES.map((cap, idx) => {
                const isSelected = cap.id === activeId;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    id={`tab-${cap.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${cap.id}`}
                    onClick={() => setActiveId(cap.id)}
                    className={[
                      'relative flex items-center justify-center px-3 py-3.5 text-center font-mono text-[11px] sm:text-[11.5px] uppercase tracking-[0.03em] leading-snug transition-colors cursor-pointer',
                      idx < 2 ? 'border-b xl:border-b-0 border-ink' : 'border-b-0',
                      idx % 2 === 0 ? 'border-r border-ink' : '',
                      idx < CAPABILITIES.length - 1
                        ? 'xl:border-r xl:border-ink'
                        : 'xl:border-r-0',
                      isSelected
                        ? 'text-cream font-semibold'
                        : 'text-ink hover:bg-cream',
                    ].join(' ')}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="activeScopeTab"
                        className="absolute inset-0 z-0 bg-ink"
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    {isSelected && (
                      <motion.span
                        layoutId="capability-active-bar"
                        className="absolute left-0 right-0 bottom-0 z-10 h-[3px] bg-accent"
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    <span className="relative z-10">{cap.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Ledger Panel */}
            <div className="border border-t-0 border-ink bg-paper p-5 sm:p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  id={`panel-${current.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${current.id}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone pb-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-olive">
                      {current.eyebrow}
                    </span>
                    <span className="inline-flex items-center border border-ink bg-accent px-2.5 py-1 font-mono text-[11px] font-semibold text-ink">
                      {current.timeline}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-[1.65rem] sm:text-[2rem] leading-[1.12] text-ink">
                    {current.headline}
                  </h3>
                  <p className="mt-3 text-[1rem] leading-[1.6] text-ink">
                    {current.description}
                  </p>

                  {/* Deliverables ledger */}
                  <div className="mt-7 border-t border-stone pt-5">
                    <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-olive mb-3">
                      WHAT YOU GET
                    </p>
                    <ul className="divide-y divide-stone border border-stone bg-cream">
                      {current.deliverables.map((item, i) => (
                        <li
                          key={item.text}
                          className="group flex items-start sm:items-center justify-between gap-3 px-4 py-3 text-[0.9375rem] leading-[1.5] text-ink transition-colors hover:bg-paper"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span className="font-mono text-[11px] text-olive pt-0.5 shrink-0">
                              0{i + 1}
                            </span>
                            <span>{item.text}</span>
                          </div>
                          <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-olive border border-stone/70 bg-paper px-1.5 py-0.5 shrink-0 transition-colors group-hover:text-ink group-hover:border-ink/60">
                            {item.tag}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Best for strip */}
                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-stone pt-5">
                    <p className="text-[0.875rem] text-olive">
                      <span className="font-mono uppercase tracking-[0.06em] text-ink font-semibold mr-2">
                        Best for:
                      </span>
                      {current.bestFor}
                    </p>
                    <button
                      type="button"
                      onClick={handleBookScope}
                      className="inline-flex w-fit items-center shrink-0 border-b border-ink pb-0.5 font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-ink transition-colors hover:border-accent hover:text-olive cursor-pointer"
                    >
                      Book this scope &rarr;
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

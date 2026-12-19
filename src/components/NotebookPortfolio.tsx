import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PROJECTS, type ProjectItem } from '../data/studio';
import { ProjectThumbnail } from './ProjectVisuals';

interface FlipState {
  direction: 'next' | 'prev';
  fromIndex: number;
  toIndex: number;
}

const FLIP_DURATION_MS = 620;

function LeftPageClippings({ project }: { project: ProjectItem }) {
  return (
    <div className="relative flex h-full flex-col justify-between p-6 xl:p-8 book-paper-grain">
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 book-spine-crease-left" />

      {/* Top margin header */}
      <div className="flex items-center justify-between border-b border-stone pb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-olive">
          NOTE // {project.index}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink border border-stone bg-cream px-2 py-0.5">
          {project.typeLabel}
        </span>
      </div>

      {/* Studio sketchbook margin with flat paper-clipped/taped side notes */}
      <div className="relative my-auto flex flex-col gap-5 py-6">
        {/* Primary taped clipping card */}
        <div
          className="relative border border-stone bg-cream p-5"
          style={{ transform: 'rotate(-1.2deg)' }}
        >
          {/* Flat masking tape strip on top edge */}
          <span
            aria-hidden="true"
            className="absolute -top-2.5 left-1/2 -translate-x-1/2 h-4 w-16 border border-stone bg-paper/90"
            style={{ transform: 'rotate(2deg)' }}
          />
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-olive mb-3">
            FIELD CLIPPINGS
          </p>
          <ul className="space-y-2.5">
            {project.clippings.map((clip, idx) => (
              <li
                key={clip}
                className="flex items-center justify-between border-b border-stone/70 pb-2 last:border-b-0 last:pb-0"
              >
                <span className="font-sans text-[0.95rem] font-medium text-ink">
                  {clip}
                </span>
                <span className="font-mono text-[10px] text-olive shrink-0 ml-3">
                  0{idx + 1}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Secondary small pinned margin note */}
        <div
          className="relative self-end max-w-[260px] border border-stone bg-cream px-4 py-3"
          style={{ transform: 'rotate(1.4deg)' }}
        >
          {/* Tiny flat paper-clip bar */}
          <span
            aria-hidden="true"
            className="absolute -top-2 right-5 h-3.5 w-2.5 border border-ink bg-accent"
          />
          <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-olive">
            ENTRY // {project.index} OF 0{PROJECTS.length}
          </p>
          <p className="mt-1 font-sans text-[0.875rem] leading-[1.45] text-ink">
            Live build hosted on Cloudflare. Click &ldquo;Visit Live Site&rdquo; on the
            right page to explore it.
          </p>
        </div>
      </div>

      {/* Bottom page number (cleared from dog-ear corner) */}
      <div className="mt-4 flex items-center justify-between border-t border-stone pt-3 pl-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-olive">
          PAGE {project.index} / 0{PROJECTS.length}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-stone">
          LOOM NOTEBOOK
        </span>
      </div>
    </div>
  );
}

function RightPageShowcase({ project }: { project: ProjectItem }) {
  return (
    <div className="relative flex h-full flex-col justify-between p-6 xl:p-8 book-paper-grain">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 book-spine-crease-right" />

      <div>
        <div className="flex items-center justify-between border-b border-stone pb-3 mb-5">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-olive">
            LIVE DEMO // {project.index}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-olive">
            ONLINE
          </span>
        </div>

        {/* 16:10 Flat-framed website thumbnail preview */}
        <ProjectThumbnail project={project} />

        {/* Title + concise one-liner */}
        <h3 className="mt-5 font-display text-[1.9rem] xl:text-[2.2rem] leading-[1.06] text-ink">
          {project.title}
        </h3>
        <p className="mt-2.5 text-[0.975rem] leading-[1.55] text-ink">
          {project.summary}
        </p>
      </div>

      {/* Live link button (stopPropagation so it never triggers book flip) */}
      <div className="mt-6 border-t border-stone pt-4 flex items-center justify-between gap-3 pr-10">
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="studio-btn-primary inline-flex h-11 items-center justify-center px-5 font-mono text-[12px] font-semibold tracking-[0.03em]"
        >
          Visit Live Site &#8599;
        </a>
        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-olive text-right">
          Click corner to flip
        </span>
      </div>
    </div>
  );
}

export function NotebookPortfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [flip, setFlip] = useState<FlipState | null>(null);
  const [mobileDirection, setMobileDirection] = useState<1 | -1>(1);
  const timerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const goToPage = useCallback(
    (targetIndex: number, forcedDirection?: 'next' | 'prev') => {
      if (flip !== null) return;
      const clamped = (targetIndex + PROJECTS.length) % PROJECTS.length;
      if (clamped === activeIndex) return;

      const direction: 'next' | 'prev' =
        forcedDirection ?? (clamped > activeIndex ? 'next' : 'prev');

      setMobileDirection(direction === 'next' ? 1 : -1);
      setFlip({ direction, fromIndex: activeIndex, toIndex: clamped });

      timerRef.current = window.setTimeout(() => {
        setActiveIndex(clamped);
        setFlip(null);
        timerRef.current = null;
      }, FLIP_DURATION_MS);
    },
    [activeIndex, flip]
  );

  const handlePrev = useCallback(() => {
    goToPage(activeIndex - 1, 'prev');
  }, [activeIndex, goToPage]);

  const handleNext = useCallback(() => {
    goToPage(activeIndex + 1, 'next');
  }, [activeIndex, goToPage]);

  const handleMobileTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleMobileTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    const dy = e.changedTouches[0].clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) {
        const nextIdx = (activeIndex + 1) % PROJECTS.length;
        setMobileDirection(1);
        setActiveIndex(nextIdx);
      } else {
        const prevIdx = (activeIndex - 1 + PROJECTS.length) % PROJECTS.length;
        setMobileDirection(-1);
        setActiveIndex(prevIdx);
      }
    }
  };

  const activeProject = PROJECTS[activeIndex];

  const baseLeftIndex =
    flip === null
      ? activeIndex
      : flip.direction === 'next'
        ? flip.fromIndex
        : flip.toIndex;

  const baseRightIndex =
    flip === null
      ? activeIndex
      : flip.direction === 'next'
        ? flip.toIndex
        : flip.fromIndex;

  return (
    <section
      id="work"
      className="w-full scroll-mt-20 border-b border-stone bg-cream py-14 sm:py-20 lg:py-24"
      aria-labelledby="notebook-heading"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-stone pb-6 mb-10 lg:mb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-olive mb-2">
              SELECTED WORK // 01&ndash;0{PROJECTS.length}
            </p>
            <h2
              id="notebook-heading"
              className="font-display text-[2.35rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.0] text-ink"
            >
              Our Notebook
            </h2>
          </div>

          {/* Desktop Prev/Next controls */}
          <div className="hidden lg:flex items-center gap-3">
            <span className="font-mono text-[12px] tracking-[0.08em] text-olive mr-2">
              PAGE {activeProject.index} / 0{PROJECTS.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              disabled={flip !== null}
              className="inline-flex h-10 items-center justify-center border border-ink bg-paper px-4 font-mono text-[12px] font-medium text-ink rounded-[1px] transition-colors hover:bg-accent disabled:opacity-50 cursor-pointer"
            >
              &larr; Prev
            </button>
            <button
              type="button"
              onClick={handleNext}
              disabled={flip !== null}
              className="inline-flex h-10 items-center justify-center border border-ink bg-ink px-4 font-mono text-[12px] font-medium text-cream rounded-[1px] transition-colors hover:bg-accent hover:text-ink disabled:opacity-50 cursor-pointer"
            >
              Next &rarr;
            </button>
          </div>
        </div>

        {/* === DESKTOP: TWO-PAGE OPEN BOOK SPREAD === */}
        <div
          className="hidden lg:flex items-stretch justify-center"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') handleNext();
            if (e.key === 'ArrowLeft') handlePrev();
          }}
          aria-label="Interactive open-book portfolio. Use left and right arrow keys or click corners and index tabs to turn pages."
        >
          {/* Book Outer Cover Binding Frame */}
          <div className="relative flex-1 max-w-[1100px] bg-ink p-3 border-2 border-olive">
            <div
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-5 bg-olive border-x border-ink"
              aria-hidden="true"
            />

            {/* Open Pages Stage */}
            <div className="book-stage relative grid grid-cols-2 min-h-[550px] border border-olive bg-paper">
              {/* Static Base Left Page */}
              <div className="relative border-r border-stone/70 bg-paper">
                <LeftPageClippings project={PROJECTS[baseLeftIndex]} />

                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={flip !== null}
                  title="Previous page"
                  aria-label="Flip to previous project"
                  className="group absolute bottom-0 left-0 z-20 p-0 border-0 bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-ink"
                >
                  <span className="block dog-ear-left" />
                  <span className="sr-only">Previous</span>
                </button>
              </div>

              {/* Static Base Right Page */}
              <div className="relative bg-paper">
                <RightPageShowcase project={PROJECTS[baseRightIndex]} />

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={flip !== null}
                  title="Next page"
                  aria-label="Flip to next project"
                  className="group absolute bottom-0 right-0 z-20 p-0 border-0 bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-ink"
                >
                  <span className="block dog-ear-right" />
                  <span className="sr-only">Next</span>
                </button>
              </div>

              {/* Center binding fold seam */}
              <div
                className="pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-olive/70 z-30"
                aria-hidden="true"
              />

              {/* Active 3D Page-Turn Leaf */}
              {flip && flip.direction === 'next' && (
                <motion.div
                  key={`next-${flip.fromIndex}-${flip.toIndex}`}
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: -180 }}
                  transition={{
                    duration: FLIP_DURATION_MS / 1000,
                    ease: [0.42, 0, 0.2, 1],
                  }}
                  style={{
                    transformOrigin: 'left center',
                    transformStyle: 'preserve-3d',
                  }}
                  className="pointer-events-none absolute top-0 bottom-0 left-1/2 right-0 z-40"
                >
                  <div className="book-leaf absolute inset-0 border-l border-stone bg-paper">
                    <RightPageShowcase project={PROJECTS[flip.fromIndex]} />
                  </div>
                  <div
                    className="book-leaf absolute inset-0 border-r border-stone bg-paper"
                    style={{ transform: 'rotateY(180deg)' }}
                  >
                    <LeftPageClippings project={PROJECTS[flip.toIndex]} />
                  </div>
                </motion.div>
              )}

              {flip && flip.direction === 'prev' && (
                <motion.div
                  key={`prev-${flip.fromIndex}-${flip.toIndex}`}
                  initial={{ rotateY: 0 }}
                  animate={{ rotateY: 180 }}
                  transition={{
                    duration: FLIP_DURATION_MS / 1000,
                    ease: [0.42, 0, 0.2, 1],
                  }}
                  style={{
                    transformOrigin: 'right center',
                    transformStyle: 'preserve-3d',
                  }}
                  className="pointer-events-none absolute top-0 bottom-0 left-0 right-1/2 z-40"
                >
                  <div className="book-leaf absolute inset-0 border-r border-stone bg-paper">
                    <LeftPageClippings project={PROJECTS[flip.fromIndex]} />
                  </div>
                  <div
                    className="book-leaf absolute inset-0 border-l border-stone bg-paper"
                    style={{ transform: 'rotateY(-180deg)' }}
                  >
                    <RightPageShowcase project={PROJECTS[flip.toIndex]} />
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Physical Index Tabs sticking out the right edge of the book */}
          <div
            className="flex flex-col justify-start gap-2 pt-8 -ml-[2px] z-10 w-[116px] shrink-0"
            role="tablist"
            aria-label="Project index tabs"
          >
            {PROJECTS.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goToPage(idx)}
                  disabled={flip !== null}
                  className={
                    isActive
                      ? 'flex items-center justify-between border border-l-0 border-ink bg-accent px-3 py-2.5 text-left font-mono text-[10.5px] font-semibold tracking-[0.06em] text-ink rounded-r-[2px] transition-all translate-x-2 cursor-pointer'
                      : 'flex items-center justify-between border border-l-0 border-stone bg-paper px-3 py-2.5 text-left font-mono text-[10.5px] font-medium tracking-[0.06em] text-olive rounded-r-[2px] transition-all hover:bg-cream hover:text-ink hover:border-ink cursor-pointer'
                  }
                >
                  <span className="truncate">{project.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* === MOBILE & TABLET: SINGLE-PAGE POCKET NOTEBOOK === */}
        <div className="lg:hidden">
          <div
            className="bg-ink p-2 sm:p-2.5 border border-olive"
            onTouchStart={handleMobileTouchStart}
            onTouchEnd={handleMobileTouchEnd}
          >
            <div className="bg-paper border border-olive overflow-hidden">
              <AnimatePresence mode="wait" custom={mobileDirection}>
                <motion.div
                  key={activeProject.id}
                  custom={mobileDirection}
                  initial={{ opacity: 0, x: mobileDirection * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: mobileDirection * -24 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="book-paper-grain p-4 sm:p-6"
                >
                  {/* Top metadata */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone pb-2.5 mb-4">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-olive">
                      NOTE // {activeProject.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-ink border border-stone bg-cream px-2 py-0.5">
                      {activeProject.typeLabel}
                    </span>
                  </div>

                  {/* Thumbnail preview on top */}
                  <ProjectThumbnail project={activeProject} />

                  {/* Title & one-liner */}
                  <h3 className="mt-4 font-display text-[1.6rem] sm:text-[1.9rem] leading-[1.08] text-ink">
                    {activeProject.title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-[1.55] text-ink">
                    {activeProject.summary}
                  </p>

                  {/* Flat taped clippings strip */}
                  <div
                    className="relative mt-5 border border-stone bg-cream p-3.5"
                    style={{ transform: 'rotate(-0.6deg)' }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -top-2 left-5 h-3 w-11 border border-stone bg-paper/90"
                    />
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-olive mb-2">
                      FIELD CLIPPINGS
                    </p>
                    <ul className="space-y-1.5">
                      {activeProject.clippings.map((clip, i) => (
                        <li
                          key={clip}
                          className="flex items-center justify-between text-[0.875rem] text-ink border-b border-stone/60 pb-1 last:border-b-0 last:pb-0"
                        >
                          <span>{clip}</span>
                          <span className="font-mono text-[10px] text-olive">
                            0{i + 1}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action footer */}
                  <div className="mt-5 pt-4 border-t border-stone flex flex-wrap items-center justify-between gap-3">
                    <a
                      href={activeProject.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="studio-btn-primary inline-flex h-11 items-center justify-center px-5 font-mono text-[11.5px] font-semibold tracking-[0.03em]"
                    >
                      Visit Live Site &#8599;
                    </a>
                    <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-olive">
                      PAGE {activeProject.index} / 0{PROJECTS.length}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Controls & Counter directly underneath */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileDirection(-1);
                setActiveIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
              }}
              aria-label="Previous project"
              className="inline-flex h-11 min-w-[68px] items-center justify-center border border-ink bg-paper px-4 font-mono text-[0.9375rem] font-medium text-ink rounded-[1px] active:bg-accent"
            >
              &larr;
            </button>

            <div className="flex flex-col items-center">
              <span className="font-mono text-[0.8125rem] font-semibold tracking-[0.08em] text-ink">
                PAGE {activeProject.index} / 0{PROJECTS.length}
              </span>
              <div className="mt-1.5 flex items-center gap-1.5">
                {PROJECTS.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    aria-label={`Jump to ${p.title}`}
                    onClick={() => {
                      setMobileDirection(idx >= activeIndex ? 1 : -1);
                      setActiveIndex(idx);
                    }}
                    className={
                      idx === activeIndex
                        ? 'h-1.5 w-5 bg-accent border border-ink'
                        : 'h-1.5 w-2.5 bg-stone/60'
                    }
                  />
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileDirection(1);
                setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
              }}
              aria-label="Next project"
              className="inline-flex h-11 min-w-[68px] items-center justify-center border border-ink bg-ink px-4 font-mono text-[0.9375rem] font-medium text-cream rounded-[1px] active:bg-accent active:text-ink"
            >
              &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

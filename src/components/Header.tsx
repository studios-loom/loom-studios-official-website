import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'process', label: 'Process', href: '#process' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const manualNavRef = useRef<{ id: string | null; until: number }>({
    id: null,
    until: 0,
  });

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  // Scroll-spy using IntersectionObserver + top/bottom boundary guards
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const visibleSet = new Set<string>();

    const syncFromScrollBounds = () => {
      if (Date.now() < manualNavRef.current.until) {
        setActiveSection(manualNavRef.current.id);
        return true;
      }
      if (window.scrollY < 160) {
        setActiveSection(null);
        return true;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveSection(null);
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target.id);
          } else {
            visibleSet.delete(entry.target.id);
          }
        }

        if (syncFromScrollBounds()) return;

        // Pick first visible section following DOM order
        const nextActive =
          NAV_ITEMS.find((item) => visibleSet.has(item.id))?.id ?? null;
        if (nextActive) {
          setActiveSection(nextActive);
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScroll = () => {
      if (syncFromScrollBounds()) return;
      if (visibleSet.size > 0) {
        const nextActive =
          NAV_ITEMS.find((item) => visibleSet.has(item.id))?.id ?? null;
        if (nextActive) {
          setActiveSection(nextActive);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (sectionId: string | null) => {
    manualNavRef.current = { id: sectionId, until: Date.now() + 700 };
    setActiveSection(sectionId);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-cream border-b border-stone">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-3 px-3.5 sm:px-6 lg:px-10">
          {/* Left: Wordmark */}
          <a
            href="#top"
            onClick={() => handleNavClick(null)}
            className="font-display text-[1.0625rem] sm:text-[1.45rem] tracking-[-0.01em] text-ink leading-none shrink-0 whitespace-nowrap"
          >
            LOOM STUDIOS
          </a>

          {/* Right: Desktop nav links + CTA with comfortable breathing room */}
          <div className="hidden md:flex items-center shrink-0">
            <nav
              aria-label="Primary navigation"
              className="flex items-center gap-7 lg:gap-8 mr-8"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={[
                      'relative inline-flex items-center pb-1 text-[0.9375rem] transition-colors',
                      isActive
                        ? 'text-ink font-semibold'
                        : 'nav-link text-olive font-medium hover:text-ink',
                    ].join(' ')}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-accent"
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            <a
              href="#inquire"
              onClick={() => handleNavClick(null)}
              className="studio-btn-primary inline-flex h-10 items-center justify-center px-5 text-[0.875rem] font-semibold tracking-[0.01em]"
            >
              Inquire
            </a>
          </div>

          {/* Right: Mobile actions */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <a
              href="#inquire"
              onClick={() => handleNavClick(null)}
              className="studio-btn-primary inline-flex h-9 items-center justify-center px-3 text-[0.8125rem] font-semibold"
            >
              Inquire
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="inline-flex h-9 items-center justify-center gap-1 border border-ink bg-cream px-2.5 text-[0.8125rem] font-medium text-ink rounded-[1px] active:bg-accent"
            >
              <Menu className="h-4 w-4" strokeWidth={1.75} />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-ink text-cream px-6 py-5 md:hidden"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between border-b border-stone/60 pb-4">
              <span className="font-display text-[1.3rem] leading-none text-cream">
                LOOM STUDIOS
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 items-center justify-center gap-1.5 border border-stone px-3 text-[0.875rem] font-medium text-cream rounded-[1px] active:bg-accent active:text-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
                <span>Close</span>
              </button>
            </div>

            {/* Links with active left accent tick */}
            <nav className="flex flex-col py-8" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'location' : undefined}
                    className="flex items-center justify-between border-b border-stone/40 py-5 font-display text-[2.25rem] leading-tight text-cream active:text-accent transition-colors"
                  >
                    <span className="inline-flex items-center gap-3.5">
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="inline-block h-7 w-[3px] bg-accent shrink-0"
                        />
                      )}
                      <span>{item.label}</span>
                    </span>
                    <span
                      className={[
                        'font-mono text-[0.75rem] tracking-[0.08em]',
                        isActive ? 'text-accent font-semibold' : 'text-stone',
                      ].join(' ')}
                    >
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </nav>

            {/* Bottom location */}
            <div className="border-t border-stone/60 pt-5">
              <p className="font-mono text-[0.75rem] text-stone">
                Lucknow, India · Remote Worldwide
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

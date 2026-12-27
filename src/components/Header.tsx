import { useState } from 'react';
import { Dumbbell, Menu, X } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

interface HeaderProps {
  onOpenIntro: () => void;
}

const NAV_LINKS = [
  { href: '#programs', label: 'Classes' },
  { href: '#beginners', label: 'Beginners' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#community', label: 'Coaching' },
];

export function Header({ onOpenIntro }: HeaderProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-matte-slate border-b border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-6">
        <a
          href="#top"
          className="min-w-0 flex items-center gap-2.5 sm:gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt rounded"
        >
          <div className="w-9 h-9 shrink-0 rounded bg-electric-cobalt flex items-center justify-center text-light-on-primary">
            <Dumbbell className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-headline-md text-concrete-white leading-none tracking-tight whitespace-nowrap">
              {GYM_INFO.name}
            </span>
            <span className="font-mono text-label-sm text-dark-on-surface-variant whitespace-nowrap">
              {GYM_INFO.locationShort}
            </span>
          </div>
        </a>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-dark-on-surface hover:text-concrete-white transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenIntro}
            className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-burnt-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-matte-slate active:scale-95 whitespace-nowrap cursor-pointer"
          >
            Try a Free Class
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileNavOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded bg-dark-surface-container text-dark-on-surface hover:bg-dark-surface-container-high transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt cursor-pointer"
          >
            {mobileNavOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileNavOpen ? (
        <div
          id="mobile-nav"
          className="md:hidden bg-dark-surface-container-low border-t border-dark-outline-variant px-6 py-4"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileNavOpen(false)}
                className="py-2 font-label text-label-lg text-dark-on-surface hover:text-concrete-white transition-colors duration-state-change"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

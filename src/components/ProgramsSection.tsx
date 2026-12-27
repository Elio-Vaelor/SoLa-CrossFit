import { ArrowRight } from 'lucide-react';
import { PROGRAMS, type ExperienceTrack } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface ProgramsSectionProps {
  onOpenIntro: (defaultTrack?: ExperienceTrack) => void;
}

export function ProgramsSection({ onOpenIntro }: ProgramsSectionProps) {
  return (
    <section
      id="programs"
      className="bg-light-surface py-16 lg:py-24 border-b border-light-outline-variant scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <span className="font-mono text-mono-md text-light-primary uppercase tracking-wider">
              Training Programs
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Built for Every Starting Point
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Small-group coaching, clear progressions, and a welcoming floor where every
              movement is tailored to you.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenIntro()}
            className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-3 rounded bg-electric-cobalt text-light-on-primary font-label text-label-lg hover:bg-light-primary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt whitespace-nowrap cursor-pointer"
          >
            <span>Find Your Program</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PROGRAMS.map((program) => {
            const kickerColor =
              program.kickerTone === 'secondary'
                ? 'text-light-secondary'
                : 'text-light-primary';
            const linkColor =
              program.kickerTone === 'secondary'
                ? 'text-light-secondary hover:text-burnt-orange'
                : 'text-light-primary hover:text-electric-cobalt';

            return (
              <article
                key={program.id}
                id={program.anchorId}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden flex flex-col justify-between scroll-mt-24"
              >
                <div>
                  <div className="aspect-video w-full overflow-hidden bg-light-surface-container">
                    <ResilientImage
                      src={program.imageUrl}
                      alt={program.imageAlt}
                      className="w-full h-full object-cover"
                      fallbackVariant="card"
                      fallbackLabel={program.title}
                    />
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <header className="flex flex-col gap-1">
                      <span
                        className={`font-mono text-mono-md ${kickerColor} uppercase tracking-wider`}
                      >
                        {program.kicker}
                      </span>
                      <h3 className="font-headline text-headline-md text-light-on-surface">
                        {program.title}
                      </h3>
                    </header>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {program.description}
                    </p>
                  </div>
                </div>

                <footer className="px-6 pb-6 pt-4 border-t border-light-surface-container flex items-center justify-between">
                  {program.actionType === 'modal' ? (
                    <button
                      type="button"
                      onClick={() => onOpenIntro(program.defaultTrack)}
                      className={`inline-flex items-center gap-1.5 font-label text-label-md ${linkColor} transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt rounded`}
                    >
                      <span>{program.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  ) : (
                    <a
                      href={program.actionHref}
                      className={`inline-flex items-center gap-1.5 font-label text-label-md ${linkColor} transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt rounded`}
                    >
                      <span>{program.actionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                  <span className="font-mono text-label-sm text-light-on-surface-variant">
                    {program.metaLabel}
                  </span>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

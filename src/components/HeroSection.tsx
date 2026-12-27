import { Calendar, MapPin, Star } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenIntro: () => void;
}

export function HeroSection({ onOpenIntro }: HeroSectionProps) {
  return (
    <section className="relative bg-matte-slate overflow-hidden">
      <div className="absolute inset-0">
        <ResilientImage
          src={GYM_INFO.heroImageUrl}
          alt={GYM_INFO.heroImageAlt}
          className="w-full h-full object-cover object-center"
          fallbackVariant="hero"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-matte-slate via-matte-slate/90 to-matte-slate/45"
          aria-hidden="true"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="max-w-2xl flex flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-dark-surface-container border border-dark-outline-variant">
            <MapPin
              className="w-3.5 h-3.5 text-dark-secondary fill-current shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
              {GYM_INFO.addressShort}
            </span>
          </div>

          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-concrete-white text-balance">
            South Lamar's Home for Functional Fitness &amp; Real Community
          </h1>

          <p className="font-body text-body-lg text-dark-on-surface max-w-prose text-pretty">
            Every workout is coach-led and thoughtfully scaled for every fitness level—whether
            you are touching a barbell for the first time or chasing a new PR alongside your
            Austin neighbors.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={onOpenIntro}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-burnt-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-matte-slate active:scale-95 whitespace-nowrap cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book Your Free Intro Session</span>
            </button>

            <a
              href="#schedule"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded bg-dark-surface-container border border-dark-outline-variant text-concrete-white font-label text-label-lg transition-colors duration-state-change hover:bg-dark-surface-container-high focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt whitespace-nowrap"
            >
              View Class Schedule
            </a>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-6 border-t border-dark-outline-variant w-full">
            <div className="flex items-center gap-2">
              <div className="flex items-center text-dark-secondary gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="font-mono text-mono-md text-concrete-white tabular-nums">
                {GYM_INFO.ratingText}
              </span>
            </div>
            <span className="font-body text-body-sm text-dark-on-surface-variant">
              All-inclusive On-Ramp for beginners · Drop-ins welcome
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

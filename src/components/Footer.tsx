import { Dumbbell, MapPin } from 'lucide-react';
import { GYM_INFO } from '../data/gymData';

export function Footer() {
  return (
    <footer className="bg-matte-slate text-dark-on-surface border-t border-dark-outline-variant">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="md:col-span-2 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-electric-cobalt flex items-center justify-center text-light-on-primary shrink-0">
              <Dumbbell className="w-4 h-4" aria-hidden="true" />
            </div>
            <span className="font-headline text-headline-md text-concrete-white">
              {GYM_INFO.name}
            </span>
          </div>
          <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
            South Lamar's premier CrossFit &amp; functional fitness community. Coach-led
            classes, On-Ramp foundations, and Olympic lifting for every body.
          </p>
          <div className="flex items-center gap-2 text-concrete-white pt-1">
            <MapPin className="w-4 h-4 text-dark-secondary shrink-0" aria-hidden="true" />
            <span className="font-mono text-mono-md">{GYM_INFO.addressFull}</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-label text-label-md text-concrete-white uppercase tracking-wider">
            Programs
          </span>
          <a
            href="#programs"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-concrete-white transition-colors"
          >
            Daily CrossFit WODs
          </a>
          <a
            href="#beginners"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-concrete-white transition-colors"
          >
            On-Ramp Foundations
          </a>
          <a
            href="#programs"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-concrete-white transition-colors"
          >
            Open Gym &amp; Oly Lifting
          </a>
          <a
            href="#schedule"
            className="font-body text-body-sm text-dark-on-surface-variant hover:text-concrete-white transition-colors"
          >
            Weekly Schedule
          </a>
        </div>

        <div className="flex flex-col gap-3">
          <span className="font-label text-label-md text-concrete-white uppercase tracking-wider">
            Visit the Box
          </span>
          <span className="font-body text-body-sm text-dark-on-surface-variant">
            {GYM_INFO.addressLines[0]}
            <br />
            {GYM_INFO.addressLines[1]}
          </span>
          <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
            {GYM_INFO.hoursWeekday}
          </span>
          <span className="font-mono text-mono-md text-dark-on-surface tabular-nums">
            {GYM_INFO.hoursSaturday}
          </span>
          <a
            href={`mailto:${GYM_INFO.email}`}
            className="font-body text-body-sm text-dark-primary hover:underline"
          >
            {GYM_INFO.email}
          </a>
        </div>
      </div>

      <div className="border-t border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-body text-label-sm text-dark-on-surface-variant">
            © 2026 SoLa CrossFit · South Lamar, Austin, TX
          </span>
          <span className="font-mono text-label-sm text-dark-on-surface-variant tabular-nums">
            4.9 ★ on Google (166+ Reviews)
          </span>
        </div>
      </div>
    </footer>
  );
}

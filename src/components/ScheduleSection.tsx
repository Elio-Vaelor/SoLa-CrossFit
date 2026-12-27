import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  SCHEDULE_DAYS,
  type ExperienceTrack,
  type ScheduleDayKey,
} from '../data/gymData';

interface ScheduleSectionProps {
  onOpenIntro: (defaultTrack?: ExperienceTrack, preferredClass?: string) => void;
}

export function ScheduleSection({ onOpenIntro }: ScheduleSectionProps) {
  const [activeDay, setActiveDay] = useState<ScheduleDayKey>('mwf');

  const currentDay = SCHEDULE_DAYS.find((d) => d.key === activeDay) ?? SCHEDULE_DAYS[0];

  const handleRowSelect = (time: string, program: string) => {
    const track: ExperienceTrack = program.toLowerCase().includes('on-ramp')
      ? 'Brand new to CrossFit (On-Ramp)'
      : 'Some gym experience (Free Trial WOD)';
    onOpenIntro(track, `${currentDay.label} · ${time} — ${program}`);
  };

  return (
    <section id="schedule" className="bg-light-surface py-16 lg:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-mono-md text-light-primary uppercase tracking-wider">
              Weekly Rhythm
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Class Schedule Preview
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Early-bird mornings, lunch-hour sessions, and evening classes at 2119 Goodrich
              Ave.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Schedule days"
            className="inline-flex flex-wrap gap-1 p-1 rounded-lg bg-light-surface-container border border-light-outline-variant self-start"
          >
            {SCHEDULE_DAYS.map((day) => {
              const isSelected = day.key === activeDay;
              return (
                <button
                  key={day.key}
                  id={`tab-${day.key}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${day.key}`}
                  onClick={() => setActiveDay(day.key)}
                  className={`px-3 sm:px-4 py-2 rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt ${
                    isSelected
                      ? 'bg-electric-cobalt text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {day.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`panel-${currentDay.key}`}
          role="tabpanel"
          aria-labelledby={`tab-${currentDay.key}`}
          className="w-full overflow-x-auto bg-light-surface-container-lowest border border-light-outline-variant rounded-lg"
        >
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container border-b border-light-outline-variant">
              <tr>
                <th scope="col" className="px-6 py-4 font-label text-label-md text-light-on-surface">
                  Time
                </th>
                <th scope="col" className="px-6 py-4 font-label text-label-md text-light-on-surface">
                  Program
                </th>
                <th scope="col" className="px-6 py-4 font-label text-label-md text-light-on-surface">
                  Focus &amp; Scaling
                </th>
                <th
                  scope="col"
                  className="px-6 py-4 font-label text-label-md text-light-on-surface text-right"
                >
                  Coach
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {currentDay.classes.map((cls) => (
                <tr
                  key={`${currentDay.key}-${cls.time}-${cls.program}`}
                  onClick={() => handleRowSelect(cls.time, cls.program)}
                  className="hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
                  title="Click to book a free intro around this class time"
                >
                  <td
                    className={`px-6 py-4 font-mono text-mono-md tabular-nums whitespace-nowrap ${
                      cls.tone === 'secondary' ? 'text-light-secondary' : 'text-light-primary'
                    }`}
                  >
                    {cls.time}
                  </td>
                  <td className="px-6 py-4 font-title text-title-md text-light-on-surface">
                    {cls.program}
                  </td>
                  <td className="px-6 py-4 font-body text-body-md text-light-on-surface-variant">
                    {cls.focus}
                  </td>
                  <td className="px-6 py-4 font-label text-label-md text-light-on-surface text-right whitespace-nowrap">
                    {cls.coach}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-matte-slate rounded-xl p-8 lg:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h3 className="font-headline text-headline-lg-mobile md:text-headline-lg text-concrete-white">
              Ready to see what your first week feels like?
            </h3>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              Come meet a coach at 2119 Goodrich Ave—no fitness prerequisites required.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenIntro()}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-burnt-orange transition-colors duration-state-change whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt cursor-pointer"
          >
            <span>Book Your Free Intro Session</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

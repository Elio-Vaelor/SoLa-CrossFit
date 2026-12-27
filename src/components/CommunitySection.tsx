import { Star } from 'lucide-react';
import { GYM_INFO, TESTIMONIALS } from '../data/gymData';
import { ResilientImage } from './ResilientImage';

export function CommunitySection() {
  return (
    <section
      id="community"
      className="bg-light-surface-container-low py-16 lg:py-24 border-b border-light-outline-variant scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl flex flex-col gap-3">
            <span
              role="status"
              className="self-start inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-surface-variant text-light-on-surface-variant font-mono text-label-sm tabular-nums"
            >
              <Star
                className="w-3.5 h-3.5 text-light-secondary fill-current shrink-0"
                aria-hidden="true"
              />
              <span>4.9 ★ Google Rating · 166+ Reviews</span>
            </span>
            <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Real People. Real South Lamar Community.
            </h2>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg px-6 py-4 flex items-center gap-4 self-start md:self-auto">
            <div className="flex flex-col">
              <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface tabular-nums leading-none">
                {GYM_INFO.ratingScore}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Verified Google Reviews
              </span>
            </div>
            <div className="h-10 w-px bg-light-outline-variant" aria-hidden="true" />
            <div className="flex flex-col">
              <span className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary tabular-nums leading-none">
                {GYM_INFO.reviewCount}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant">
                Austin Athletes
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {TESTIMONIALS.map((story) => (
            <article
              key={story.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-6 flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-4">
                <div
                  className="flex items-center gap-1 text-light-secondary"
                  aria-label={`${story.rating} out of 5 stars`}
                >
                  {Array.from({ length: story.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  {story.quote}
                </p>
              </div>

              <header className="flex items-center gap-3 pt-4 border-t border-light-surface-container">
                <ResilientImage
                  src={story.avatarUrl}
                  alt={story.name}
                  className="w-11 h-11 rounded-full object-cover shrink-0"
                  fallbackVariant="avatar"
                  fallbackLabel={story.name}
                />
                <div className="min-w-0">
                  <h3 className="font-title text-title-md text-light-on-surface truncate">
                    {story.name}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    {story.role}
                  </p>
                </div>
              </header>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

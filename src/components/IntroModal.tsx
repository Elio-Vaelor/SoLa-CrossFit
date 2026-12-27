import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  EXPERIENCE_TRACKS,
  type ExperienceTrack,
  type IntroBooking,
} from '../data/gymData';

interface IntroModalProps {
  isOpen: boolean;
  defaultTrack: ExperienceTrack;
  preferredClass?: string;
  onClose: () => void;
  onSaveBooking: (booking: IntroBooking) => void;
}

export function IntroModal({
  isOpen,
  defaultTrack,
  preferredClass,
  onClose,
  onSaveBooking,
}: IntroModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [experience, setExperience] = useState<ExperienceTrack>(defaultTrack);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setExperience(defaultTrack);
      setSubmitted(false);
      setError('');
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 50);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, defaultTrack, preferredClass]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const booking: IntroBooking = {
      id: `${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      experience,
      preferredClass,
      submittedAt: new Date().toISOString(),
    };

    onSaveBooking(booking);
    setSubmitted(true);
    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-matte-slate/80"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 flex flex-col gap-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="font-mono text-mono-md text-light-primary uppercase tracking-wider">
              2119 Goodrich Ave
            </span>
            <h2 id="modal-title" className="font-headline text-headline-md text-light-on-surface">
              Book Your Free Intro Session
            </h2>
          </div>
          <button
            type="button"
            aria-label="Close modal"
            onClick={onClose}
            className="w-9 h-9 rounded bg-light-surface-container text-light-on-surface flex items-center justify-center hover:bg-light-surface-container-high transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            {preferredClass ? (
              <div className="px-3.5 py-2.5 rounded bg-light-surface-container-low border border-light-outline-variant">
                <span className="block font-label text-label-sm text-light-on-surface-variant">
                  Preferred Class Time
                </span>
                <span className="font-mono text-label-sm text-light-primary">
                  {preferredClass}
                </span>
              </div>
            ) : null}

            <div className="flex flex-col gap-1.5">
              <label htmlFor="athlete-name" className="font-label text-label-md text-light-on-surface">
                Full Name
              </label>
              <input
                ref={nameInputRef}
                id="athlete-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Alex Rivera"
                className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-electric-cobalt focus:ring-2 focus:ring-electric-cobalt/25"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="athlete-email" className="font-label text-label-md text-light-on-surface">
                Email Address
              </label>
              <input
                id="athlete-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex@austinmail.com"
                className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-electric-cobalt focus:ring-2 focus:ring-electric-cobalt/25"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="experience-level"
                className="font-label text-label-md text-light-on-surface"
              >
                Starting Point
              </label>
              <select
                id="experience-level"
                value={experience}
                onChange={(e) => setExperience(e.target.value as ExperienceTrack)}
                className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-electric-cobalt focus:ring-2 focus:ring-electric-cobalt/25"
              >
                {EXPERIENCE_TRACKS.map((track) => (
                  <option key={track} value={track}>
                    {track}
                  </option>
                ))}
              </select>
            </div>

            {error ? (
              <p role="alert" className="font-body text-body-sm text-light-error">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              className="mt-2 w-full py-3 rounded bg-light-secondary text-light-on-secondary font-label text-label-lg hover:bg-burnt-orange transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt cursor-pointer"
            >
              Reserve Free Intro
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center text-center gap-3 py-4">
            <div className="w-12 h-12 rounded-full bg-light-surface-variant text-light-primary flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface">
              You're on the list{name.trim() ? `, ${name.trim().split(' ')[0]}` : ''}!
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              A SoLa CrossFit coach will reach out to <span className="font-semibold text-light-on-surface">{email.trim()}</span> today to confirm your 1-on-1 intro time at 2119 Goodrich Ave.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-2 px-6 py-2.5 rounded bg-electric-cobalt text-light-on-primary font-label text-label-md hover:bg-light-primary transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-cobalt"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

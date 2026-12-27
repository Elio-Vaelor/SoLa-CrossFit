import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProgramsSection } from './components/ProgramsSection';
import { CommunitySection } from './components/CommunitySection';
import { ScheduleSection } from './components/ScheduleSection';
import { Footer } from './components/Footer';
import { IntroModal } from './components/IntroModal';
import { type ExperienceTrack, type IntroBooking } from './data/gymData';

const STORAGE_KEY = 'sola_crossfit_intro_bookings';

function persistBooking(booking: IntroBooking) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const existing: IntroBooking[] = raw ? JSON.parse(raw) : [];
    existing.unshift(booking);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(existing.slice(0, 10)));
  } catch {
    // Ignore storage quota or access errors gracefully
  }
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [defaultTrack, setDefaultTrack] = useState<ExperienceTrack>(
    'Brand new to CrossFit (On-Ramp)'
  );
  const [preferredClass, setPreferredClass] = useState<string | undefined>(undefined);

  const openIntroModal = (
    track: ExperienceTrack = 'Brand new to CrossFit (On-Ramp)',
    classLabel?: string
  ) => {
    setDefaultTrack(track);
    setPreferredClass(classLabel);
    setModalOpen(true);
  };

  const closeIntroModal = () => {
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header onOpenIntro={() => openIntroModal()} />

      <main id="top" className="flex-1">
        <HeroSection onOpenIntro={() => openIntroModal()} />
        <ProgramsSection onOpenIntro={(track) => openIntroModal(track)} />
        <CommunitySection />
        <ScheduleSection onOpenIntro={openIntroModal} />
      </main>

      <Footer />

      <IntroModal
        isOpen={modalOpen}
        defaultTrack={defaultTrack}
        preferredClass={preferredClass}
        onClose={closeIntroModal}
        onSaveBooking={persistBooking}
      />
    </div>
  );
}

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutAndTestimonialsSection } from './components/AboutAndTestimonialsSection';
import { ProgramsSection } from './components/ProgramsSection';
import { ScheduleSection } from './components/ScheduleSection';
import { EventsSection } from './components/EventsSection';
import { TrialPassSection } from './components/TrialPassSection';
import { FaqSection } from './components/FaqSection';
import { LocationAndFooter } from './components/LocationAndFooter';
import { BookingModal } from './components/BookingModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import type { BookingInterest } from './data/clubData';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState<BookingInterest>('Karate Kids');
  const [selectedScheduleLabel, setSelectedScheduleLabel] = useState<string | undefined>(undefined);

  const handleOpenBooking = (
    interest: BookingInterest = 'Karate Kids',
    scheduleLabel?: string
  ) => {
    setSelectedInterest(interest);
    setSelectedScheduleLabel(scheduleLabel);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0C0B] text-white font-sans">
      <Navbar onOpenBooking={(interest) => handleOpenBooking(interest)} />

      <main>
        <Hero onOpenBooking={(interest) => handleOpenBooking(interest)} />
        <AboutAndTestimonialsSection onOpenBooking={(interest) => handleOpenBooking(interest)} />
        <ProgramsSection onOpenBooking={(interest) => handleOpenBooking(interest)} />
        <ScheduleSection onOpenBooking={handleOpenBooking} />
        <EventsSection onOpenBooking={handleOpenBooking} />
        <TrialPassSection />
        <FaqSection />
      </main>

      <LocationAndFooter onOpenBooking={(interest) => handleOpenBooking(interest)} />

      <FloatingWhatsApp />

      <BookingModal
        isOpen={modalOpen}
        initialInterest={selectedInterest}
        scheduleLabel={selectedScheduleLabel}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

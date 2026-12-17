import {useState} from 'react';
import {BookingSection} from './components/BookingSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {TeamSection} from './components/TeamSection';
import {TechnologyAndProof} from './components/TechnologyAndProof';
import {TreatmentsSection} from './components/TreatmentsSection';
import type {Clinician, Treatment} from './data/clinicData';

export default function App() {
  const [selectedTreatmentTitle, setSelectedTreatmentTitle] = useState('');
  const [selectedClinicianName, setSelectedClinicianName] = useState('');

  const scrollToBooking = () => {
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleBookFirstVisit = () => {
    setSelectedTreatmentTitle('New Patient Exam & 3D Scan (75 min)');
    scrollToBooking();
  };

  const handleSelectTreatment = (treatment: Treatment) => {
    setSelectedTreatmentTitle(treatment.title);
    const matchingClinician = treatment.leadClinician.split(',')[0].trim();
    setSelectedClinicianName(matchingClinician);
    scrollToBooking();
  };

  const handleBookWithClinician = (clinician: Clinician) => {
    setSelectedClinicianName(clinician.name);
    scrollToBooking();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFB] text-slate-900">
      <Header onBookClick={scrollToBooking} />
      <main>
        <Hero onBookFirstVisit={handleBookFirstVisit} />
        <TreatmentsSection onSelectTreatmentForBooking={handleSelectTreatment} />
        <TechnologyAndProof />
        <TeamSection onBookWithClinician={handleBookWithClinician} />
        <BookingSection
          preselectedTreatmentTitle={selectedTreatmentTitle}
          preselectedClinicianName={selectedClinicianName}
        />
      </main>
      <Footer />
    </div>
  );
}

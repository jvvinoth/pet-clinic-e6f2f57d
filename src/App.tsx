import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { AppointmentProcess } from './components/AppointmentProcess';
import { UrgentCareNotice } from './components/UrgentCareNotice';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseSection />
        <AppointmentProcess />
        <UrgentCareNotice />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;

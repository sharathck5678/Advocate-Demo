import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import Expertise from './components/Expertise';
import WhyChooseUs from './components/WhyChooseUs';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppFloatingButton from './components/WhatsAppFloatingButton';
import { BioModal, PrivacyPolicyModal, LegalDisclaimerModal } from './components/ModalPanels';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [activeModal, setActiveModal] = useState(null); // 'bio' | 'privacy' | 'disclaimer' | null

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAF8] text-[#24272D]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[2px] focus:bg-[#202A3D] focus:px-4 focus:py-2 focus:text-[12px] focus:font-semibold focus:uppercase focus:tracking-[0.1em] focus:text-[#FAFAF8]"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <Hero />
          <About onOpenBio={() => setActiveModal('bio')} />
          <PracticeAreas onSelectService={(serviceName) => setSelectedService(serviceName)} />
          <Expertise />
          <WhyChooseUs />
          <ContactSection preselectedService={selectedService} />
        </main>

        <Footer
          onOpenPrivacy={() => setActiveModal('privacy')}
          onOpenDisclaimer={() => setActiveModal('disclaimer')}
        />

        <WhatsAppFloatingButton />

        <BioModal isOpen={activeModal === 'bio'} onClose={() => setActiveModal(null)} />
        <PrivacyPolicyModal
          isOpen={activeModal === 'privacy'}
          onClose={() => setActiveModal(null)}
        />
        <LegalDisclaimerModal
          isOpen={activeModal === 'disclaimer'}
          onClose={() => setActiveModal(null)}
        />
      </div>
    </MotionConfig>
  );
}

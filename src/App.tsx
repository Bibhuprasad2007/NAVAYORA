import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { WhyUsAndProcessSection } from './components/WhyUsAndProcessSection';
import { PricingSection } from './components/PricingSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import type { PricingTier } from './data/agencyData';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedPackage, setPreselectedPackage] = useState('');

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const handleSelectPackage = useCallback(
    (tier: PricingTier) => {
      setPreselectedPackage(tier.name);
      setPreselectedService(tier.defaultService);
      scrollToSection('contact');
    },
    [scrollToSection]
  );

  const handleRequestConsultation = useCallback(() => {
    setPreselectedPackage('Free Consultation');
    setPreselectedService('Custom Web Solution / Not Sure Yet');
    scrollToSection('contact');
  }, [scrollToSection]);

  const handleClearPreselection = useCallback(() => {
    setPreselectedPackage('');
    setPreselectedService('');
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[var(--nv-bg-main)] text-[var(--nv-text-primary)] transition-colors duration-200">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#7C3AED] dark:focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content">
            <HeroSection
              onStartProject={() => scrollToSection('contact')}
              onExploreWork={() => scrollToSection('projects')}
            />

            <AboutSection />

            <ServicesSection onSelectService={handleSelectService} />

            <PortfolioSection onRequestConcept={handleSelectService} />

            <WhyUsAndProcessSection />

            <PricingSection
              onSelectPackage={handleSelectPackage}
              onRequestConsultation={handleRequestConsultation}
            />

            <ContactSection
              preselectedService={preselectedService}
              preselectedPackage={preselectedPackage}
              onClearPreselection={handleClearPreselection}
            />
          </main>

          <Footer onSelectService={handleSelectService} />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

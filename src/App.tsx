import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { ContactLocationSection } from './components/ContactLocationSection';
import { CustomerExperienceSection } from './components/CustomerExperienceSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PaintProtectionSection } from './components/PaintProtectionSection';
import { ServicesSection } from './components/ServicesSection';
import { StudioPortalModal } from './components/StudioPortalModal';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { WhyChooseSection } from './components/WhyChooseSection';
import { SERVICES_CATALOG, type ServiceCategory, type ServiceItem } from './data/studioData';
import { auth } from './lib/firebase';

export default function App() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    SERVICES_CATALOG[0].id
  );
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<
    'All' | ServiceCategory
  >('All');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [portalOpen, setPortalOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    const handleQuota = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuota);
  }, []);

  const scrollToSection = useCallback((selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBookService = useCallback(
    (service: ServiceItem) => {
      setSelectedServiceId(service.id);
      scrollToSection('#booking');
    },
    [scrollToSection]
  );

  const handleConsultProtection = useCallback(
    (serviceId: string) => {
      setSelectedServiceId(serviceId);
      scrollToSection('#booking');
    },
    [scrollToSection]
  );

  const handleFooterCategorySelect = useCallback(
    (category: ServiceCategory) => {
      setSelectedServiceCategory(category);
      scrollToSection('#services');
    },
    [scrollToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-[#F5F2EB] flex flex-col">
        {mapsQuotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar onBookClick={() => scrollToSection('#booking')} />

        <main className="flex-1">
          <HeroSection
            onExploreServices={() => scrollToSection('#services')}
            onBookDetailing={() => scrollToSection('#booking')}
          />
          <AboutSection />
          <ServicesSection
            onBookService={handleBookService}
            selectedCategory={selectedServiceCategory}
            onSelectCategory={setSelectedServiceCategory}
          />
          <PaintProtectionSection onConsultProtection={handleConsultProtection} />
          <BookingSection
            selectedServiceId={selectedServiceId}
            onSelectServiceId={setSelectedServiceId}
            currentUser={currentUser}
            onOpenPortal={() => setPortalOpen(true)}
          />
          <GallerySection />
          <WhyChooseSection />
          <CustomerExperienceSection onBookNow={() => scrollToSection('#booking')} />
          <ContactLocationSection />
        </main>

        <Footer
          onSelectCategory={handleFooterCategorySelect}
          onOpenPortal={() => setPortalOpen(true)}
        />

        <WhatsAppFloat />

        <StudioPortalModal
          isOpen={portalOpen}
          onClose={() => setPortalOpen(false)}
          currentUser={currentUser}
          authReady={authReady}
        />
      </div>
    </MotionConfig>
  );
}

import React, { useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PricingAndProofSections } from './components/PricingAndProofSections';
import { QuoteModal } from './components/QuoteModal';
import { TopBar } from './components/TopBar';
import { TrustAndSafetySections } from './components/TrustAndSafetySections';
import {
  createInitialQuoteState,
  lookupPostcodeFallback,
  mapHeroServiceToModalConfig,
  type HeroServiceKey,
  type ModalServiceType,
  type QuoteState,
} from './utils/booking';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [quoteState, setQuoteState] = useState<QuoteState>(createInitialQuoteState);

  const handleOpenModal = (
    service: ModalServiceType = 'Schoorsteenvegen',
    addons?: { inspectie?: boolean; dakgoten?: boolean }
  ) => {
    setQuoteState((prev) => ({
      ...prev,
      step: 1,
      service,
      goten: Boolean(addons?.dakgoten),
      inspectie: Boolean(addons?.inspectie),
    }));
    setModalOpen(true);
  };

  const handleHeroQuickSubmit = ({
    selectedService,
    postcode,
    email,
  }: {
    selectedService: HeroServiceKey;
    postcode: string;
    email: string;
  }) => {
    const mapped = mapHeroServiceToModalConfig(selectedService);
    const fallbackCity = lookupPostcodeFallback(postcode);

    setQuoteState((prev) => ({
      ...prev,
      step: 2,
      service: mapped.service,
      inspectie: mapped.inspectie,
      goten: mapped.dakgoten,
      contact: {
        ...prev.contact,
        postcode: postcode || prev.contact.postcode,
        gemeente: fallbackCity ?? prev.contact.gemeente,
        email: email || prev.contact.email,
      },
    }));
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <Navbar onOpenModal={handleOpenModal} />
      <main className="flex-1">
        <HeroSection onQuickSubmit={handleHeroQuickSubmit} />
        <TrustAndSafetySections onOpenModal={handleOpenModal} />
        <PricingAndProofSections onOpenModal={handleOpenModal} />
      </main>
      <Footer onOpenModal={handleOpenModal} />
      <QuoteModal
        open={modalOpen}
        state={quoteState}
        onChangeState={setQuoteState}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}

import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { LeadGateSection } from './components/LeadGateSection';
import { NutritionFoundationsSection } from './components/NutritionFoundationsSection';
import { PlateAndPortionSection } from './components/PlateAndPortionSection';
import { ProteinAndPlannerSection } from './components/ProteinAndPlannerSection';
import { SwapsPrepAndGrocerySection } from './components/SwapsPrepAndGrocerySection';
import { DeepDiveEditorialSection } from './components/DeepDiveEditorialSection';
import { CoachFaqCtaSection } from './components/CoachFaqCtaSection';
import { StickyMobileCta } from './components/StickyMobileCta';
import { Footer } from './components/Footer';
import { trackResourcePageView } from './services/analytics';

export function App() {
  useEffect(() => {
    trackResourcePageView();
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to meal planner guide
      </a>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <LeadGateSection />
        <NutritionFoundationsSection />
        <PlateAndPortionSection />
        <ProteinAndPlannerSection />
        <SwapsPrepAndGrocerySection />
        <DeepDiveEditorialSection />
        <CoachFaqCtaSection />
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  );
}

export default App;

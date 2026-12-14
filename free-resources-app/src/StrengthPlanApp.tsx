import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { StrengthHeroAndForm } from './components/strength/StrengthHeroAndForm';
import { StrengthCurriculumSections } from './components/strength/StrengthCurriculumSections';
import { StrengthCoachFaqCta } from './components/strength/StrengthCoachFaqCta';
import { StickyMobileCta } from './components/StickyMobileCta';
import { Footer } from './components/Footer';
import { STRENGTH_RESOURCE_SLUG } from './data/strengthPlanData';
import { trackResourcePageView } from './services/analytics';

export function StrengthPlanApp() {
  useEffect(() => {
    trackResourcePageView(STRENGTH_RESOURCE_SLUG);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to 4-week strength plan
      </a>
      <Navbar />
      <main id="main-content">
        <StrengthHeroAndForm />
        <StrengthCurriculumSections />
        <StrengthCoachFaqCta />
      </main>
      <Footer />
      <StickyMobileCta
        downloadHref="#download-strength-plan"
        downloadLabel="Get Free 4-Page PDF"
        resourceId={STRENGTH_RESOURCE_SLUG}
      />
    </>
  );
}

export default StrengthPlanApp;

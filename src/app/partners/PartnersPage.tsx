import { PartnerNav } from './PartnerNav';
import { PartnerHero } from './PartnerHero';
import { Opportunity } from './Opportunity';
import { PartnerPlatform } from './PartnerPlatform';
import { ConsolePreview } from './ConsolePreview';
import { PartnerModel } from './PartnerModel';
import { PartnerJourney } from './PartnerJourney';
import { OwnerOperated } from './OwnerOperated';
import { IdealPartner } from './IdealPartner';
import { PartnerFaq } from './PartnerFaq';
import { PartnerCta } from './PartnerCta';
import { Footer } from '../components/Footer';

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-white">
      <PartnerNav />
      <main>
        <PartnerHero />
        <Opportunity />
        <PartnerPlatform />
        <ConsolePreview />
        <PartnerModel />
        <PartnerJourney />
        <OwnerOperated />
        <IdealPartner />
        <PartnerFaq />
        <PartnerCta />
      </main>
      <Footer />
    </div>
  );
}

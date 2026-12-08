import { Hero } from './components/Hero';
import { About } from './components/About';
import { Mission } from './components/Mission';
import { WhatWeBuild } from './components/WhatWeBuild';
import { Platforms } from './components/Platforms';
import { HowItWorks } from './components/HowItWorks';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { SiteNav } from './components/SiteNav';
import { PartnerTeaser } from './components/PartnerTeaser';

export default function App() {
  return (
    <div className="relative min-h-screen bg-white">
      <SiteNav />
      <Hero />
      <About />
      <Mission />
      <WhatWeBuild />
      <Platforms />
      <HowItWorks />
      <PartnerTeaser />
      <Contact />
      <Footer />
    </div>
  );
}

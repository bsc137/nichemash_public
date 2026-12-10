import { motion } from 'motion/react';
import { ArrowDown, Mail } from 'lucide-react';
import { RegionNetwork } from './RegionNetwork';
import { PARTNER_MAILTO } from './contact';

const HERO_FACTS = [
  { value: '1', label: 'partner per country' },
  { value: '100%', label: 'of what suppliers pay is yours' },
  { value: '0', label: 'developers needed' },
];

export function PartnerHero() {
  return (
    <section
      id="top"
      className="relative scroll-mt-16 overflow-hidden bg-gradient-to-br from-[#0b1d22] via-[#0d3a44] to-[#1A5F6E] text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#1A5F6E] opacity-40 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#D4AF37] opacity-10 blur-3xl" />
      </div>

      <div className="container relative mx-auto grid items-center gap-12 px-6 py-16 md:py-24 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-sm font-medium text-[#e9cf75]">
            <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
            Partner Program · Exclusive country licences
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-6xl">
            Bring NICHEmash to <span className="text-[#D4AF37]">your country.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80 md:text-xl">
            License the NICHEmash platform for niche, city-focused supplier directories. Run it as your own
            business, exclusively in your country, and keep what your suppliers pay you.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={PARTNER_MAILTO}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-8 py-4 text-base font-semibold text-[#0b1d22] shadow-lg shadow-[#D4AF37]/20 transition-colors hover:bg-[#e2c25a]"
            >
              <Mail className="h-5 w-5" />
              Talk to us
            </a>
            <a
              href="#opportunity"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              See how it works
              <ArrowDown className="h-5 w-5" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <RegionNetwork />
        </motion.div>
      </div>

      <div className="relative border-t border-white/10 bg-black/20">
        <div className="container mx-auto grid gap-6 px-6 py-8 text-center sm:grid-cols-3">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label}>
              <p className="text-3xl font-bold text-[#D4AF37] md:text-4xl">{fact.value}</p>
              <p className="mt-1 text-sm text-white/70">{fact.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

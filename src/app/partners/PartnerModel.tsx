import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { useInView } from '../components/hooks/useInView';

const WE_PROVIDE = [
  'The platform, and every new feature we ship',
  'Hosting, security and infrastructure',
  'Connecting and running your web addresses',
  'Supplier data collection and content tools',
  "Your country's map: cities, regions and neighbourhoods",
  'Onboarding, training and the playbook from our own sites',
];

const YOU_RUN = [
  'Choosing your niches and cities',
  'Building your local brand and team',
  'Selling to and onboarding suppliers',
  'Setting your prices and billing your suppliers',
  'Reviewing and approving content',
  'Local support for suppliers and customers',
];

export function PartnerModel() {
  const { ref, inView } = useInView();

  return (
    <section
      id="model"
      className="relative scroll-mt-16 overflow-hidden bg-gradient-to-br from-[#0b1d22] via-[#0d3a44] to-[#1A5F6E] py-24 text-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-[#D4AF37] opacity-10 blur-3xl" />
      <div className="container relative mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-6xl"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">The model</p>
            <p className="mt-6 text-7xl font-bold text-[#D4AF37] md:text-8xl">100%</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              of the revenue from your suppliers stays with you.
            </h2>
            <p className="mt-6 text-lg text-white/80">
              One exclusive annual licence for your country. No revenue share and no commission on what your
              suppliers pay you.
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
              <h3 className="text-xl font-bold">NICHEmash provides</h3>
              <ul className="mt-6 space-y-4">
                {WE_PROVIDE.map((line) => (
                  <li key={line} className="flex gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#5fc4d4]" />
                    <span className="text-white/85">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 p-8 backdrop-blur-sm">
              <h3 className="text-xl font-bold text-[#e9cf75]">You run</h3>
              <ul className="mt-6 space-y-4">
                {YOU_RUN.map((line) => (
                  <li key={line} className="flex gap-3">
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                    <span className="text-white/85">{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useInView } from './hooks/useInView';

export function PartnerTeaser() {
  const { ref, inView } = useInView();

  return (
    <section id="partner-program" className="bg-white pb-24">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-gradient-to-br from-[#0b1d22] via-[#0d3a44] to-[#1A5F6E] px-8 py-14 text-white md:px-14"
        >
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#D4AF37] opacity-15 blur-3xl" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">Partner Program</p>
              <h2 className="mt-3 text-3xl font-bold md:text-4xl">Bring NICHEmash to your country.</h2>
              <p className="mt-4 max-w-2xl text-lg text-white/80">
                We license NICHEmash exclusively, one partner per country. You run the sites as your own business
                and keep what your suppliers pay you.
              </p>
            </div>
            <a
              href="/partners/"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-8 py-4 font-semibold text-[#0b1d22] transition-colors hover:bg-[#e2c25a]"
            >
              Explore the Partner Program
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

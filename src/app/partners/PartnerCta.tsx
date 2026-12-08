import { motion } from 'motion/react';
import { Mail } from 'lucide-react';
import { useInView } from '../components/hooks/useInView';
import { PARTNER_MAILTO, PARTNER_SALES_EMAIL } from './contact';

export function PartnerCta() {
  const { ref, inView } = useInView();

  return (
    <section id="talk" className="relative scroll-mt-16 overflow-hidden bg-gradient-to-br from-gray-900 to-[#0b1d22] py-24 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-[#1A5F6E] opacity-40 blur-3xl" />
      <div className="container relative mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold md:text-5xl">Ready to bring NICHEmash to your country?</h2>
          <p className="mt-6 text-lg text-white/80">
            Tell us about your company and your market. We will set up a call to walk you through the platform
            and the licence.
          </p>
          <a
            href={PARTNER_MAILTO}
            className="mt-10 inline-flex items-center justify-center gap-2 rounded-full bg-[#D4AF37] px-10 py-4 text-lg font-semibold text-[#0b1d22] shadow-lg shadow-[#D4AF37]/20 transition-colors hover:bg-[#e2c25a]"
          >
            <Mail className="h-5 w-5" />
            Email our partnerships team
          </a>
          <p className="mt-6 text-sm text-white/60">
            Or write to{' '}
            <a href={`mailto:${PARTNER_SALES_EMAIL}`} className="font-medium text-[#e9cf75] hover:text-white">
              {PARTNER_SALES_EMAIL}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}

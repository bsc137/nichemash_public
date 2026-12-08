import { motion } from 'motion/react';
import { useInView } from '../components/hooks/useInView';

const STEPS = [
  {
    title: 'Talk to us',
    text: 'Email us about your company and your market.',
  },
  {
    title: 'Discovery call',
    text: "We look at your market together: the niches with the most potential and how you'd sell to suppliers.",
  },
  {
    title: 'Licence and onboarding',
    text: 'Sign the licence. We set up your country, your company and your team, and train you on the platform.',
  },
  {
    title: 'Launch your first site',
    text: 'Choose the niche, the city and the web address. We connect it; you collect suppliers and go live.',
  },
  {
    title: 'Grow',
    text: 'Add cities and niches whenever you are ready. Every new site builds on the last.',
  },
];

export function PartnerJourney() {
  const { ref, inView } = useInView();

  return (
    <section id="journey" className="scroll-mt-16 bg-white py-24">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-6xl"
        >
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#1A5F6E]">How to start</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-5xl">From first email to your first site</h2>
          </div>

          <div className="relative">
            <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-0.5 bg-gradient-to-r from-[#1A5F6E] via-[#D4AF37] to-[#1A5F6E] opacity-30 lg:block" />
            <ol className="grid gap-10 md:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {STEPS.map((step, index) => (
              <motion.li
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.12 }}
                className="relative flex flex-col items-center text-center"
              >
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#1A5F6E] to-[#2a7a8c] font-bold text-white shadow-lg">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-5 text-lg font-bold text-gray-900">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-600">{step.text}</p>
              </motion.li>
            ))}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

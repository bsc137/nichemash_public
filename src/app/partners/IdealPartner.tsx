import { motion } from 'motion/react';
import { Building2, Compass, Megaphone, TrendingUp } from 'lucide-react';
import { useInView } from '../components/hooks/useInView';

const QUALITIES = [
  {
    icon: Compass,
    title: 'You know your market',
    text: 'You understand how people in your country search for local services, and where the gaps are.',
  },
  {
    icon: Megaphone,
    title: 'You can sell to small businesses',
    text: 'You or your team are comfortable winning, onboarding and keeping small business customers.',
  },
  {
    icon: Building2,
    title: 'You have a registered company',
    text: 'Your company signs the licence, operates the sites and bills your suppliers.',
  },
  {
    icon: TrendingUp,
    title: 'You want to build a portfolio',
    text: 'You see one site as the start, and want to grow across niches and cities.',
  },
];

export function IdealPartner() {
  const { ref, inView } = useInView();

  return (
    <section id="partners-wanted" className="scroll-mt-16 bg-white py-24">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-6xl"
        >
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#1A5F6E]">Who we're looking for</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-5xl">The right partner for your country</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {QUALITIES.map((quality) => (
              <div key={quality.title} className="rounded-2xl border border-gray-100 bg-gradient-to-br from-gray-50 to-white p-6">
                <quality.icon className="h-8 w-8 text-[#1A5F6E]" />
                <h3 className="mt-4 text-lg font-bold text-gray-900">{quality.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-600">{quality.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

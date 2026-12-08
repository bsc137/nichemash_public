import { motion } from 'motion/react';
import { BookOpen, Layers, ShieldCheck } from 'lucide-react';
import { useInView } from '../components/hooks/useInView';

const PROOF_POINTS = [
  {
    icon: ShieldCheck,
    title: 'Proven in production',
    text: 'Every feature runs on our own live sites before it reaches yours.',
  },
  {
    icon: Layers,
    title: 'One platform, always improving',
    text: 'Every partner runs on the same platform and gets every update we ship.',
  },
  {
    icon: BookOpen,
    title: 'Our playbook is yours',
    text: 'What we learn launching and growing our own sites goes straight into your onboarding.',
  },
];

export function OwnerOperated() {
  const { ref, inView } = useInView();

  return (
    <section id="owner" className="scroll-mt-16 bg-gradient-to-br from-gray-50 to-white py-24">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-5xl"
        >
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#1A5F6E]">Who you partner with</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-5xl">Built and run by its owner.</h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-700">
              NICHEmash is developed and owned by Bluestone Consulting Private Limited in Singapore. We run our
              own directory sites in Singapore on exactly the platform you will license. You are not buying a
              prototype; you are joining a business that already works.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {PROOF_POINTS.map((point) => (
              <div key={point.title} className="rounded-2xl bg-white p-8 shadow-lg">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#D4AF37]/15">
                  <point.icon className="h-6 w-6 text-[#b8932c]" />
                </div>
                <h3 className="text-lg font-bold text-gray-900">{point.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-600">{point.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

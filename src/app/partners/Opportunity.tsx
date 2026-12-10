import { motion } from 'motion/react';
import { MapPin, Search, Wallet } from 'lucide-react';
import { useInView } from '../components/hooks/useInView';

const NICHES = ["Kids' parties", 'Weddings', 'Pet care', 'Home services', 'Fitness', 'Tutoring'];
const CITIES = ['Manila', 'Kuala Lumpur', 'Bangkok', 'Jakarta'];

const POINTS = [
  {
    icon: Search,
    title: 'Fragmented markets',
    text: "In most niches, suppliers are scattered across social media, marketplaces and word of mouth. Customers can't find them, and good businesses go unseen.",
  },
  {
    icon: MapPin,
    title: 'Customers search locally',
    text: 'People look for a party planner, a dog groomer or a wedding photographer in their own city. A focused local directory answers that search better than any general site.',
  },
  {
    icon: Wallet,
    title: 'Suppliers pay to be listed',
    text: 'The offer is straightforward: a supplier pays to be listed and promoted. You set the price, and you keep what they pay.',
  },
];

export function Opportunity() {
  const { ref, inView } = useInView();

  return (
    <section id="opportunity" className="scroll-mt-16 bg-white py-24">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#1A5F6E]">The opportunity</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-5xl">
              Every niche in every city is a business waiting to be built.
            </h2>
            <div className="mt-10 space-y-8">
              {POINTS.map((point) => (
                <div key={point.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1A5F6E]/10">
                    <point.icon className="h-6 w-6 text-[#1A5F6E]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">{point.title}</h3>
                    <p className="mt-1 leading-relaxed text-gray-600">{point.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-gray-100 bg-gradient-to-br from-gray-50 to-white p-5 shadow-xl md:p-8">
            <div className="grid grid-cols-[minmax(0,1.5fr)_repeat(4,minmax(0,1fr))] gap-2 text-center text-[11px] md:text-sm">
              <div />
              {CITIES.map((city) => (
                <div key={city} className="pb-2 font-semibold text-gray-500">
                  {city}
                </div>
              ))}
              {NICHES.map((niche, row) => (
                <div key={niche} className="contents">
                  <div className="flex items-center text-left font-semibold text-gray-800">{niche}</div>
                  {CITIES.map((city, col) => (
                    <motion.div
                      key={`${niche}-${city}`}
                      initial={{ opacity: 0.25, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + (row * CITIES.length + col) * 0.04 }}
                      className="flex aspect-square items-center justify-center rounded-lg bg-gradient-to-br from-[#1A5F6E] to-[#0d3a44]"
                    >
                      <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
                    </motion.div>
                  ))}
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-gray-600">
              <span className="font-bold text-[#1A5F6E]">6 niches × 4 cities = 24 directory sites.</span>{' '}
              Each one is a directory you could launch for local suppliers.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

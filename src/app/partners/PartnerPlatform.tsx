import { motion } from 'motion/react';
import { BadgeCheck, Building2, Database, LayoutDashboard, Rocket, TrendingUp } from 'lucide-react';
import { useInView } from '../components/hooks/useInView';

const CAPABILITIES = [
  {
    icon: LayoutDashboard,
    title: 'Your country, your console',
    text: 'Your team signs in to an operator console that shows your country and nothing else: your sites, cities, suppliers, approvals and guides.',
    gradient: 'from-[#1A5F6E] to-[#0d3a44]',
  },
  {
    icon: Rocket,
    title: 'Launch new sites in days',
    text: 'Pick a niche, a city and a web address. The platform drafts the site, its branding and its home page copy. We connect your domain, and you go live.',
    gradient: 'from-[#D4AF37] to-[#b8932c]',
  },
  {
    icon: Database,
    title: 'Suppliers, found for you',
    text: "Data collection finds the businesses in your niche and city, checks they're relevant and writes a complete profile for each one, ready for your team to review and publish.",
    gradient: 'from-[#1A5F6E] to-[#2a7a8c]',
  },
  {
    icon: TrendingUp,
    title: 'Built to be found on Google',
    text: 'City and neighbourhood pages, local guides, sitemaps and structured data come built in, so every site is search-ready from day one.',
    gradient: 'from-[#1A5F6E] to-[#0d3a44]',
  },
  {
    icon: BadgeCheck,
    title: 'Suppliers manage themselves',
    text: 'Businesses claim their listing, verify that they own it and keep their profile up to date. Every change passes your team\u2019s review before it goes live.',
    gradient: 'from-[#D4AF37] to-[#b8932c]',
  },
  {
    icon: Building2,
    title: 'Your company, your rules',
    text: 'Your company is the operator named on your sites\u2019 terms and privacy pages. You set your country\u2019s verification and compliance rules, and businesses reply to your team.',
    gradient: 'from-[#1A5F6E] to-[#2a7a8c]',
  },
];

export function PartnerPlatform() {
  const { ref, inView } = useInView();

  return (
    <section id="platform" className="scroll-mt-16 bg-gradient-to-br from-gray-50 to-white py-24">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-6xl"
        >
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#1A5F6E]">The platform</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-5xl">
              Everything you need to run directories in your country
            </h2>
            <p className="mt-6 text-lg text-gray-600">
              You bring the market knowledge and the sales. The platform does the heavy lifting.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                className="group relative"
              >
                <div className="h-full rounded-2xl border border-gray-100 bg-white p-8 shadow-lg transition-all duration-300 hover:border-[#1A5F6E]/20 hover:shadow-2xl">
                  <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.gradient} transition-transform duration-300 group-hover:scale-110`}>
                    <item.icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-gray-900">{item.title}</h3>
                  <p className="leading-relaxed text-gray-600">{item.text}</p>
                  <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[#1A5F6E]/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

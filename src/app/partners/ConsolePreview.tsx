import { motion } from 'motion/react';
import { Bell, BookOpen, Check, Database, LayoutDashboard, Layers, MapPin, ShieldCheck, Users } from 'lucide-react';
import { useInView } from '../components/hooks/useInView';

const BULLETS = [
  'Sign in with Google. Access is by invitation only.',
  'Invite colleagues as Owners, Managers or Reviewers, country by country.',
  'See and manage only your country: sites, cities, suppliers, approvals, guides and data collection.',
  'Approval requests and alerts go straight to your team.',
];

const MENU = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Layers, label: 'Sites' },
  { icon: MapPin, label: 'Cities' },
  { icon: Database, label: 'Suppliers' },
  { icon: ShieldCheck, label: 'Approvals' },
  { icon: BookOpen, label: 'Guides' },
  { icon: Users, label: 'Team' },
];

const TILES = [
  { label: 'Live sites', value: '3' },
  { label: 'Cities', value: '7' },
  { label: 'Suppliers', value: '1,284' },
  { label: 'To review', value: '12' },
];

const SITES = [
  { name: 'Party suppliers', detail: '3 cities', status: 'Live' },
  { name: 'Wedding vendors', detail: '2 cities', status: 'Live' },
  { name: 'Pet services', detail: '1 city', status: 'Draft' },
];

export function ConsolePreview() {
  const { ref, inView } = useInView();

  return (
    <section id="console" className="scroll-mt-16 bg-white py-24">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-[2fr_3fr]"
        >
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-[#1A5F6E]">Your console</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-5xl">Your country, your team.</h2>
            <p className="mt-6 text-lg text-gray-600">
              Your licence comes with your own operator console, scoped to your country.
            </p>
            <ul className="mt-8 space-y-4">
              {BULLETS.map((bullet) => (
                <li key={bullet} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/15">
                    <Check className="h-4 w-4 text-[#b8932c]" />
                  </span>
                  <span className="text-gray-700">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <figure>
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">
              <div className="flex items-center gap-2 border-b border-gray-100 bg-gray-50 px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-300" />
                <span className="h-3 w-3 rounded-full bg-amber-300" />
                <span className="h-3 w-3 rounded-full bg-green-300" />
                <span className="ml-3 text-xs font-medium text-gray-400">Operator console</span>
              </div>
              <div className="flex">
                <aside className="hidden w-44 shrink-0 bg-[#0b1d22] p-4 sm:block">
                  <ul className="space-y-1">
                    {MENU.map((item) => (
                      <li
                        key={item.label}
                        className={`flex items-center gap-2 rounded-lg px-3 py-2 text-xs ${item.active ? 'bg-[#1A5F6E] text-white' : 'text-white/60'}`}
                      >
                        <item.icon className="h-4 w-4" />
                        {item.label}
                      </li>
                    ))}
                  </ul>
                </aside>
                <div className="min-w-0 flex-1 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-bold text-gray-900">Your country</p>
                    <div className="flex items-center gap-3">
                      <Bell className="h-4 w-4 text-gray-400" />
                      <span className="rounded-full bg-[#D4AF37]/15 px-3 py-1 text-xs font-semibold text-[#8a6d1d]">Owner</span>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
                    {TILES.map((tile) => (
                      <div key={tile.label} className="rounded-xl border border-gray-100 bg-gray-50 p-3">
                        <p className="text-[11px] text-gray-500">{tile.label}</p>
                        <p className="mt-1 text-xl font-bold text-[#1A5F6E]">{tile.value}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gray-400">Your sites</p>
                  <ul className="mt-2 divide-y divide-gray-100 rounded-xl border border-gray-100">
                    {SITES.map((site) => (
                      <li key={site.name} className="flex items-center justify-between gap-3 px-3 py-2.5 text-sm">
                        <span className="min-w-0 truncate font-medium text-gray-800">{site.name}</span>
                        <span className="flex shrink-0 items-center gap-3">
                          <span className="text-xs text-gray-500">{site.detail}</span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${site.status === 'Live' ? 'bg-[#1A5F6E]/10 text-[#1A5F6E]' : 'bg-gray-100 text-gray-500'}`}
                          >
                            {site.status}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <figcaption className="mt-3 text-center text-sm text-gray-500">Illustrative preview.</figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}

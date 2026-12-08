import logo from 'figma:asset/658594034cd3ca880dfbfa3440fc783bd9ab3774.png';
import { PARTNER_MAILTO } from './contact';

const NAV_LINKS = [
  { href: '#platform', label: 'The platform' },
  { href: '#model', label: 'The model' },
  { href: '#journey', label: 'How to start' },
  { href: '#faq', label: 'Questions' },
];

export function PartnerNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b1d22]/90 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between gap-6 px-6">
        <a href="/" aria-label="NICHEmash home" className="flex h-7 shrink-0 items-center overflow-hidden">
          <img src={logo} alt="NICHEmash" className="h-[75px] w-auto max-w-none invert mix-blend-screen" />
        </a>
        <nav aria-label="Partner Program sections" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-white/70 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href={PARTNER_MAILTO}
          className="shrink-0 rounded-full bg-[#D4AF37] px-5 py-2 text-sm font-semibold text-[#0b1d22] transition-colors hover:bg-[#e2c25a]"
        >
          Talk to us
        </a>
      </div>
    </header>
  );
}

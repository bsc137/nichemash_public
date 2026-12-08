const SITE_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#how-it-works', label: 'How it works' },
  { href: '#contact', label: 'Contact' },
];

export function SiteNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="container mx-auto flex h-20 items-center justify-end gap-8 px-6">
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {SITE_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-[#1A5F6E]"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="/partners/"
          className="rounded-full bg-[#1A5F6E] px-5 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#154b57]"
        >
          Partner Program
        </a>
      </div>
    </header>
  );
}

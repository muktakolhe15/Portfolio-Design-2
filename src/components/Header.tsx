import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { MonogramCrest } from './MonogramCrest';

interface HeaderProps {
  fullName: string;
  initials: string;
  onDownloadCv: () => void;
}

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Research', href: '#research' },
  { label: 'Publications', href: '#publications' },
  { label: 'Contact', href: '#contact' },
];

export function Header({ fullName, initials, onDownloadCv }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#E2DFD7] no-print">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-3 min-w-0 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded"
        >
          <MonogramCrest initials={initials} variant="dark" size="sm" />
          <span className="font-serif text-lg font-semibold text-[#0B1F3A] tracking-tight whitespace-nowrap truncate max-w-[200px] sm:max-w-[260px]">
            {fullName}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary Navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-normal text-[#334155] hover:text-[#0B1F3A] relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#C5A059] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onDownloadCv}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold tracking-wide text-[#FBF9F5] bg-[#0B1F3A] hover:bg-[#132D52] border border-[#C5A059]/60 rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
          >
            <Download className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
            <span>Download CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#0B1F3A] hover:bg-[#F5F2EB] rounded transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2DFD7] bg-[#FBF9F5] px-6 py-4">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-normal text-[#0B1F3A] border-b border-[#E2DFD7]/70 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onDownloadCv();
              }}
              className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-bold text-[#FBF9F5] bg-[#0B1F3A] rounded border border-[#C5A059]/60 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
              <span>Download CV</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

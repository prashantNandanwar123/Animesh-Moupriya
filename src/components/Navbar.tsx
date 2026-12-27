import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';
import { StyledName } from './StyledName';

export const Navbar: React.FC = () => {
  const { t, language } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: t.nav.story, href: '#story' },
    { label: t.nav.families, href: '#families' },
    { label: t.nav.events, href: '#events' },
    { label: t.nav.venue, href: '#venue' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-30 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#C5A15A]/30 bg-[#3D0E18]/94 shadow-[0_6px_28px_rgba(30,6,12,0.28)] backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#2A0911]/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:gap-6 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className={`shrink-0 whitespace-nowrap text-[#F1DFB0] transition-opacity hover:opacity-85 ${
            language === 'en' ? 'text-2xl sm:text-[28px]' : 'text-lg font-semibold sm:text-xl'
          }`}
          style={{ fontFamily: 'var(--font-couple)' }}
        >
          <StyledName name={t.couple.groomName} /> &amp;{' '}
          <StyledName name={t.couple.brideName} />
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-6 lg:flex"
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`shrink-0 border-b border-transparent pb-0.5 text-xs font-medium whitespace-nowrap text-[#FFF9EF]/88 transition-colors hover:border-[#C5A15A] hover:text-[#F1DFB0] ${
                language === 'en' ? 'tracking-[0.16em] uppercase' : 'tracking-[0.04em]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language switcher + primary RSVP action + mobile trigger */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <LanguageToggle variant="dark" className="hidden sm:inline-flex" />

          <a
            href="#rsvp"
            className={`hidden shrink-0 border border-[#C5A15A] bg-[#C5A15A]/15 px-4 py-2 text-xs font-medium whitespace-nowrap text-[#FFF9EF] transition-colors hover:bg-[#C5A15A] hover:text-[#2A0B12] md:inline-flex ${
              language === 'en' ? 'tracking-[0.16em] uppercase' : 'tracking-[0.04em]'
            }`}
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            {t.nav.rsvp}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#C5A15A]/45 text-[#F1DFB0] transition-colors hover:border-[#C5A15A] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="border-t border-[#C5A15A]/25 bg-[#3D0E18]/98 px-6 py-5 backdrop-blur-md lg:hidden"
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          <div className="mb-4 flex justify-start sm:hidden">
            <LanguageToggle variant="dark" />
          </div>
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`border-b border-[#C5A15A]/15 py-3 text-xs font-medium text-[#FFF9EF] transition-colors hover:text-[#E2C686] ${
                  language === 'en' ? 'tracking-[0.2em] uppercase' : 'tracking-[0.04em]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#rsvp"
              onClick={() => setMobileOpen(false)}
              className={`mt-4 inline-flex items-center justify-center border border-[#E2C686] bg-[#C5A15A] py-3 text-xs font-semibold text-[#2A0B12] ${
                language === 'en' ? 'tracking-[0.2em] uppercase' : 'tracking-[0.04em]'
              }`}
            >
              {t.nav.confirmRsvp}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

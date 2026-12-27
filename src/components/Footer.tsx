import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Heart, Share2 } from 'lucide-react';
import { buildWhatsAppShareUrl } from '../data/weddingData';
import { useLanguage } from '../context/LanguageContext';
import { AlpanaMandala, BrassDiya, LotusDivider } from './BengaliMotifs';
import { StyledName } from './StyledName';

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const isEnglish = language === 'en';
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="maroon-velvet relative overflow-hidden pt-20 pb-12 text-center text-[#FFF9EF] sm:pt-24">
      <AlpanaMandala className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 opacity-18 sm:h-[580px] sm:w-[580px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-8">
        <div className="flex justify-center">
          <BrassDiya />
        </div>

        <p
          className="mx-auto mt-6 max-w-2xl text-2xl leading-relaxed text-[#FFF9EF] italic sm:text-3xl"
          style={{ fontFamily: 'var(--font-cormorant)' }}
        >
          “{t.footer.closingMessage}”
        </p>

        <LotusDivider tone="gold" className="my-7" />

        <h2
          className={`gold-shimmer-text flex flex-wrap items-center justify-center gap-3 text-[clamp(2.35rem,5.8vw,3.75rem)] font-normal ${
            isEnglish ? '' : 'font-semibold'
          }`}
          style={{ fontFamily: 'var(--font-couple)' }}
        >
          <StyledName name={t.couple.groomName} />
          <Heart
            className="inline h-6 w-6 shrink-0 fill-[#C5A15A] text-[#E2C686] sm:h-8 sm:w-8"
            aria-label="and"
          />
          <StyledName name={t.couple.brideName} />
        </h2>

        <p
          className="mt-4 text-lg tracking-wide text-[#E8D8B5]"
          style={{ fontFamily: 'var(--font-cormorant)' }}
        >
          {t.footer.closingSignoff}
        </p>

        <p
          className={`mt-2 text-xs font-medium text-[#E2C686] sm:text-sm ${
            isEnglish ? 'tracking-[0.28em] uppercase' : ''
          }`}
          style={{ fontFamily: 'var(--font-cinzel)' }}
        >
          {t.dates.weddingDateDisplay}
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href={buildWhatsAppShareUrl(t.rsvp.whatsappShareText)}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 border border-[#E2C686] bg-[#C5A15A]/15 px-6 py-3 text-xs font-medium whitespace-nowrap text-[#FFF9EF] transition-colors hover:bg-[#C5A15A] hover:text-[#2A0B12] ${
              isEnglish ? 'tracking-[0.2em] uppercase' : ''
            }`}
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.rsvp.shareButton}</span>
          </a>
        </div>

        <div className="mt-14 border-t border-[#C5A15A]/25 pt-7">
          <p
            className={`text-xs text-[#E8D8B5]/85 ${
              isEnglish ? 'tracking-[0.18em] uppercase' : ''
            }`}
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            {t.footer.credit}
          </p>
          <div
            className={`mt-3 flex items-center justify-center gap-5 text-[11px] text-[#E8D8B5]/65 ${
              isEnglish ? 'tracking-[0.14em] uppercase' : ''
            }`}
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            <a href="#top" className="transition-colors hover:text-[#E2C686]">
              {t.footer.navInvitation}
            </a>
            <span aria-hidden="true">·</span>
            <a href="#events" className="transition-colors hover:text-[#E2C686]">
              {t.footer.navCelebrations}
            </a>
            <span aria-hidden="true">·</span>
            <Link to="/admin" className="transition-colors hover:text-[#E2C686]">
              {t.footer.navManageRsvps}
            </Link>
          </div>
        </div>
      </div>

      {showTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={t.footer.backToTop}
          title={t.footer.backToTop}
          className="fixed bottom-5 left-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A15A]/70 bg-[#3D0E18]/92 text-[#F1DFB0] shadow-lg backdrop-blur-md transition-colors hover:bg-[#641D2B] sm:bottom-6 sm:left-6"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </footer>
  );
};

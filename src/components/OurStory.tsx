import React from 'react';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { useLanguage } from '../context/LanguageContext';
import {
  AlpanaCorner,
  AlpanaMandala,
  BrassDiya,
  LotusDivider,
} from './BengaliMotifs';
import { StyledName } from './StyledName';

export const OurStory: React.FC = () => {
  const { t, language } = useLanguage();
  const isEnglish = language === 'en';

  const groomParents = `${t.families.groomMembers[0]?.name ?? ''} & ${t.families.groomMembers[1]?.name ?? ''}`;
  const brideParents = `${t.families.brideMembers[0]?.name ?? ''} & ${t.families.brideMembers[1]?.name ?? ''}`;

  return (
    <section
      id="story"
      className="paper-texture relative overflow-hidden border-y border-[#C5A15A]/30 py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle antique-gold top accent hairline transitioning smoothly from the dark hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(197,161,90,0.65) 50%, transparent 100%)',
        }}
      />

      {/* Faint rotating Bengali alpana mandala behind the union diptych */}
      <AlpanaMandala className="animate-slow-spin pointer-events-none absolute top-[54%] left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 opacity-[0.14] sm:h-[640px] sm:w-[640px] lg:h-[740px] lg:w-[740px]" />

      {/* Quiet corner alpana flourishes framing the editorial canvas */}
      <AlpanaCorner
        position="tl"
        className="absolute top-4 left-4 hidden h-14 w-14 opacity-50 md:block lg:top-7 lg:left-7"
      />
      <AlpanaCorner
        position="tr"
        className="absolute top-4 right-4 hidden h-14 w-14 opacity-50 md:block lg:top-7 lg:right-7"
      />
      <AlpanaCorner
        position="bl"
        className="absolute bottom-4 left-4 hidden h-14 w-14 opacity-50 md:block lg:bottom-7 lg:left-7"
      />
      <AlpanaCorner
        position="br"
        className="absolute right-4 bottom-4 hidden h-14 w-14 opacity-50 md:block lg:right-7 lg:bottom-7"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#C5A15A]" aria-hidden="true" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#8B1728]" aria-hidden="true" />
            <p
              className={`text-xs font-medium text-[#8B1728] ${
                isEnglish ? 'tracking-[0.28em] uppercase' : 'tracking-[0.06em]'
              }`}
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {t.story.kicker}
            </p>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#8B1728]" aria-hidden="true" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C5A15A]" aria-hidden="true" />
          </div>

          <h2
            className="reveal-section mt-3.5 text-[clamp(2.1rem,4.6vw,3.35rem)] font-medium text-[#641D2B] text-balance"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {t.story.heading}
          </h2>

          <LotusDivider tone="maroon" className="my-5" />

          <p
            className="mx-auto max-w-xl text-lg leading-relaxed text-[#4A252C] italic sm:text-[1.32rem]"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            {t.story.intro}
          </p>
        </div>

        {/* Grand Royal Diptych: Groom Arch · Union Seal Medallion · Bride Arch */}
        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 items-center gap-10 md:mt-20 md:grid-cols-[1fr_auto_1fr] md:gap-6 lg:gap-10">
          {/* LEFT: Groom Heirloom Temple-Arch Portrait */}
          <motion.figure
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="reveal-section group relative mx-auto w-full max-w-[340px]"
          >
            {/* Outer floating fine hairline arch mat */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 rounded-t-full border border-[#C5A15A]/40 transition-colors duration-500 group-hover:border-[#8B1728]/50"
            />
            {/* Top crown diamond finial */}
            <div
              aria-hidden="true"
              className="absolute -top-4 left-1/2 z-20 -translate-x-1/2"
            >
              <span className="block h-2.5 w-2.5 rotate-45 border border-[#C5A15A] bg-[#641D2B] shadow-sm" />
            </div>

            <div className="relative overflow-hidden rounded-t-full border border-[#C5A15A]/85 bg-gradient-to-b from-[#FCF7EC] to-[#F3E6CE] p-2.5 shadow-[0_24px_56px_rgba(100,29,43,0.14)] sm:p-3">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full border border-[#C5A15A]/35 bg-[#3D0E18]">
                <img
                  src={weddingData.couple.groomPhoto}
                  alt={t.couple.groomName}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* Soft bottom vignette grounding image inside arch */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#2E0912]/35 to-transparent"
                />
              </div>

              <figcaption className="relative px-4 pt-5 pb-4 text-center">
                <span
                  aria-hidden="true"
                  className="mx-auto mb-3 block h-px w-16 bg-gradient-to-r from-transparent via-[#C5A15A] to-transparent"
                />
                <p
                  className={`text-[10.5px] font-semibold text-[#8B1728] ${
                    isEnglish ? 'tracking-[0.26em] uppercase' : 'tracking-[0.05em]'
                  }`}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {t.story.theGroom}
                </p>
                <p
                  className={`mt-1 text-[#641D2B] ${
                    isEnglish ? 'text-[2.65rem] leading-[1.1]' : 'text-3xl font-semibold'
                  }`}
                  style={{ fontFamily: 'var(--font-couple)' }}
                >
                  <StyledName name={t.couple.groomName} />
                </p>
                <p
                  className="mt-1.5 text-[15px] text-[#5B3139] italic"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  {groomParents}
                </p>
              </figcaption>
            </div>
          </motion.figure>

          {/* CENTER: Ornamental Union Seal Medallion & Golden Thread */}
          <div className="reveal-section relative flex flex-row items-center justify-center gap-4 md:flex-col md:gap-0">
            {/* Thread line top / left */}
            <span
              aria-hidden="true"
              className="h-px w-14 bg-gradient-to-r from-transparent to-[#C5A15A] md:h-24 md:w-px md:bg-gradient-to-b"
            />

            <div className="relative flex flex-col items-center">
              {/* Outer delicate dashed ring */}
              <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-dashed border-[#C5A15A]/75 p-1.5 sm:h-28 sm:w-28">
                {/* Inner royal maroon medallion */}
                <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-[#E2C686] bg-gradient-to-b from-[#6F1929] via-[#541320] to-[#3D0D17] shadow-[0_14px_34px_rgba(100,29,43,0.28)]">
                  <span
                    className={`gold-shimmer-text leading-none ${
                      isEnglish ? 'text-[1.75rem] sm:text-[2rem]' : 'text-xl font-semibold'
                    }`}
                    style={{ fontFamily: 'var(--font-couple)' }}
                  >
                    <StyledName name={t.couple.groomName.charAt(0)} />
                    <span
                      className="mx-0.5 align-middle text-xs text-[#E2C686]"
                      style={{ fontFamily: 'var(--font-cinzel)' }}
                    >
                      &amp;
                    </span>
                    <StyledName name={t.couple.brideName.charAt(0)} />
                  </span>
                </div>

                {/* Four tiny cardinal diamond studs */}
                <span
                  aria-hidden="true"
                  className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-[#C5A15A]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-[#C5A15A]"
                />
              </div>

              <span
                className={`mt-3 hidden whitespace-nowrap text-[10px] font-medium text-[#8B1728] md:block ${
                  isEnglish ? 'tracking-[0.22em] uppercase' : ''
                }`}
                style={{ fontFamily: 'var(--font-cinzel)' }}
              >
                {t.dates.weddingDateDisplay}
              </span>
            </div>

            {/* Thread line bottom / right */}
            <span
              aria-hidden="true"
              className="h-px w-14 bg-gradient-to-l from-transparent to-[#C5A15A] md:mt-3 md:h-24 md:w-px md:bg-gradient-to-t"
            />
          </div>

          {/* RIGHT: Bride Heirloom Temple-Arch Portrait */}
          <motion.figure
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="reveal-section group relative mx-auto w-full max-w-[340px]"
          >
            {/* Outer floating fine hairline arch mat */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2.5 rounded-t-full border border-[#C5A15A]/40 transition-colors duration-500 group-hover:border-[#8B1728]/50"
            />
            {/* Top crown diamond finial */}
            <div
              aria-hidden="true"
              className="absolute -top-4 left-1/2 z-20 -translate-x-1/2"
            >
              <span className="block h-2.5 w-2.5 rotate-45 border border-[#C5A15A] bg-[#641D2B] shadow-sm" />
            </div>

            <div className="relative overflow-hidden rounded-t-full border border-[#C5A15A]/85 bg-gradient-to-b from-[#FCF7EC] to-[#F3E6CE] p-2.5 shadow-[0_24px_56px_rgba(100,29,43,0.14)] sm:p-3">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full border border-[#C5A15A]/35 bg-[#3D0E18]">
                <img
                  src={weddingData.couple.bridePhoto}
                  alt={t.couple.brideName}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {/* Soft bottom vignette grounding image inside arch */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#2E0912]/35 to-transparent"
                />
              </div>

              <figcaption className="relative px-4 pt-5 pb-4 text-center">
                <span
                  aria-hidden="true"
                  className="mx-auto mb-3 block h-px w-16 bg-gradient-to-r from-transparent via-[#C5A15A] to-transparent"
                />
                <p
                  className={`text-[10.5px] font-semibold text-[#8B1728] ${
                    isEnglish ? 'tracking-[0.26em] uppercase' : 'tracking-[0.05em]'
                  }`}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {t.story.theBride}
                </p>
                <p
                  className={`mt-1 text-[#641D2B] ${
                    isEnglish ? 'text-[2.65rem] leading-[1.1]' : 'text-3xl font-semibold'
                  }`}
                  style={{ fontFamily: 'var(--font-couple)' }}
                >
                  <StyledName name={t.couple.brideName} />
                </p>
                <p
                  className="mt-1.5 text-[15px] text-[#5B3139] italic"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  {brideParents}
                </p>
              </figcaption>
            </div>
          </motion.figure>
        </div>

        {/* Closing Auspicious Royal Inscription Plaque */}
        <div className="reveal-section mx-auto mt-14 flex max-w-2xl flex-col items-center border-y border-[#C5A15A]/55 bg-[#FCF6EA]/80 px-5 py-4 text-center backdrop-blur-[2px] sm:mt-16 sm:flex-row sm:justify-center sm:gap-5 sm:px-8">
          <BrassDiya className="hidden h-6 w-7 shrink-0 opacity-90 sm:block" />
          <p
            className={`text-xs font-medium text-[#641D2B] sm:text-sm ${
              isEnglish ? 'tracking-[0.2em] uppercase' : 'tracking-[0.05em]'
            }`}
            style={{ fontFamily: 'var(--font-cinzel)' }}
          >
            {t.dates.weddingDayName} · {t.dates.weddingDateDisplay}
            <span className="mx-2.5 text-[#C5A15A]" aria-hidden="true">
              ✦
            </span>
            {t.venue.cards['wedding-venue'].lines[0]?.replace(/,$/, '')}
          </p>
          <BrassDiya className="hidden h-6 w-7 shrink-0 opacity-90 sm:block" />
        </div>
      </div>
    </section>
  );
};

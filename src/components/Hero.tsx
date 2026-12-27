import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Sparkles } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { useLanguage } from '../context/LanguageContext';
import { useCountdown } from '../hooks/useCountdown';
import {
  AlpanaCorner,
  AlpanaMandala,
  BrassDiya,
  HangingBell,
  LotusDivider,
} from './BengaliMotifs';
import { FloatingAtmosphere } from './FloatingAtmosphere';
import { StyledName } from './StyledName';

export const Hero: React.FC = () => {
  const { t, language } = useLanguage();
  const countdown = useCountdown(weddingData.dates.weddingIsoTarget);
  const isEnglish = language === 'en';

  const units = [
    { label: t.countdown.days, value: String(countdown.days).padStart(2, '0') },
    { label: t.countdown.hours, value: String(countdown.hours).padStart(2, '0') },
    { label: t.countdown.minutes, value: String(countdown.minutes).padStart(2, '0') },
    { label: t.countdown.seconds, value: String(countdown.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="top"
      className="relative flex min-h-dvh w-full items-center overflow-hidden bg-[#27070F] pt-20 pb-12 sm:pt-24 lg:h-dvh lg:min-h-[620px] lg:pt-20 lg:pb-10"
    >
      {/* Background Royal Mandap with subtle cinematic breathing motion */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          initial={{ scale: 1.07, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          src={weddingData.assets.heroMandap}
          alt="Royal Bengali wedding mandap draped in deep maroon silk, gold brocade, marigolds, and glowing earthen diyas"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />

        {/* Directional velvet vignette for crisp headline contrast on left */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(108deg, rgba(35,6,14,0.88) 0%, rgba(49,10,20,0.74) 44%, rgba(42,8,17,0.5) 74%, rgba(30,5,12,0.78) 100%)',
          }}
        />
        {/* Vertical cinematic fade anchoring top nav & bottom transition */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(28,5,11,0.68) 0%, rgba(28,5,11,0) 24%, rgba(28,5,11,0) 76%, rgba(32,6,13,0.9) 100%)',
          }}
        />
        {/* Warm golden sanctuary halo behind the top-right couple portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[12%] right-[-4%] hidden h-[560px] w-[560px] rounded-full opacity-55 blur-3xl lg:block"
          style={{
            background:
              'radial-gradient(circle, rgba(241,213,142,0.34) 0%, rgba(197,161,90,0.14) 48%, rgba(39,7,15,0) 75%)',
          }}
        />
      </div>

      {/* Subtle floating petals & gold dust */}
      <FloatingAtmosphere mode="both" intensity="subtle" />

      {/* Delicate corner alpana flourishes framing the full-screen hero canvas */}
      <AlpanaCorner
        position="bl"
        className="absolute bottom-4 left-5 z-10 hidden h-12 w-12 opacity-45 lg:block xl:h-14 xl:w-14"
      />
      <AlpanaCorner
        position="br"
        className="absolute right-5 bottom-4 z-10 hidden h-12 w-12 opacity-45 lg:block xl:h-14 xl:w-14"
      />

      {/* Graceful hanging golden temple bells along outer desktop edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-0 left-0 z-10 hidden justify-between px-6 xl:flex"
      >
        <div className="flex gap-7">
          <HangingBell cordLength={42} className="animate-bell-sway opacity-60" />
          <HangingBell cordLength={74} className="animate-bell-sway-delayed opacity-40" />
        </div>
        <div className="flex gap-7">
          <HangingBell cordLength={52} className="animate-bell-sway opacity-45" />
        </div>
      </div>

      {/* Main Full-Screen Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-9 px-5 sm:px-10 lg:h-full lg:grid-cols-[1.12fr_auto] lg:gap-12 lg:px-14 xl:gap-20">
        {/* Left Column: Royal Invitation Typography, Date Plaque, Countdown & Actions */}
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Auspicious Kicker Ribbon */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-gradient-to-r from-transparent to-[#E2C686]" aria-hidden="true" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#E2C686]" aria-hidden="true" />
            <p
              className={`text-[11px] font-medium text-[#F5E4BA] sm:text-xs ${
                isEnglish ? 'tracking-[0.28em] uppercase' : 'tracking-[0.06em]'
              }`}
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {t.hero.kicker}
            </p>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#E2C686] lg:hidden" aria-hidden="true" />
            <span
              className="h-px w-8 bg-gradient-to-l from-transparent to-[#E2C686] lg:hidden"
              aria-hidden="true"
            />
          </motion.div>

          <LotusDivider tone="gold" className="my-3 lg:my-3.5 lg:justify-start" />

          {/* Monumental Shimmering Couple Names */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className={`gold-shimmer-text leading-[1.1] drop-shadow-[0_6px_30px_rgba(20,3,8,0.68)] ${
              isEnglish
                ? 'text-[clamp(3.15rem,7.2vw,6.2rem)] font-normal'
                : 'text-[clamp(2.45rem,6vw,4.6rem)] font-semibold'
            }`}
            style={{ fontFamily: 'var(--font-couple)' }}
          >
            <StyledName name={t.couple.groomName} />
            <span
              className="mx-2 inline-block align-middle text-[clamp(1.65rem,3.4vw,2.75rem)] text-[#E8CF93] opacity-95 sm:mx-3"
              style={{ fontFamily: 'var(--font-cinzel)' }}
            >
              &amp;
            </span>
            <StyledName name={t.couple.brideName} />
          </motion.h1>

          {/* Invitation Line */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="mt-3 max-w-2xl text-lg leading-relaxed text-[#FFF9EF]/90 italic sm:text-[1.4rem] lg:mt-4"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            {t.hero.invitation}
          </motion.p>

          {/* Ornate Double-Border Wedding Date Plaque with flanking Diyas */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.4 }}
            className="relative mt-5 flex items-center gap-3 border-y border-[#C5A15A]/60 bg-[#3B0C17]/40 px-4 py-2.5 backdrop-blur-[2px] sm:gap-5 sm:px-7 lg:mt-6"
          >
            <BrassDiya className="h-6 w-7 shrink-0 opacity-95 sm:h-7 sm:w-8" />
            <div className="text-center lg:text-left">
              <p
                className={`text-[10px] font-medium text-[#E8CF93] sm:text-[11px] ${
                  isEnglish ? 'tracking-[0.28em] uppercase' : 'tracking-[0.06em]'
                }`}
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                {t.hero.weddingDay}
              </p>
              <p
                className={`mt-0.5 text-base font-medium text-[#FFF9EF] sm:text-xl ${
                  isEnglish ? 'tracking-[0.18em] uppercase' : 'tracking-[0.04em]'
                }`}
                style={{ fontFamily: 'var(--font-cinzel)' }}
              >
                {t.dates.weddingDayName} · {t.dates.weddingDateDisplay}
              </p>
            </div>
            <BrassDiya className="h-6 w-7 shrink-0 opacity-95 sm:h-7 sm:w-8" />
          </motion.div>

          {/* Refined Glassmorphic Countdown Ribbon */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5 }}
            className="mt-5 w-full max-w-[460px] lg:mt-6"
          >
            {countdown.isComplete ? (
              <p
                className="text-xl tracking-wide text-[#F5E4BA]"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                {t.countdown.completeTitle}
              </p>
            ) : (
              <div className="relative border border-[#C5A15A]/55 bg-gradient-to-b from-[#450F1D]/78 to-[#2B0811]/82 p-1 shadow-[0_14px_38px_rgba(12,2,6,0.45)] backdrop-blur-md">
                <div className="grid grid-cols-4 divide-x divide-[#C5A15A]/30 border border-[#C5A15A]/22">
                  {units.map((u) => (
                    <div key={u.label} className="px-2 py-2.5 text-center sm:px-4 sm:py-3">
                      <span
                        className="gold-shimmer-text block text-xl font-semibold tabular-nums sm:text-[1.9rem]"
                        style={{ fontFamily: 'var(--font-cinzel)' }}
                      >
                        {u.value}
                      </span>
                      <span
                        className={`mt-0.5 block text-[10px] font-medium text-[#E8D8B5]/88 sm:text-[11px] ${
                          isEnglish ? 'tracking-[0.16em] uppercase' : ''
                        }`}
                        style={{ fontFamily: 'var(--font-poppins)' }}
                      >
                        {u.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>

          {/* Dual Royal Call-to-Action Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3.5 lg:mt-7 lg:justify-start"
          >
            <a
              href="#events"
              className={`group inline-flex items-center gap-2 border border-[#F1DFB0] bg-gradient-to-r from-[#A67E32] via-[#E4C276] to-[#A67E32] px-7 py-3 text-xs font-semibold whitespace-nowrap text-[#2A0B12] shadow-[0_10px_32px_rgba(197,161,90,0.34)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:py-3.5 ${
                isEnglish ? 'tracking-[0.22em] uppercase' : 'tracking-[0.06em]'
              }`}
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              <Sparkles
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12"
                aria-hidden="true"
              />
              <span>{t.hero.viewCelebration}</span>
            </a>

            <a
              href="#rsvp"
              className={`inline-flex items-center justify-center border border-[#C5A15A]/75 bg-[#3B0C17]/55 px-7 py-3 text-xs font-medium whitespace-nowrap text-[#F5E4BA] backdrop-blur-sm transition-all duration-300 hover:border-[#F1DFB0] hover:bg-[#641D2B]/80 hover:text-[#FFF9EF] sm:py-3.5 ${
                isEnglish ? 'tracking-[0.22em] uppercase' : 'tracking-[0.06em]'
              }`}
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {t.nav.confirmRsvp}
            </a>
          </motion.div>
        </div>

        {/* Top Right Column: Heirloom Double-Matted Couple Sunset Portrait Frame — dynamically scaled to fit full screen */}
        <motion.figure
          initial={{ opacity: 0, y: 22, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="group relative mx-auto w-[250px] sm:w-[290px] lg:mx-0 lg:w-auto"
        >
          {/* Rotating antique-gold mandala halo behind the portrait */}
          <AlpanaMandala className="animate-slow-spin pointer-events-none absolute top-1/2 left-1/2 -z-10 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 opacity-30 sm:h-[430px] sm:w-[430px] lg:h-[500px] lg:w-[500px]" />

          {/* Outer floating fine gold hairline mat */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2.5 border border-[#C5A15A]/38 transition-colors duration-500 group-hover:border-[#E2C686]/65"
          />

          {/* Top center diamond finial jewel */}
          <div
            aria-hidden="true"
            className="absolute -top-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5"
          >
            <span className="h-1 w-1 rotate-45 bg-[#C5A15A]" />
            <span className="h-2.5 w-2.5 rotate-45 border border-[#F1DFB0] bg-[#641D2B] shadow-[0_0_10px_rgba(241,223,176,0.5)]" />
            <span className="h-1 w-1 rotate-45 bg-[#C5A15A]" />
          </div>

          {/* Inner velvet gold-framed museum mat */}
          <div className="relative overflow-hidden border border-[#E2C686]/80 bg-gradient-to-b from-[#49111F]/95 to-[#2D0912]/95 p-2 shadow-[0_30px_80px_rgba(8,1,4,0.72)] backdrop-blur-sm sm:p-2.5">
            <AlpanaCorner
              position="tl"
              className="absolute top-1 left-1 z-10 h-8 w-8 opacity-90"
            />
            <AlpanaCorner
              position="tr"
              className="absolute top-1 right-1 z-10 h-8 w-8 opacity-90"
            />
            <AlpanaCorner
              position="bl"
              className="absolute bottom-1 left-1 z-10 h-8 w-8 opacity-90"
            />
            <AlpanaCorner
              position="br"
              className="absolute right-1 bottom-1 z-10 h-8 w-8 opacity-90"
            />

            {/* Full 9:16 portrait — zero cropping, viewport-safe height on desktop */}
            <div className="aspect-[9/16] w-full overflow-hidden border border-[#C5A15A]/30 bg-[#23060E] lg:h-[clamp(370px,calc(100dvh-190px),610px)] lg:w-auto">
              <img
                src={weddingData.couple.couplePhoto}
                alt={`${t.couple.groomName} & ${t.couple.brideName}`}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
              />
            </div>

            {/* Quiet heirloom monogram & date strip below photo (no overlay on faces) */}
            <figcaption className="flex items-center justify-between gap-2 px-2 pt-2.5 pb-1">
              <span
                className="gold-shimmer-text text-lg leading-none"
                style={{ fontFamily: 'var(--font-couple)' }}
              >
                <StyledName name={weddingData.couple.groomName[0]} /> &amp;{' '}
                <StyledName name={weddingData.couple.brideName[0]} />
              </span>
              <span
                className={`text-[9.5px] font-medium text-[#E8D8B5]/85 ${
                  isEnglish ? 'tracking-[0.2em] uppercase' : ''
                }`}
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                {t.dates.weddingDateDisplay}
              </span>
            </figcaption>
          </div>
        </motion.figure>
      </div>

      {/* Subtle Scroll Cue */}
      <a
        href="#story"
        aria-label={t.hero.scrollAria}
        className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-0.5 text-[#E2C686]/80 transition-colors hover:text-[#FFF9EF]"
      >
        <span className="h-4 w-px bg-gradient-to-b from-transparent to-[#E2C686]/70" aria-hidden="true" />
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
};

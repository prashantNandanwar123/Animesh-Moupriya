import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MailOpen, Volume2, VolumeX } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import { useLanguage } from '../context/LanguageContext';
import {
  AlpanaCorner,
  AlpanaMandala,
  BrassDiya,
  EvilEyeCharm,
  HangingBell,
  LotusDivider,
  MandapSilhouette,
} from './BengaliMotifs';
import { FloatingAtmosphere } from './FloatingAtmosphere';
import { LanguageToggle } from './LanguageToggle';
import { StyledName } from './StyledName';

interface InvitationIntroProps {
  isOpen: boolean;
  onOpen: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export const InvitationIntro: React.FC<InvitationIntroProps> = ({
  isOpen,
  onOpen,
  isMusicPlaying,
  onToggleMusic,
}) => {
  const { t, language } = useLanguage();
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 950);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="invitation-intro-ganesh"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex h-dvh w-screen flex-col items-center justify-center overflow-hidden bg-[#2E0912] px-4 pt-12 pb-3 text-center sm:pt-14 sm:pb-4"
        >
          {/* Dual Royal Maroon Curtain Doors that part on open */}
          <motion.div
            aria-hidden="true"
            initial={{ x: '0%' }}
            animate={isOpening ? { x: '-102%' } : { x: '0%' }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            className="maroon-velvet pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-[#C5A15A]/45 shadow-[inset_-24px_0_60px_rgba(20,4,8,0.55)]"
          />
          <motion.div
            aria-hidden="true"
            initial={{ x: '0%' }}
            animate={isOpening ? { x: '102%' } : { x: '0%' }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            className="maroon-velvet pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-[#C5A15A]/45 shadow-[inset_24px_0_60px_rgba(20,4,8,0.55)]"
          />

          {/* Radiant golden sanctuary halo behind Ganesh card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 sm:h-[680px] sm:w-[680px]"
            style={{
              background:
                'radial-gradient(circle, rgba(226,198,134,0.28) 0%, rgba(197,161,90,0.12) 38%, rgba(46,9,18,0) 70%)',
            }}
          />

          {/* Subtle golden particles */}
          <FloatingAtmosphere mode="gold" intensity="rich" />

          {/* Corner alpana flourishes */}
          <AlpanaCorner
            position="tl"
            className="absolute top-3 left-3 h-9 w-9 opacity-65 sm:top-5 sm:left-5 sm:h-14 sm:w-14"
          />
          <AlpanaCorner
            position="tr"
            className="absolute top-3 right-3 h-9 w-9 opacity-65 sm:top-5 sm:right-5 sm:h-14 sm:w-14"
          />
          <AlpanaCorner
            position="bl"
            className="absolute bottom-3 left-3 h-9 w-9 opacity-65 sm:bottom-5 sm:left-5 sm:h-14 sm:w-14"
          />
          <AlpanaCorner
            position="br"
            className="absolute right-3 bottom-3 h-9 w-9 opacity-65 sm:right-5 sm:bottom-5 sm:h-14 sm:w-14"
          />

          {/* Swaying antique-gold hanging temple bells */}
          <div className="pointer-events-none absolute top-0 right-0 left-0 flex justify-between px-3 sm:px-14 md:px-24">
            <div className="flex gap-3 sm:gap-8">
              <HangingBell cordLength={42} className="animate-bell-sway opacity-85" />
              <HangingBell
                cordLength={70}
                className="hidden animate-bell-sway-delayed opacity-70 sm:block"
              />
            </div>
            <div className="flex gap-3 sm:gap-8">
              <HangingBell
                cordLength={70}
                className="hidden animate-bell-sway opacity-70 sm:block"
              />
              <HangingBell cordLength={42} className="animate-bell-sway-delayed opacity-85" />
            </div>
          </div>

          {/* Faint rotating mandala behind the arch */}
          <AlpanaMandala className="animate-slow-spin pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 opacity-25 sm:h-[560px] sm:w-[560px]" />

          {/* Grounded temple mandap silhouette */}
          <MandapSilhouette className="pointer-events-none absolute bottom-0 left-1/2 w-full max-w-4xl -translate-x-1/2 opacity-55" />

          {/* Top Controls: Language Switcher & Music Toggle */}
          <div className="absolute top-3 right-3 left-3 z-20 flex items-center justify-between gap-2 sm:top-5 sm:right-7 sm:left-7">
            <LanguageToggle variant="dark" />

            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={isMusicPlaying ? t.music.pauseLabel : t.music.playLabel}
              className="inline-flex items-center gap-1.5 border border-[#C5A15A]/55 bg-[#3D0E18]/80 px-3 py-1.5 text-[11px] font-medium tracking-wider text-[#E8D8B5] backdrop-blur-sm transition-colors hover:border-[#E2C686] hover:text-[#FFF9EF]"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {isMusicPlaying ? (
                <Volume2 className="h-3.5 w-3.5 text-[#E2C686]" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5 text-[#C5A15A]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isMusicPlaying ? t.music.soundOn : t.music.soundOff}
              </span>
            </button>
          </div>

          {/* Royal Lord Ganesh Temple-Arch Invitation Card — sized to fit cleanly without scrolling */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={
              isOpening
                ? { opacity: 0, y: -20, scale: 1.03 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[390px] sm:max-w-[430px]"
          >
            {/* Outer gold hairline temple arch */}
            <div className="relative rounded-t-[150px] border border-[#C5A15A]/65 bg-gradient-to-b from-[#4F1321]/95 via-[#430E1A]/95 to-[#360B15]/96 px-5 pt-5 pb-5 shadow-[0_28px_80px_rgba(14,2,6,0.75)] backdrop-blur-sm sm:rounded-t-[176px] sm:px-8 sm:pt-6 sm:pb-6">
              {/* Inner decorative inset arch line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 rounded-t-[142px] border border-[#C5A15A]/30 sm:rounded-t-[168px]"
              />

              <div className="relative z-10 flex flex-col items-center">
                {/* Bespoke Lord Ganesh Emblem flanked by Brass Diyas */}
                <div className="flex items-end justify-center gap-3 sm:gap-4">
                  <BrassDiya className="mb-2 h-6 w-6 opacity-95 sm:mb-3 sm:h-7 sm:w-8" />

                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#E2C686]/80 bg-[#3B0C17] p-1 shadow-[0_0_34px_rgba(226,198,134,0.32)] sm:h-24 sm:w-24 md:h-28 md:w-28">
                    <img
                      src={weddingData.assets.ganeshEmblem}
                      alt="Lord Ganesha auspicious wedding emblem"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-full object-cover object-center"
                    />
                  </div>

                  <BrassDiya className="mb-2 h-6 w-6 opacity-95 sm:mb-3 sm:h-7 sm:w-8" />
                </div>

                {/* Auspicious Shree Ganeshaya Namah invocation */}
                <p
                  className={`gold-shimmer-text mt-2.5 text-xs font-semibold sm:mt-3 sm:text-sm ${
                    language === 'en' ? 'tracking-[0.2em] uppercase' : 'tracking-[0.06em]'
                  }`}
                  style={{ fontFamily: 'var(--font-cinzel)' }}
                >
                  {t.intro.invocation}
                </p>

                <p
                  className="mt-0.5 max-w-xs text-[10px] leading-snug text-[#E8D8B5]/80 sm:text-[11px]"
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {t.intro.blessingLine}
                </p>

                {/* Evil Eye protective medallion flanked by gold hairlines */}
                <div className="my-2 flex w-full items-center justify-center gap-2.5 sm:my-2.5">
                  <span
                    className="h-px max-w-[60px] flex-1"
                    style={{ background: 'linear-gradient(90deg, transparent, #C5A15A)' }}
                    aria-hidden="true"
                  />
                  <EvilEyeCharm className="h-7 w-7 shrink-0 drop-shadow-[0_2px_10px_rgba(11,53,112,0.55)]" />
                  <span
                    className="h-px max-w-[60px] flex-1"
                    style={{ background: 'linear-gradient(270deg, transparent, #C5A15A)' }}
                    aria-hidden="true"
                  />
                </div>

                <p
                  className={`text-[10px] font-medium text-[#E8D8B5] sm:text-[11px] ${
                    language === 'en' ? 'tracking-[0.24em] uppercase' : 'tracking-[0.05em]'
                  }`}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {t.intro.tagline}
                </p>

                {/* Animesh & Moupriya in stylish Alex Brush calligraphy */}
                <h1
                  className={`gold-shimmer-text mt-1.5 leading-[1.12] font-normal sm:mt-2 ${
                    language === 'en'
                      ? 'text-[2.25rem] sm:text-[2.7rem] md:text-[3rem]'
                      : 'text-2xl font-semibold sm:text-3xl md:text-4xl'
                  }`}
                  style={{ fontFamily: 'var(--font-couple)' }}
                >
                  <span className="block">
                    <StyledName name={t.couple.groomName} />
                  </span>
                  <span
                    className="my-0.5 block text-lg tracking-[0.2em] text-[#C5A15A] sm:text-xl"
                    style={{ fontFamily: 'var(--font-cinzel)' }}
                  >
                    &amp;
                  </span>
                  <span className="block">
                    <StyledName name={t.couple.brideName} />
                  </span>
                </h1>

                <LotusDivider tone="gold" className="my-2 sm:my-2.5" />

                <p
                  className={`text-[11px] font-medium text-[#F1DFB0] sm:text-xs ${
                    language === 'en' ? 'tracking-[0.26em] uppercase' : 'tracking-[0.06em]'
                  }`}
                  style={{ fontFamily: 'var(--font-cinzel)' }}
                >
                  {t.dates.weddingDayName} · {t.dates.weddingDateDisplay}
                </p>

                <button
                  type="button"
                  onClick={handleOpenClick}
                  className={`group mt-3.5 inline-flex w-full items-center justify-center gap-2 border border-[#E2C686] bg-gradient-to-r from-[#A67E32] via-[#E2C073] to-[#A67E32] px-6 py-2.5 text-[11px] font-semibold text-[#2A0B12] shadow-[0_8px_28px_rgba(197,161,90,0.34)] transition-all duration-300 hover:brightness-110 active:scale-[0.98] sm:mt-4 sm:w-auto sm:px-7 sm:py-3 sm:text-xs ${
                    language === 'en' ? 'tracking-[0.2em] uppercase' : 'tracking-[0.06em]'
                  }`}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  <MailOpen
                    className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap">{t.intro.openButton}</span>
                </button>

                <p
                  className="mt-2 text-[10px] tracking-wide text-[#E8D8B5]/65"
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {t.intro.hint}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

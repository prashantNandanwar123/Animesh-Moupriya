import React from 'react';
import { motion } from 'framer-motion';
import { weddingData, FamilyMember } from '../data/weddingData';
import { useLanguage } from '../context/LanguageContext';
import {
  AlpanaCorner,
  AlpanaMandala,
  BrassDiya,
  LotusDivider,
} from './BengaliMotifs';
import { StyledName } from './StyledName';

interface FamilyCardProps {
  heading: string;
  name: string;
  portrait: string;
  portraitAlt: string;
  members: FamilyMember[];
  isEnglish: boolean;
  accentTone: 'maroon' | 'crimson';
}

const FamilyCard: React.FC<FamilyCardProps> = ({
  heading,
  name,
  portrait,
  portraitAlt,
  members,
  isEnglish,
  accentTone,
}) => {
  const bannerGradient =
    accentTone === 'maroon'
      ? 'from-[#5A1525] via-[#47101D] to-[#340A14]'
      : 'from-[#6D1626] via-[#53111E] to-[#3A0B15]';

  return (
    <motion.article
      whileHover={{ y: -5 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="reveal-section group relative flex h-full flex-col"
    >
      {/* Outer detached fine antique-gold hairline mat */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 border border-[#C5A15A]/45 transition-colors duration-500 group-hover:border-[#8B1728]/55"
      />

      {/* Inner Ivory Parchment Folio */}
      <div className="relative flex h-full flex-col overflow-hidden border border-[#C5A15A]/80 bg-gradient-to-b from-[#FFFDF8] via-[#FCF6EA] to-[#F7EBD5] shadow-[0_24px_60px_rgba(100,29,43,0.12)]">
        {/* Top Royal Maroon Crown Banner */}
        <div
          className={`relative bg-gradient-to-b ${bannerGradient} px-6 pt-7 pb-14 text-center sm:px-8`}
        >
          <AlpanaCorner
            position="tl"
            className="absolute top-2 left-2 h-8 w-8 opacity-65"
          />
          <AlpanaCorner
            position="tr"
            className="absolute top-2 right-2 h-8 w-8 opacity-65"
          />

          <div className="inline-flex items-center justify-center gap-2.5">
            <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#E2C686]" aria-hidden="true" />
            <span className="h-1.5 w-1.5 rotate-45 bg-[#E2C686]" aria-hidden="true" />
            <p
              className={`gold-shimmer-text text-xs font-semibold ${
                isEnglish ? 'tracking-[0.26em] uppercase' : 'tracking-[0.06em]'
              }`}
              style={{ fontFamily: 'var(--font-cinzel)' }}
            >
              {heading}
            </p>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#E2C686]" aria-hidden="true" />
            <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#E2C686]" aria-hidden="true" />
          </div>

          {/* Subtle golden bottom rim along the maroon banner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-[#C5A15A]/40 via-[#F1DFB0] to-[#C5A15A]/40"
          />
        </div>

        {/* Overlapping Double-Ringed Portrait Medallion */}
        <div className="relative z-10 -mt-12 flex justify-center">
          <div className="relative rounded-full border border-dashed border-[#C5A15A]/80 bg-[#FCF6EA] p-1.5 shadow-[0_12px_30px_rgba(61,14,24,0.25)]">
            <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-[#E2C686] bg-[#3D0E18] sm:h-28 sm:w-28">
              <img
                src={portrait}
                alt={portraitAlt}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            {/* Cardinal diamond stud on portrait frame */}
            <span
              aria-hidden="true"
              className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border border-[#F1DFB0] bg-[#641D2B]"
            />
          </div>
        </div>

        {/* Body */}
        <div className="relative flex flex-1 flex-col px-6 pt-5 pb-9 text-center sm:px-9 sm:pb-10">
          <AlpanaCorner
            position="bl"
            className="absolute bottom-2.5 left-2.5 h-9 w-9 opacity-55"
          />
          <AlpanaCorner
            position="br"
            className="absolute right-2.5 bottom-2.5 h-9 w-9 opacity-55"
          />

          <h3
            className={`text-[#641D2B] ${
              isEnglish ? 'text-[2.85rem] leading-[1.1] sm:text-[3.2rem]' : 'text-3xl font-semibold sm:text-4xl'
            }`}
            style={{ fontFamily: 'var(--font-couple)' }}
          >
            <StyledName name={name} />
          </h3>

          <LotusDivider tone="maroon" className="my-4" />

          {/* Luxury Ledger Family Roster */}
          <dl className="mx-auto mt-1 flex w-full max-w-md flex-1 flex-col justify-center space-y-1.5 text-left">
            {members.map((member) => (
              <div
                key={`${member.relation}-${member.name}`}
                className="flex items-baseline gap-2.5 rounded-sm px-2.5 py-2.5 transition-colors duration-200 hover:bg-[#C5A15A]/12"
              >
                <span
                  aria-hidden="true"
                  className="mb-1 h-1.5 w-1.5 shrink-0 rotate-45 bg-[#C5A15A]"
                />
                <dt
                  className={`shrink-0 text-[10.5px] font-semibold text-[#8B1728] sm:text-[11px] ${
                    isEnglish ? 'tracking-[0.17em] uppercase' : ''
                  }`}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {member.relation}
                </dt>
                {/* Dotted golden leader rule bridging relation & name */}
                <span
                  aria-hidden="true"
                  className="mb-1 min-w-[16px] flex-1 border-b border-dotted border-[#C5A15A]/65"
                />
                <dd
                  className="shrink-0 text-right text-lg font-semibold text-[#2A1419] sm:text-[1.28rem]"
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  {member.name}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </motion.article>
  );
};

export const FamilySection: React.FC = () => {
  const { t, language } = useLanguage();
  const isEnglish = language === 'en';

  return (
    <section
      id="families"
      className="relative overflow-hidden border-y border-[#C5A15A]/40 bg-[#F3E6CE] py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle warm radial silk glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(255,249,239,0.75) 0%, rgba(243,230,206,0) 70%)',
        }}
      />

      {/* Faint rotating mandala watermark behind the two family folios */}
      <AlpanaMandala className="animate-slow-spin pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 opacity-[0.14] sm:h-[680px] sm:w-[680px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Editorial Header */}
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
              {t.families.kicker}
            </p>
            <span className="h-1.5 w-1.5 rotate-45 bg-[#8B1728]" aria-hidden="true" />
            <span className="h-px w-8 bg-gradient-to-l from-transparent to-[#C5A15A]" aria-hidden="true" />
          </div>

          <h2
            className="reveal-section mt-3.5 text-[clamp(2.1rem,4.6vw,3.35rem)] font-medium text-[#641D2B] text-balance"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {t.families.heading}
          </h2>

          <LotusDivider tone="gold" className="my-5" />

          <p
            className="mx-auto max-w-xl text-lg leading-relaxed text-[#4A252C] italic sm:text-[1.32rem]"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            {t.families.intro}
          </p>
        </div>

        {/* Two Heirloom Family Folios */}
        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 items-stretch gap-10 md:mt-16 md:grid-cols-2 lg:gap-14">
          <FamilyCard
            heading={t.families.groomHeading}
            name={t.couple.groomName}
            portrait={weddingData.families.groom.portrait}
            portraitAlt={t.couple.groomName}
            members={t.families.groomMembers}
            isEnglish={isEnglish}
            accentTone="maroon"
          />
          <FamilyCard
            heading={t.families.brideHeading}
            name={t.couple.brideName}
            portrait={weddingData.families.bride.portrait}
            portraitAlt={t.couple.brideName}
            members={t.families.brideMembers}
            isEnglish={isEnglish}
            accentTone="crimson"
          />
        </div>

        {/* Quiet Closing Ornament */}
        <div className="reveal-section mt-14 flex items-center justify-center gap-4 sm:gap-6">
          <BrassDiya className="h-6 w-7 opacity-85" />
          <LotusDivider tone="maroon" />
          <BrassDiya className="h-6 w-7 opacity-85" />
        </div>
      </div>
    </section>
  );
};

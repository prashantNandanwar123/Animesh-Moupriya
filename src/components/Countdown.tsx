import React from 'react';
import { weddingData } from '../data/weddingData';
import { useLanguage } from '../context/LanguageContext';
import { useCountdown } from '../hooks/useCountdown';
import { AlpanaMandala, BrassDiya, LotusDivider } from './BengaliMotifs';

export const Countdown: React.FC = () => {
  const { t, language } = useLanguage();
  const countdown = useCountdown(weddingData.dates.weddingIsoTarget);

  const items = [
    { label: t.countdown.days, value: String(countdown.days).padStart(2, '0') },
    { label: t.countdown.hours, value: String(countdown.hours).padStart(2, '0') },
    { label: t.countdown.minutes, value: String(countdown.minutes).padStart(2, '0') },
    { label: t.countdown.seconds, value: String(countdown.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      className="maroon-velvet relative overflow-hidden py-20 text-center sm:py-28"
    >
      <AlpanaMandala className="pointer-events-none absolute top-1/2 left-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 opacity-20 sm:h-[640px] sm:w-[640px]" />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex justify-center">
          <BrassDiya />
        </div>

        <p
          className={`mt-4 text-xs font-medium text-[#E2C686] ${
            language === 'en' ? 'tracking-[0.26em] uppercase' : 'tracking-[0.06em]'
          }`}
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          {t.countdown.saveTheDate} · {t.dates.weddingDateDisplay}
        </p>

        <h2
          className="reveal-section mt-3 text-[clamp(1.85rem,4vw,3rem)] font-medium text-[#FFF9EF] text-balance"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          {t.countdown.heading}
        </h2>

        <LotusDivider tone="gold" className="my-7" />

        {countdown.isComplete ? (
          <div className="mx-auto max-w-xl border border-[#C5A15A]/60 bg-[#3D0E18]/75 px-8 py-10">
            <p
              className="gold-shimmer-text text-3xl font-medium sm:text-4xl"
              style={{ fontFamily: 'var(--font-cinzel)' }}
            >
              {t.countdown.completeTitle}
            </p>
            <p
              className="mt-3 text-lg text-[#E8D8B5]"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              {t.countdown.completeSubtitle}
            </p>
          </div>
        ) : (
          <div className="mx-auto grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {items.map((item) => (
              <div
                key={item.label}
                className="relative border border-[#C5A15A]/50 bg-[#3D0E18]/70 px-4 py-7 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 sm:py-9"
              >
                <span
                  className="gold-shimmer-text block text-[clamp(2.5rem,5vw,3.75rem)] leading-none font-semibold tabular-nums"
                  style={{ fontFamily: 'var(--font-cinzel)' }}
                >
                  {item.value}
                </span>
                <span
                  className={`mt-3 block text-[11px] font-medium text-[#E8D8B5] ${
                    language === 'en' ? 'tracking-[0.24em] uppercase' : ''
                  }`}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <p
          className="mt-8 text-base tracking-wide text-[#E8D8B5]/90 sm:text-lg"
          style={{ fontFamily: 'var(--font-cormorant)' }}
        >
          {t.countdown.receptionNote}
        </p>
      </div>
    </section>
  );
};

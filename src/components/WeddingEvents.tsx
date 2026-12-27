import React from 'react';
import { weddingData } from '../data/weddingData';
import { useLanguage } from '../context/LanguageContext';
import { LotusDivider } from './BengaliMotifs';
import { EventCard } from './EventCard';

export const WeddingEvents: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section id="events" className="paper-texture relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className={`text-xs font-medium text-[#8B1728] ${
              language === 'en' ? 'tracking-[0.26em] uppercase' : 'tracking-[0.06em]'
            }`}
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            {t.events.kicker}
          </p>
          <h2
            className="reveal-section mt-3 text-[clamp(2rem,4.5vw,3.1rem)] font-medium text-[#641D2B] text-balance"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {t.events.heading}
          </h2>
          <LotusDivider tone="maroon" className="my-5" />
          <p
            className="text-lg leading-relaxed text-[#4A252C] sm:text-xl"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            {t.events.intro}
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 items-stretch gap-8 md:grid-cols-2 lg:gap-10">
          {weddingData.events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
};

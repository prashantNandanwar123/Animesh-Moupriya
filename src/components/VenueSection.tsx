import React, { useState } from 'react';
import { Check, Copy, MapPin, Navigation } from 'lucide-react';
import {
  buildGoogleMapsEmbedUrl,
  buildGoogleMapsSearchUrl,
  weddingData,
} from '../data/weddingData';
import { useLanguage } from '../context/LanguageContext';
import { LotusDivider } from './BengaliMotifs';

export const VenueSection: React.FC = () => {
  const { t, language } = useLanguage();
  const isEnglish = language === 'en';
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Ignore if clipboard unavailable
    }
  };

  return (
    <section
      id="venue"
      className="relative overflow-hidden border-y border-[#C5A15A]/35 bg-[#F6ECDA] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p
            className={`text-xs font-medium text-[#8B1728] ${
              isEnglish ? 'tracking-[0.26em] uppercase' : 'tracking-[0.06em]'
            }`}
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            {t.venue.kicker}
          </p>
          <h2
            className="reveal-section mt-3 text-[clamp(2rem,4.5vw,3.1rem)] font-medium text-[#641D2B] text-balance"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {t.venue.heading}
          </h2>
          <LotusDivider tone="gold" className="my-5" />
          <p
            className="text-lg leading-relaxed text-[#4A252C]"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            {t.venue.intro}
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          {weddingData.venues.map((venue) => {
            const cardCopy = t.venue.cards[venue.id as 'wedding-venue' | 'reception-venue'];
            const plainAddress = venue.lines.join(' ');
            const isCopied = copiedId === venue.id;

            return (
              <article
                key={venue.id}
                className="reveal-section flex h-full flex-col overflow-hidden border border-[#C5A15A]/55 bg-[#FFF9EF] shadow-[0_14px_38px_rgba(100,29,43,0.08)]"
              >
                <div className="relative h-64 w-full border-b border-[#C5A15A]/35 bg-[#E8D8B5]/40 sm:h-72">
                  <iframe
                    title={`${cardCopy.title} map`}
                    src={buildGoogleMapsEmbedUrl(venue.searchQuery)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                    allowFullScreen
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p
                    className={`text-[11px] font-medium text-[#9B7A37] ${
                      isEnglish ? 'tracking-[0.22em] uppercase' : ''
                    }`}
                    style={{ fontFamily: 'var(--font-poppins)' }}
                  >
                    {cardCopy.date}
                  </p>
                  <h3
                    className="mt-2 flex items-center gap-2 text-2xl font-medium text-[#641D2B] sm:text-3xl"
                    style={{ fontFamily: 'var(--font-playfair)' }}
                  >
                    <MapPin className="h-5 w-5 shrink-0 text-[#8B1728]" aria-hidden="true" />
                    <span>{cardCopy.title}</span>
                  </h3>

                  <address
                    className="mt-3 flex-1 text-xl leading-relaxed text-[#3B1B22] not-italic"
                    style={{ fontFamily: 'var(--font-cormorant)' }}
                  >
                    {cardCopy.lines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </address>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={buildGoogleMapsSearchUrl(venue.searchQuery)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex flex-1 items-center justify-center gap-2 border border-[#641D2B] bg-[#641D2B] px-5 py-3 text-xs font-medium whitespace-nowrap text-[#FFF9EF] transition-colors hover:bg-[#8B1728] sm:flex-initial ${
                        isEnglish ? 'tracking-[0.18em] uppercase' : ''
                      }`}
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.venue.getDirections}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(venue.id, plainAddress)}
                      className={`inline-flex items-center justify-center gap-2 border border-[#C5A15A]/70 px-4 py-3 text-xs font-medium whitespace-nowrap text-[#641D2B] transition-colors hover:border-[#641D2B] hover:bg-[#F6ECDA] ${
                        isEnglish ? 'tracking-[0.16em] uppercase' : ''
                      }`}
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#164B3C]" aria-hidden="true" />
                          <span>{t.venue.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.venue.copyAddress}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

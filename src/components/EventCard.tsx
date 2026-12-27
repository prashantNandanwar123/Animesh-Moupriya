import React from 'react';
import { Calendar, ExternalLink, MapPin } from 'lucide-react';
import { buildGoogleMapsSearchUrl, WeddingEvent } from '../data/weddingData';
import { useLanguage } from '../context/LanguageContext';

interface EventCardProps {
  event: WeddingEvent;
}

const THEME_STYLES: Record<
  WeddingEvent['theme'],
  {
    surface: string;
    border: string;
    kicker: string;
    title: string;
    body: string;
    divider: string;
    button: string;
    accentText: string;
  }
> = {
  haldi: {
    surface: 'bg-[#FFF7E2]',
    border: 'border-[#D49B27]/55',
    kicker: 'text-[#8C5A05]',
    title: 'text-[#5C3A00]',
    body: 'text-[#4B340F]',
    divider: 'border-[#D49B27]/35',
    button: 'border-[#B88014] text-[#5C3A00] hover:bg-[#B88014] hover:text-[#FFF9EF]',
    accentText: 'text-[#8C5A05]',
  },
  mehendi: {
    surface: 'bg-[#10382D]',
    border: 'border-[#C5A15A]/55',
    kicker: 'text-[#E2C686]',
    title: 'text-[#FFF9EF]',
    body: 'text-[#E8DFCB]',
    divider: 'border-[#C5A15A]/30',
    button: 'border-[#C5A15A] text-[#F1DFB0] hover:bg-[#C5A15A] hover:text-[#10382D]',
    accentText: 'text-[#E2C686]',
  },
  wedding: {
    surface: 'bg-[#4E1421]',
    border: 'border-[#C5A15A]/65',
    kicker: 'text-[#E2C686]',
    title: 'text-[#FFF9EF]',
    body: 'text-[#F0E3C8]',
    divider: 'border-[#C5A15A]/35',
    button:
      'border-[#E2C686] bg-[#C5A15A]/15 text-[#FFF9EF] hover:bg-[#C5A15A] hover:text-[#3D0E18]',
    accentText: 'text-[#E2C686]',
  },
  reception: {
    surface: 'bg-[#6F1321]',
    border: 'border-[#E2C686]/55',
    kicker: 'text-[#F1DFB0]',
    title: 'text-[#FFF9EF]',
    body: 'text-[#F3E6CD]',
    divider: 'border-[#E2C686]/30',
    button: 'border-[#E2C686] text-[#FFF9EF] hover:bg-[#E2C686] hover:text-[#3D0E18]',
    accentText: 'text-[#F1DFB0]',
  },
};

export const EventCard: React.FC<EventCardProps> = ({ event }) => {
  const { t, language } = useLanguage();
  const styles = THEME_STYLES[event.theme];
  const localized = t.events.items[event.id];
  const isEnglish = language === 'en';

  return (
    <article
      className={`reveal-section group flex h-full flex-col overflow-hidden border ${styles.border} ${styles.surface} shadow-[0_18px_46px_rgba(45,10,18,0.14)] transition-transform duration-300 hover:-translate-y-1.5`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2A0911]">
        <img
          src={event.image}
          alt={localized.title}
          referrerPolicy="no-referrer"
          loading="lazy"
          className={`h-full w-full object-cover ${
            event.imagePosition || 'object-center'
          } transition-transform duration-700 ease-out group-hover:scale-105`}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
          aria-hidden="true"
        />
        <span
          className={`absolute bottom-3 left-4 text-xs font-medium text-[#FFF9EF] drop-shadow-sm ${
            isEnglish ? 'tracking-[0.26em] uppercase' : ''
          }`}
          style={{ fontFamily: 'var(--font-cinzel)' }}
        >
          {t.events.eventPrefix} {event.order}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p
          className={`text-[11px] font-medium ${styles.kicker} ${
            isEnglish ? 'tracking-[0.2em] uppercase' : ''
          }`}
          style={{ fontFamily: 'var(--font-poppins)' }}
        >
          {localized.subtitle}
        </p>

        <h3
          className={`mt-2 text-3xl font-medium ${styles.title}`}
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          {localized.title}
        </h3>

        <div className={`mt-3 flex items-center gap-2 text-sm font-medium ${styles.accentText}`}>
          <Calendar className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span style={{ fontFamily: 'var(--font-poppins)' }}>{localized.date}</span>
        </div>

        <p
          className={`mt-3 text-lg leading-relaxed ${styles.body}`}
          style={{ fontFamily: 'var(--font-cormorant)' }}
        >
          {localized.description}
        </p>

        <div className={`mt-5 flex-1 space-y-5 border-t pt-5 ${styles.divider}`}>
          {event.venues.map((venue, idx) => {
            const localizedVenue = localized.venues[idx];
            return (
              <div key={`${event.id}-venue-${idx}`}>
                <p
                  className={`flex items-center gap-1.5 text-[11px] font-semibold ${styles.kicker} ${
                    isEnglish ? 'tracking-[0.18em] uppercase' : ''
                  }`}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{localizedVenue?.label || venue.label}</span>
                </p>
                <address
                  className={`mt-1.5 text-lg leading-snug not-italic ${styles.body}`}
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                >
                  {(localizedVenue?.lines || venue.lines).map((line, lineIdx) => (
                    <span key={lineIdx} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <a
                  href={buildGoogleMapsSearchUrl(venue.searchQuery)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-3 inline-flex items-center gap-1.5 border px-4 py-2 text-[11px] font-medium whitespace-nowrap transition-colors duration-200 ${styles.button} ${
                    isEnglish ? 'tracking-[0.18em] uppercase' : ''
                  }`}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  <span>{t.events.openMaps}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </article>
  );
};

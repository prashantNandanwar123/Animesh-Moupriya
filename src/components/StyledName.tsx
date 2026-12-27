import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface StyledNameProps {
  name: string;
  className?: string;
}

/**
 * Renders couple names in stylish Alex Brush calligraphy with slightly elevated
 * capital initial letters (A and M) when English is active.
 * Keeps native Devanagari / Bengali glyph shaping completely intact.
 */
export const StyledName: React.FC<StyledNameProps> = ({ name, className = '' }) => {
  const { language } = useLanguage();

  if (language !== 'en' || name.length === 0) {
    return (
      <span
        className={className}
        style={{ fontFamily: 'var(--font-couple)' }}
      >
        {name}
      </span>
    );
  }

  const initial = name.charAt(0).toUpperCase();
  const rest = name.slice(1).toLowerCase();

  return (
    <span
      className={className}
      style={{ fontFamily: 'var(--font-couple)' }}
    >
      <span className="text-[1.2em] leading-none font-normal pr-[0.02em]">
        {initial}
      </span>
      <span>{rest}</span>
    </span>
  );
};

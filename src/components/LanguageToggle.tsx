import React from 'react';
import { Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../i18n/translations';
import { useLanguage } from '../context/LanguageContext';

interface LanguageToggleProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  variant = 'dark',
  className = '',
}) => {
  const { language, setLanguage } = useLanguage();

  const containerStyle =
    variant === 'dark'
      ? 'border-[#C5A15A]/50 bg-[#3D0E18]/80 text-[#E8D8B5]'
      : 'border-[#C5A15A]/60 bg-[#FFF9EF] text-[#641D2B]';

  const activeStyle =
    variant === 'dark'
      ? 'bg-[#C5A15A] text-[#2A0B12]'
      : 'bg-[#641D2B] text-[#FFF9EF]';

  const inactiveStyle =
    variant === 'dark'
      ? 'text-[#E8D8B5] hover:text-[#FFF9EF]'
      : 'text-[#641D2B] hover:bg-[#F6ECDA]';

  return (
    <div
      role="group"
      aria-label="Select language"
      className={`inline-flex shrink-0 items-center gap-0.5 border p-0.5 backdrop-blur-sm ${containerStyle} ${className}`}
      style={{ fontFamily: 'var(--font-poppins)' }}
    >
      <Globe className="mr-1 ml-1.5 hidden h-3.5 w-3.5 shrink-0 opacity-75 sm:inline" aria-hidden="true" />
      {LANGUAGE_OPTIONS.map((option) => {
        const active = language === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLanguage(option.code)}
            aria-pressed={active}
            title={option.nativeLabel}
            className={`px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-200 ${
              active ? activeStyle : inactiveStyle
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};

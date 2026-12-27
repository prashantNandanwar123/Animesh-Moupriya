import React from 'react';

interface MotifProps {
  className?: string;
}

/** Traditional Bengali lotus & hairline ornamental divider */
export const LotusDivider: React.FC<MotifProps & { tone?: 'gold' | 'maroon' }> = ({
  className = '',
  tone = 'gold',
}) => {
  const stroke = tone === 'gold' ? '#C5A15A' : '#8B1728';
  const fill = tone === 'gold' ? '#E2C686' : '#C5A15A';

  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(90deg, transparent, ${stroke})`,
        }}
      />
      <svg
        width="44"
        height="24"
        viewBox="0 0 44 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Center petal */}
        <path
          d="M22 2C24.8 7 25.2 13 22 18C18.8 13 19.2 7 22 2Z"
          stroke={stroke}
          strokeWidth="1.2"
          fill={fill}
          fillOpacity="0.22"
        />
        {/* Inner side petals */}
        <path
          d="M22 18C17.5 16.2 13.8 12.2 13 6.5C17.2 8.2 20.5 12.5 22 18Z"
          stroke={stroke}
          strokeWidth="1.1"
          fill={fill}
          fillOpacity="0.12"
        />
        <path
          d="M22 18C26.5 16.2 30.2 12.2 31 6.5C26.8 8.2 23.5 12.5 22 18Z"
          stroke={stroke}
          strokeWidth="1.1"
          fill={fill}
          fillOpacity="0.12"
        />
        {/* Outer petals */}
        <path
          d="M21 18.5C14.8 18.8 9.2 15.8 6.5 11.5C11.2 11.8 16.5 14.5 21 18.5Z"
          stroke={stroke}
          strokeWidth="1"
        />
        <path
          d="M23 18.5C29.2 18.8 34.8 15.8 37.5 11.5C32.8 11.8 27.5 14.5 23 18.5Z"
          stroke={stroke}
          strokeWidth="1"
        />
        <circle cx="22" cy="21" r="1.4" fill={stroke} />
      </svg>
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(270deg, transparent, ${stroke})`,
        }}
      />
    </div>
  );
};

/** Traditional Bengali alpana mandala geometric linework */
export const AlpanaMandala: React.FC<MotifProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 360 360"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g stroke="#C5A15A" strokeWidth="1" opacity="0.55">
      <circle cx="180" cy="180" r="168" strokeDasharray="3 5" />
      <circle cx="180" cy="180" r="154" />
      <circle cx="180" cy="180" r="120" strokeDasharray="2 4" />
      <circle cx="180" cy="180" r="78" />
      <circle cx="180" cy="180" r="42" />
      {Array.from({ length: 16 }).map((_, idx) => {
        const angle = idx * 22.5;
        return (
          <g key={idx} transform={`rotate(${angle} 180 180)`}>
            <path d="M180 26C191 48 191 62 180 78C169 62 169 48 180 26Z" fill="#C5A15A" fillOpacity="0.06" />
            <path d="M180 86C188 102 188 118 180 132C172 118 172 102 180 86Z" />
            <circle cx="180" cy="18" r="2.5" fill="#C5A15A" />
          </g>
        );
      })}
      {Array.from({ length: 8 }).map((_, idx) => {
        const angle = idx * 45 + 22.5;
        return (
          <g key={`o-${idx}`} transform={`rotate(${angle} 180 180)`}>
            <path d="M180 138C186 150 186 164 180 174C174 164 174 150 180 138Z" fill="#E2C686" fillOpacity="0.1" />
          </g>
        );
      })}
    </g>
  </svg>
);

/** Hanging golden Bengali temple wedding bell */
export const HangingBell: React.FC<MotifProps & { cordLength?: number }> = ({
  className = '',
  cordLength = 76,
}) => (
  <svg
    width="44"
    height={cordLength + 66}
    viewBox={`0 0 44 ${cordLength + 66}`}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <line x1="22" y1="0" x2="22" y2={cordLength} stroke="#C5A15A" strokeWidth="1.2" />
    {/* Decorative floral bead */}
    <circle cx="22" cy={cordLength * 0.45} r="3" fill="#C5A15A" fillOpacity="0.7" />
    <circle cx="22" cy={cordLength * 0.45} r="5.5" stroke="#E2C686" strokeWidth="0.7" strokeOpacity="0.5" />
    <circle cx="22" cy={cordLength} r="4" stroke="#E2C686" strokeWidth="1.2" fill="#641D2B" />
    {/* Bell crown */}
    <path
      d={`M18 ${cordLength + 4}H26L28 ${cordLength + 12}H16L18 ${cordLength + 4}Z`}
      fill="#C5A15A"
      fillOpacity="0.85"
    />
    {/* Bell body */}
    <path
      d={`M16 ${cordLength + 12}C14 ${cordLength + 24} 10 ${cordLength + 34} 6 ${cordLength + 42}H38C34 ${cordLength + 34} 30 ${cordLength + 24} 28 ${cordLength + 12}H16Z`}
      fill="url(#bellGoldGrad)"
      stroke="#F1DFB0"
      strokeWidth="0.9"
    />
    {/* Bell engraving lines */}
    <path
      d={`M11 ${cordLength + 34}H33`}
      stroke="#641D2B"
      strokeWidth="0.9"
      strokeOpacity="0.55"
    />
    <path
      d={`M14 ${cordLength + 25}H30`}
      stroke="#FFF9EF"
      strokeWidth="0.6"
      strokeOpacity="0.45"
    />
    {/* Clapper & tassel */}
    <circle cx="22" cy={cordLength + 46} r="3.2" fill="#E2C686" />
    <line x1="22" y1={cordLength + 49} x2="22" y2={cordLength + 60} stroke="#C5A15A" strokeWidth="1" />
    <circle cx="22" cy={cordLength + 61} r="2" fill="#E2C686" />
    <defs>
      <linearGradient id="bellGoldGrad" x1="6" y1={cordLength + 12} x2="38" y2={cordLength + 42} gradientUnits="userSpaceOnUse">
        <stop stopColor="#9B7A37" />
        <stop offset="0.4" stopColor="#F1DFB0" />
        <stop offset="0.7" stopColor="#C5A15A" />
        <stop offset="1" stopColor="#856322" />
      </linearGradient>
    </defs>
  </svg>
);

/** Decorative brass diya with gentle animated flame */
export const BrassDiya: React.FC<MotifProps> = ({ className = '' }) => (
  <svg
    width="40"
    height="32"
    viewBox="0 0 40 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g className="animate-diya-flicker">
      <path
        d="M20 3C22.5 7 24 10.5 24 13.5C24 15.8 22.2 17.5 20 17.5C17.8 17.5 16 15.8 16 13.5C16 10.5 17.5 7 20 3Z"
        fill="#F5C35A"
      />
      <path
        d="M20 8C21.2 10.2 22 12 22 13.6C22 14.9 21.1 15.8 20 15.8C18.9 15.8 18 14.9 18 13.6C18 12 18.8 10.2 20 8Z"
        fill="#FFF9EF"
      />
    </g>
    <path
      d="M6 19C8 24.5 13.5 27 20 27C26.5 27 32 24.5 34 19C29.5 20.5 24.8 21 20 21C15.2 21 10.5 20.5 6 19Z"
      fill="#C5A15A"
      stroke="#E2C686"
      strokeWidth="0.8"
    />
    <ellipse cx="20" cy="27.5" rx="7" ry="1.8" fill="#9B7A37" />
  </svg>
);

/** Subtle royal Bengali corner alpana flourish */
export const AlpanaCorner: React.FC<MotifProps & { position: 'tl' | 'tr' | 'bl' | 'br' }> = ({
  className = '',
  position,
}) => {
  const rotation =
    position === 'tl'
      ? ''
      : position === 'tr'
      ? 'scale-x-[-1]'
      : position === 'bl'
      ? 'scale-y-[-1]'
      : 'scale-[-1]';

  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${rotation} ${className}`}
      aria-hidden="true"
    >
      <path d="M2 54V16C2 8.268 8.268 2 16 2H54" stroke="#C5A15A" strokeWidth="1.2" />
      <path d="M8 46V18C8 12.477 12.477 8 18 8H46" stroke="#C5A15A" strokeWidth="0.7" strokeOpacity="0.65" />
      <path
        d="M12 12C18 14 21 17 22 22C17 21 14 18 12 12Z"
        fill="#C5A15A"
        fillOpacity="0.35"
        stroke="#C5A15A"
        strokeWidth="0.8"
      />
      <circle cx="12" cy="12" r="2" fill="#C5A15A" />
      <circle cx="30" cy="8" r="1.4" fill="#C5A15A" fillOpacity="0.7" />
      <circle cx="8" cy="30" r="1.4" fill="#C5A15A" fillOpacity="0.7" />
    </svg>
  );
};

/** Subtle royal mandap arch silhouette for intro screen */
export const MandapSilhouette: React.FC<MotifProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 600 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <g stroke="#C5A15A" strokeWidth="1.1" opacity="0.32">
      {/* Stepped heritage roof */}
      <path d="M120 74L300 18L480 74H120Z" fill="#C5A15A" fillOpacity="0.06" />
      <path d="M150 74L300 30L450 74" />
      <path d="M300 4V18" />
      <circle cx="300" cy="8" r="3" fill="#C5A15A" />
      {/* Scalloped arch */}
      <path d="M168 218V96C168 88 210 88 228 112C250 86 280 76 300 66C320 76 350 86 372 112C390 88 432 88 432 96V218" />
      {/* Side pillars */}
      <line x1="150" y1="74" x2="150" y2="218" />
      <line x1="168" y1="74" x2="168" y2="218" />
      <line x1="432" y1="74" x2="432" y2="218" />
      <line x1="450" y1="74" x2="450" y2="218" />
      {/* Floral swag arcs */}
      <path d="M168 88Q234 118 300 84Q366 118 432 88" strokeDasharray="3 4" />
      <path d="M60 218H540" />
    </g>
  </svg>
);

/** Ornate royal gold-framed protective Evil Eye (Nazar Battu) medallion */
export const EvilEyeCharm: React.FC<MotifProps> = ({ className = '' }) => (
  <svg
    width="58"
    height="58"
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Protective evil eye charm"
    role="img"
  >
    <defs>
      <radialGradient id="evilEyeGoldHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#F1DFB0" stopOpacity="0.45" />
        <stop offset="65%" stopColor="#C5A15A" stopOpacity="0.16" />
        <stop offset="100%" stopColor="#C5A15A" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="evilEyeRim" x1="10" y1="10" x2="54" y2="54" gradientUnits="userSpaceOnUse">
        <stop stopColor="#F6E9C8" />
        <stop offset="0.5" stopColor="#C5A15A" />
        <stop offset="1" stopColor="#9B7A37" />
      </linearGradient>
    </defs>

    {/* Soft golden aura */}
    <circle cx="32" cy="32" r="30" fill="url(#evilEyeGoldHalo)" />

    {/* Outer ornamental gold ring */}
    <circle cx="32" cy="32" r="24" stroke="url(#evilEyeRim)" strokeWidth="1.2" strokeDasharray="2 3" />
    <circle cx="32" cy="32" r="21" stroke="url(#evilEyeRim)" strokeWidth="1.5" />

    {/* Subtle lotus/sunburst crown dots */}
    <circle cx="32" cy="7.5" r="1.6" fill="#E2C686" />
    <circle cx="32" cy="56.5" r="1.6" fill="#E2C686" />
    <circle cx="7.5" cy="32" r="1.6" fill="#E2C686" />
    <circle cx="56.5" cy="32" r="1.6" fill="#E2C686" />

    {/* Deep cobalt blue outer glass disc */}
    <circle cx="32" cy="32" r="18.5" fill="#0B3570" stroke="#F1DFB0" strokeWidth="0.9" />

    {/* Almond white sclera */}
    <path
      d="M15.5 32C19.8 24.5 25.5 21 32 21C38.5 21 44.2 24.5 48.5 32C44.2 39.5 38.5 43 32 43C25.5 43 19.8 39.5 15.5 32Z"
      fill="#FFF9EF"
      stroke="#C5A15A"
      strokeWidth="0.8"
    />

    {/* Turquoise outer iris */}
    <circle cx="32" cy="32" r="8.8" fill="#1C82AD" />
    {/* Deep sapphire ring */}
    <circle cx="32" cy="32" r="6.8" fill="#134E8E" />
    {/* Bright light-blue inner sheen */}
    <circle cx="32" cy="32" r="5.3" fill="#3FA9D6" />
    {/* Obsidian pupil */}
    <circle cx="32" cy="32" r="3.4" fill="#0B1324" />
    {/* Specular glass glints */}
    <circle cx="29.8" cy="29.8" r="1.2" fill="#FFF9EF" fillOpacity="0.95" />
    <circle cx="34.1" cy="33.8" r="0.65" fill="#FFF9EF" fillOpacity="0.7" />
  </svg>
);

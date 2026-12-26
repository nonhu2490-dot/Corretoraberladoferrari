import React from 'react';

interface BrandLogoProps {
  /** Custom uploaded logo URL from admin panel (when set, renders the image directly) */
  customLogoUrl?: string;
  commercialName?: string;
  /** Compact size for navbar vs larger for footer/admin preview */
  size?: 'sm' | 'md' | 'lg';
  /** Show subtitle line below the name */
  showSubtitle?: boolean;
  subtitle?: string;
  className?: string;
}

/**
 * Architectural transparent monogram ("AF") + editorial serif wordmark for Abelardo Ferrari.
 * Automatically preserves transparent backgrounds across all light & dark theme presets.
 * If the broker uploads a custom image via /admin, that image is rendered seamlessly instead.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({
  customLogoUrl,
  commercialName = 'Abelardo Ferrari',
  size = 'md',
  showSubtitle = true,
  subtitle = 'Imóveis & Lançamentos',
  className = '',
}) => {
  const isLegacyOrDefault =
    !customLogoUrl ||
    customLogoUrl === '/logo-dilciane.png' ||
    customLogoUrl === '/logo-abelardo-ferrari.jpg' ||
    customLogoUrl === 'brand-monogram';

  if (!isLegacyOrDefault && customLogoUrl) {
    const heightClass =
      size === 'lg' ? 'h-16' : size === 'sm' ? 'h-10' : 'h-12 sm:h-[52px]';
    return (
      <img
        src={customLogoUrl}
        alt={commercialName}
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain bg-transparent ${className}`}
      />
    );
  }

  const iconSize = size === 'lg' ? 50 : size === 'sm' ? 34 : 42;
  const titleSize =
    size === 'lg'
      ? 'text-[1.45rem] tracking-[0.14em]'
      : size === 'sm'
        ? 'text-[0.95rem] tracking-[0.12em]'
        : 'text-[1.12rem] sm:text-[1.22rem] tracking-[0.14em]';
  const subSize =
    size === 'lg'
      ? 'text-[10.5px] tracking-[0.26em]'
      : size === 'sm'
        ? 'text-[8.5px] tracking-[0.2em]'
        : 'text-[9.5px] tracking-[0.24em]';

  const displayMain = commercialName.split('·')[0].trim() || 'Abelardo Ferrari';

  return (
    <span className={`inline-flex items-center gap-3 select-none bg-transparent ${className}`}>
      {/* Intertwined geometric AF architectural monogram (100% transparent SVG) */}
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Subtle hairline metallic architectural frame accent */}
        <path
          d="M11 49L28.5 13L38.2 33"
          stroke="url(#af-gold-grad)"
          strokeWidth="3.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M40.6 38L46 49"
          stroke="url(#af-gold-grad)"
          strokeWidth="3.2"
          strokeLinecap="square"
        />
        <path
          d="M16.8 38.5H30.2"
          stroke="url(#af-gold-grad)"
          strokeWidth="2.8"
          strokeLinecap="square"
        />
        {/* Letter F interlocking cleanly with A */}
        <path
          d="M34 49V14H54.5"
          stroke="url(#af-gold-grad)"
          strokeWidth="3.2"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M34 31.5H50"
          stroke="url(#af-gold-grad)"
          strokeWidth="3"
          strokeLinecap="square"
        />
        <defs>
          <linearGradient
            id="af-gold-grad"
            x1="10"
            y1="12"
            x2="56"
            y2="52"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#D9BA7C" />
            <stop offset="48%" stopColor="#B88B44" />
            <stop offset="100%" stopColor="#8F6726" />
          </linearGradient>
        </defs>
      </svg>

      <span className="flex flex-col items-start leading-none text-left">
        <span
          className={`font-display font-semibold uppercase text-[var(--text-primary)] whitespace-nowrap ${titleSize}`}
        >
          {displayMain}
        </span>
        {showSubtitle && (
          <span
            className={`mt-1.5 font-sans font-medium uppercase text-[var(--text-secondary)] whitespace-nowrap ${subSize}`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
};

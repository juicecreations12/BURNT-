export type BurgerLayerType =
  | 'top-bun-brioche'
  | 'top-bun-sesame'
  | 'top-bun-lettuce'
  | 'signature-sauce'
  | 'spicy-mayo'
  | 'bbq-sauce'
  | 'pepper-sauce'
  | 'tomato-pickles'
  | 'tomato'
  | 'pickles'
  | 'jalapenos'
  | 'caramelised-onions'
  | 'bacon'
  | 'lettuce'
  | 'cheddar'
  | 'american-cheese'
  | 'beef-patty'
  | 'double-beef-patty'
  | 'crispy-chicken'
  | 'bottom-bun-brioche'
  | 'bottom-bun-sesame'
  | 'bottom-bun-lettuce';

interface BurgerLayerVisualProps {
  type: BurgerLayerType;
  label?: string;
  imageUrl?: string;
  className?: string;
}

/**
 * Modular burger layer renderer.
 * Renders crisp vector ingredient illustrations by default, or swaps seamlessly to a
 * transparent PNG photographic cutout whenever `imageUrl` is provided.
 */
export function BurgerLayerVisual({
  type,
  label,
  imageUrl,
  className = '',
}: BurgerLayerVisualProps) {
  if (imageUrl) {
    return (
      <img
        src={imageUrl}
        alt={label ?? type}
        referrerPolicy="no-referrer"
        className={`w-full h-auto object-contain select-none pointer-events-none ${className}`}
      />
    );
  }

  switch (type) {
    case 'top-bun-brioche':
    case 'top-bun-sesame': {
      const showSesame = type === 'top-bun-sesame';
      return (
        <svg viewBox="0 0 320 82" className={`w-full h-auto ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id={`bunTop-${type}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E68A3E" />
              <stop offset="58%" stopColor="#B8561A" />
              <stop offset="100%" stopColor="#7C320C" />
            </linearGradient>
          </defs>
          <path
            d="M22 72 C24 22, 82 6, 160 6 C238 6, 296 22, 298 72 C299 77, 292 80, 282 80 L38 80 C28 80, 21 77, 22 72 Z"
            fill={`url(#bunTop-${type})`}
            stroke="#3B1605"
            strokeWidth="2"
          />
          <path
            d="M58 26 C105 14, 170 15, 215 24"
            stroke="#FFCF87"
            strokeOpacity="0.45"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          {showSesame ? (
            <g fill="#F3EBDD">
              <ellipse cx="95" cy="30" rx="5" ry="2.4" transform="rotate(-18 95 30)" />
              <ellipse cx="132" cy="21" rx="5" ry="2.4" transform="rotate(12 132 21)" />
              <ellipse cx="168" cy="24" rx="5" ry="2.4" transform="rotate(-8 168 24)" />
              <ellipse cx="204" cy="28" rx="5" ry="2.4" transform="rotate(20 204 28)" />
              <ellipse cx="114" cy="44" rx="4.5" ry="2.2" transform="rotate(15 114 44)" />
              <ellipse cx="154" cy="40" rx="4.5" ry="2.2" transform="rotate(-15 154 40)" />
              <ellipse cx="192" cy="45" rx="4.5" ry="2.2" transform="rotate(8 192 45)" />
              <ellipse cx="235" cy="43" rx="4.5" ry="2.2" transform="rotate(24 235 43)" />
            </g>
          ) : (
            <g fill="#F3EBDD" fillOpacity="0.85">
              <ellipse cx="118" cy="26" rx="4" ry="1.8" transform="rotate(-12 118 26)" />
              <ellipse cx="158" cy="21" rx="4" ry="1.8" transform="rotate(14 158 21)" />
              <ellipse cx="196" cy="27" rx="4" ry="1.8" transform="rotate(22 196 27)" />
              <ellipse cx="140" cy="41" rx="3.8" ry="1.8" transform="rotate(-18 140 41)" />
              <ellipse cx="182" cy="42" rx="3.8" ry="1.8" transform="rotate(10 182 42)" />
            </g>
          )}
        </svg>
      );
    }

    case 'top-bun-lettuce':
      return (
        <svg viewBox="0 0 320 56" className={`w-full h-auto ${className}`} aria-hidden="true">
          <path
            d="M20 46 C40 16, 84 12, 120 20 C145 8, 188 8, 212 20 C248 12, 286 20, 300 46 C272 52, 232 45, 198 51 C160 44, 122 52, 84 46 C55 52, 34 49, 20 46 Z"
            fill="#689F38"
            stroke="#2E4C16"
            strokeWidth="2"
          />
          <path
            d="M46 34 C95 24, 145 26, 190 32 C230 25, 260 28, 282 36"
            stroke="#AEE571"
            strokeOpacity="0.55"
            strokeWidth="3"
            fill="none"
          />
        </svg>
      );

    case 'signature-sauce':
    case 'spicy-mayo':
    case 'bbq-sauce':
    case 'pepper-sauce': {
      const fill =
        type === 'signature-sauce'
          ? '#F4511E'
          : type === 'spicy-mayo'
            ? '#FF7043'
            : type === 'bbq-sauce'
              ? '#5D2414'
              : '#3E3834';
      const highlight =
        type === 'signature-sauce'
          ? '#FF9E6D'
          : type === 'spicy-mayo'
            ? '#FFD1B8'
            : type === 'bbq-sauce'
              ? '#9E472D'
              : '#78716C';
      return (
        <svg viewBox="0 0 320 34" className={`w-full h-auto ${className}`} aria-hidden="true">
          <path
            d="M32 14 C58 6, 86 20, 118 12 C148 5, 178 22, 210 12 C238 4, 266 18, 288 12 C294 17, 288 24, 272 23 C252 22, 246 31, 238 25 C226 19, 196 24, 172 23 C148 22, 136 32, 126 24 C112 18, 86 26, 60 23 C42 22, 26 20, 32 14 Z"
            fill={fill}
          />
          <path
            d="M52 13 C82 9, 108 17, 136 12 C164 8, 194 17, 224 12 C246 9, 264 14, 278 13"
            stroke={highlight}
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          {type === 'pepper-sauce' && (
            <g fill="#111111">
              <circle cx="80" cy="17" r="1.5" />
              <circle cx="132" cy="18" r="1.5" />
              <circle cx="188" cy="16" r="1.5" />
              <circle cx="242" cy="17" r="1.5" />
            </g>
          )}
        </svg>
      );
    }

    case 'tomato-pickles':
      return (
        <svg viewBox="0 0 320 38" className={`w-full h-auto ${className}`} aria-hidden="true">
          {/* Two thick tomato slices */}
          <rect x="28" y="12" width="128" height="16" rx="6" fill="#C62828" stroke="#7F1313" strokeWidth="2" />
          <rect x="164" y="12" width="128" height="16" rx="6" fill="#D32F2F" stroke="#7F1313" strokeWidth="2" />
          <rect x="44" y="16" width="96" height="5" rx="2.5" fill="#FF7961" fillOpacity="0.45" />
          <rect x="180" y="16" width="96" height="5" rx="2.5" fill="#FF7961" fillOpacity="0.45" />
          {/* Ribbed pickles resting across */}
          <rect x="48" y="4" width="66" height="10" rx="5" fill="#558B2F" stroke="#2D4A18" strokeWidth="1.5" />
          <rect x="128" y="5" width="68" height="10" rx="5" fill="#689F38" stroke="#2D4A18" strokeWidth="1.5" />
          <rect x="208" y="4" width="64" height="10" rx="5" fill="#558B2F" stroke="#2D4A18" strokeWidth="1.5" />
        </svg>
      );

    case 'tomato':
      return (
        <svg viewBox="0 0 320 28" className={`w-full h-auto ${className}`} aria-hidden="true">
          <rect x="30" y="6" width="126" height="16" rx="6" fill="#C62828" stroke="#7F1313" strokeWidth="2" />
          <rect x="164" y="6" width="126" height="16" rx="6" fill="#D32F2F" stroke="#7F1313" strokeWidth="2" />
          <rect x="46" y="10" width="94" height="4" rx="2" fill="#FF8A80" fillOpacity="0.5" />
          <rect x="180" y="10" width="94" height="4" rx="2" fill="#FF8A80" fillOpacity="0.5" />
        </svg>
      );

    case 'pickles':
      return (
        <svg viewBox="0 0 320 22" className={`w-full h-auto ${className}`} aria-hidden="true">
          <rect x="38" y="5" width="72" height="12" rx="6" fill="#558B2F" stroke="#2D4A18" strokeWidth="1.5" />
          <rect x="124" y="4" width="72" height="12" rx="6" fill="#689F38" stroke="#2D4A18" strokeWidth="1.5" />
          <rect x="210" y="5" width="72" height="12" rx="6" fill="#558B2F" stroke="#2D4A18" strokeWidth="1.5" />
        </svg>
      );

    case 'jalapenos':
      return (
        <svg viewBox="0 0 320 22" className={`w-full h-auto ${className}`} aria-hidden="true">
          {[42, 98, 154, 210, 258].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="11" rx="18" ry="7" fill="#2E7D32" stroke="#143D16" strokeWidth="1.5" />
              <ellipse cx={x} cy="11" rx="9" ry="3.5" fill="#A5D6A7" />
              <circle cx={x - 3} cy="11" r="1.2" fill="#F3EBDD" />
              <circle cx={x + 3} cy="11" r="1.2" fill="#F3EBDD" />
            </g>
          ))}
        </svg>
      );

    case 'caramelised-onions':
      return (
        <svg viewBox="0 0 320 24" className={`w-full h-auto ${className}`} aria-hidden="true">
          <path
            d="M34 15 C64 4, 96 20, 132 10 C166 2, 198 21, 232 10 C258 4, 278 16, 288 14 C282 22, 246 20, 214 19 C174 18, 146 23, 110 19 C74 16, 48 22, 34 15 Z"
            fill="#4E2715"
            stroke="#2B1207"
            strokeWidth="1.5"
          />
          <path
            d="M52 13 C82 9, 114 17, 150 11 C184 7, 218 16, 256 12"
            stroke="#9C5733"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      );

    case 'bacon':
      return (
        <svg viewBox="0 0 320 26" className={`w-full h-auto ${className}`} aria-hidden="true">
          <path
            d="M18 10 C54 3, 94 17, 136 9 C178 2, 218 16, 260 9 C282 6, 296 10, 304 12 L300 21 C270 18, 226 24, 180 18 C134 12, 92 24, 48 18 L16 19 Z"
            fill="#8D261D"
            stroke="#420E09"
            strokeWidth="1.5"
          />
          <path
            d="M28 14 C64 9, 102 19, 142 13 C182 8, 222 18, 264 13"
            stroke="#F2B8A2"
            strokeOpacity="0.6"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>
      );

    case 'lettuce':
      return (
        <svg viewBox="0 0 320 34" className={`w-full h-auto ${className}`} aria-hidden="true">
          <path
            d="M20 20 C34 6, 56 26, 76 12 C96 2, 116 26, 138 12 C160 2, 182 26, 204 12 C226 2, 248 26, 270 12 C286 5, 298 16, 304 22 C288 30, 264 20, 240 28 C216 32, 192 20, 168 28 C144 33, 120 21, 96 28 C70 32, 42 26, 20 20 Z"
            fill="#7CB342"
            stroke="#335C18"
            strokeWidth="2"
          />
          <path
            d="M36 18 C72 13, 110 22, 150 16 C190 12, 232 22, 280 17"
            stroke="#C5E1A5"
            strokeOpacity="0.65"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      );

    case 'cheddar':
    case 'american-cheese': {
      const topFill = type === 'cheddar' ? '#FFB300' : '#FFD54F';
      const dripFill = type === 'cheddar' ? '#FF8F00' : '#FFC107';
      return (
        <svg viewBox="0 0 320 34" className={`w-full h-auto ${className}`} aria-hidden="true">
          <path
            d="M26 6 L294 6 L300 14 C280 14, 268 18, 256 28 C246 36, 238 17, 224 16 C202 15, 186 24, 174 30 C164 35, 152 16, 132 16 C112 16, 98 22, 86 27 C76 31, 66 15, 48 15 C34 15, 24 14, 20 12 Z"
            fill={topFill}
            stroke={dripFill}
            strokeWidth="2"
          />
        </svg>
      );
    }

    case 'beef-patty':
      return (
        <svg viewBox="0 0 320 42" className={`w-full h-auto ${className}`} aria-hidden="true">
          <rect
            x="22"
            y="6"
            width="276"
            height="30"
            rx="14"
            fill="#4A2318"
            stroke="#1F0D08"
            strokeWidth="2.5"
          />
          <path
            d="M32 16 C64 12, 92 20, 126 15 C160 11, 198 20, 234 15 C260 12, 278 16, 290 16"
            stroke="#733927"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="64" cy="24" r="2.2" fill="#2A110B" />
          <circle cx="148" cy="23" r="2.5" fill="#2A110B" />
          <circle cx="222" cy="25" r="2.2" fill="#2A110B" />
          <circle cx="268" cy="22" r="2" fill="#2A110B" />
        </svg>
      );

    case 'double-beef-patty':
      return (
        <svg viewBox="0 0 320 68" className={`w-full h-auto ${className}`} aria-hidden="true">
          <rect x="24" y="4" width="272" height="27" rx="13" fill="#4A2318" stroke="#1F0D08" strokeWidth="2.5" />
          <path d="M40 16 L280 16" stroke="#733927" strokeWidth="2.5" strokeDasharray="18 14" />
          <rect x="20" y="35" width="280" height="28" rx="13" fill="#3D1C13" stroke="#1A0A06" strokeWidth="2.5" />
          <path d="M38 49 L282 49" stroke="#6B3423" strokeWidth="2.5" strokeDasharray="22 12" />
        </svg>
      );

    case 'crispy-chicken':
      return (
        <svg viewBox="0 0 320 46" className={`w-full h-auto ${className}`} aria-hidden="true">
          <path
            d="M20 24 C22 10, 44 6, 74 8 C94 3, 122 8, 152 6 C182 4, 212 9, 242 7 C272 5, 298 11, 300 24 C302 36, 282 41, 250 39 C216 42, 184 37, 154 40 C122 42, 92 38, 60 40 C36 41, 18 35, 20 24 Z"
            fill="#D97724"
            stroke="#78350F"
            strokeWidth="2.5"
          />
          <path
            d="M44 19 C78 14, 114 23, 156 17 C196 13, 238 22, 276 18"
            stroke="#FDBA74"
            strokeOpacity="0.6"
            strokeWidth="2.5"
            fill="none"
          />
        </svg>
      );

    case 'bottom-bun-brioche':
    case 'bottom-bun-sesame':
      return (
        <svg viewBox="0 0 320 46" className={`w-full h-auto ${className}`} aria-hidden="true">
          <defs>
            <linearGradient id={`bunBottom-${type}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D98236" />
              <stop offset="100%" stopColor="#8C3E14" />
            </linearGradient>
          </defs>
          <path
            d="M26 8 L294 8 C298 8, 300 12, 298 20 C295 34, 282 40, 266 40 L54 40 C38 40, 25 34, 22 20 C20 12, 22 8, 26 8 Z"
            fill={`url(#bunBottom-${type})`}
            stroke="#3B1605"
            strokeWidth="2"
          />
          <rect x="36" y="10" width="248" height="4" rx="2" fill="#F6C88C" fillOpacity="0.45" />
        </svg>
      );

    case 'bottom-bun-lettuce':
      return (
        <svg viewBox="0 0 320 38" className={`w-full h-auto ${className}`} aria-hidden="true">
          <path
            d="M22 10 C54 16, 98 8, 146 14 C194 9, 242 16, 298 10 C286 28, 250 32, 206 30 C160 34, 114 30, 74 32 C44 31, 28 24, 22 10 Z"
            fill="#558B2F"
            stroke="#2E4C16"
            strokeWidth="2"
          />
        </svg>
      );
  }
}

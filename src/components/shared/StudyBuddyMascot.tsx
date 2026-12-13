import { useId } from 'react';

export type BuddyMood = 'happy' | 'proud' | 'calm' | 'celebrate' | 'wave';

interface FoxAppLogoProps {
  size?: number;
  className?: string;
}

/**
 * Compact Apple-style squircle brand mark with "Fips", the friendly IT-33 study fox.
 * Harmonizes with the active theme accent while keeping warm, approachable fox colors.
 */
export function FoxAppLogo({ size = 38, className = '' }: FoxAppLogoProps) {
  const uid = useId().replace(/:/g, '');
  const furId = `fox-fur-${uid}`;
  const shineId = `fox-shine-${uid}`;

  return (
    <div
      className={`relative shrink-0 rounded-2xl flex items-center justify-center overflow-hidden border transition-transform duration-200 ${className}`}
      style={{
        width: size,
        height: size,
        background:
          'linear-gradient(145deg, var(--accent-soft-strong) 0%, var(--accent-soft) 100%)',
        borderColor: 'var(--accent-border)',
        boxShadow:
          'inset 0 1px 0 rgba(255,255,255,0.65), 0 4px 12px -4px var(--accent-glow)',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className="w-[90%] h-[90%] drop-shadow-[0_1px_2px_rgba(15,23,42,0.12)]"
      >
        <defs>
          <linearGradient id={furId} x1="32" y1="10" x2="32" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
          <linearGradient id={shineId} x1="20" y1="12" x2="44" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDBA74" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FB923C" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Ears */}
        <path
          d="M15 29L13.4 12.6C13.2 10.4 15.6 9 17.5 10.2L29.2 18.2Z"
          fill={`url(#${furId})`}
        />
        <path
          d="M49 29L50.6 12.6C50.8 10.4 48.4 9 46.5 10.2L34.8 18.2Z"
          fill={`url(#${furId})`}
        />
        {/* Inner Ears */}
        <path d="M17.5 25.5L16.7 15.8L24.6 20.8Z" fill="#FFF7ED" />
        <path d="M46.5 25.5L47.3 15.8L39.4 20.8Z" fill="#FFF7ED" />

        {/* Head */}
        <path
          d="M11.5 34C11.5 23 20.6 16 32 16C43.4 16 52.5 23 52.5 34C52.5 45 43 54 32 54C21 54 11.5 45 11.5 34Z"
          fill={`url(#${furId})`}
        />
        {/* Forehead Soft Highlight */}
        <ellipse cx="32" cy="23.5" rx="13" ry="6" fill={`url(#${shineId})`} />

        {/* Cream Cheeks & Chin */}
        <path
          d="M12.8 36.8C17.4 36 22.6 38.8 26.5 43.3L32 48.4L37.5 43.3C41.4 38.8 46.6 36 51.2 36.8C49.5 46.6 41.5 54 32 54C22.5 54 14.5 46.6 12.8 36.8Z"
          fill="#FFF7ED"
        />

        {/* Rosy Cheeks */}
        <ellipse cx="19.8" cy="41.4" rx="3.3" ry="1.9" fill="#FDA4AF" fillOpacity="0.72" />
        <ellipse cx="44.2" cy="41.4" rx="3.3" ry="1.9" fill="#FDA4AF" fillOpacity="0.72" />

        {/* Friendly Eyes */}
        <circle cx="23.4" cy="34.5" r="3.4" fill="#1E293B" />
        <circle cx="40.6" cy="34.5" r="3.4" fill="#1E293B" />
        <circle cx="24.6" cy="33.2" r="1.2" fill="#FFFFFF" />
        <circle cx="41.8" cy="33.2" r="1.2" fill="#FFFFFF" />

        {/* Button Nose & Smile */}
        <ellipse cx="32" cy="40.8" rx="3" ry="2.1" fill="#1E293B" />
        <path
          d="M28.8 44.8C30 46.4 34 46.4 35.2 44.8"
          stroke="#1E293B"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

interface StudyBuddyMascotProps {
  mood?: BuddyMood;
  size?: number;
  className?: string;
  label?: string;
}

/**
 * Expressive "Fips" study fox mascot for warm encouragement on the overview hero,
 * affirmations breathing sanctuary, quiz celebrations, and welcome onboarding.
 */
export function StudyBuddyMascot({
  mood = 'happy',
  size = 64,
  className = '',
  label,
}: StudyBuddyMascotProps) {
  const uid = useId().replace(/:/g, '');
  const furId = `buddy-fur-${uid}`;
  const haloId = `buddy-halo-${uid}`;

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${className}`}
      style={{ width: size, height: size }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <svg viewBox="0 0 80 80" fill="none" className="w-full h-full overflow-visible">
        <defs>
          <radialGradient id={haloId} cx="50%" cy="52%" r="50%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={furId} x1="40" y1="14" x2="40" y2="68" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FB923C" />
            <stop offset="100%" stopColor="#EA580C" />
          </linearGradient>
        </defs>

        {/* Soft Ambient Halo */}
        <circle cx="40" cy="42" r="36" fill={`url(#${haloId})`} />

        {/* Subtle Mood Accents */}
        {(mood === 'proud' || mood === 'celebrate') && (
          <g>
            <path
              d="M66 14L67.6 18.4L72 20L67.6 21.6L66 26L64.4 21.6L60 20L64.4 18.4L66 14Z"
              fill="#FBBF24"
            />
            {mood === 'celebrate' && (
              <path
                d="M14 17L15.1 19.9L18 21L15.1 22.1L14 25L12.9 22.1L10 21L12.9 19.9L14 17Z"
                fill="var(--accent-primary)"
              />
            )}
          </g>
        )}

        {mood === 'wave' && (
          <circle cx="65" cy="21" r="4" fill="#FDA4AF" fillOpacity="0.85" />
        )}

        {/* Ears */}
        <path
          d="M21 36L19 16.5C18.7 13.9 21.6 12.2 23.8 13.7L37 22.8Z"
          fill={`url(#${furId})`}
        />
        <path
          d="M59 36L61 16.5C61.3 13.9 58.4 12.2 56.2 13.7L43 22.8Z"
          fill={`url(#${furId})`}
        />
        <path d="M23.8 32L22.8 20.5L32 26.2Z" fill="#FFF7ED" />
        <path d="M56.2 32L57.2 20.5L48 26.2Z" fill="#FFF7ED" />

        {/* Head */}
        <path
          d="M16.5 42C16.5 29.2 26.8 21 40 21C53.2 21 63.5 29.2 63.5 42C63.5 54.8 52.8 65 40 65C27.2 65 16.5 54.8 16.5 42Z"
          fill={`url(#${furId})`}
        />

        {/* Little Forehead Tuft */}
        <path
          d="M36 22C37.5 18.5 40.5 18 42.5 21.5"
          stroke="#FB923C"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Cream Cheeks & Chin */}
        <path
          d="M18 45.2C23.2 44.2 29.2 47.4 33.8 52.5L40 58.2L46.2 52.5C50.8 47.4 56.8 44.2 62 45.2C60.1 56.5 51 65 40 65C29 65 19.9 56.5 18 45.2Z"
          fill="#FFF7ED"
        />

        {/* Rosy Blush */}
        <ellipse cx="25.8" cy="50.5" rx="3.8" ry="2.2" fill="#FDA4AF" fillOpacity="0.72" />
        <ellipse cx="54.2" cy="50.5" rx="3.8" ry="2.2" fill="#FDA4AF" fillOpacity="0.72" />

        {/* Mood-Dependent Eyes */}
        {mood === 'calm' ? (
          <>
            <path
              d="M26.5 43.2C28.2 45.4 32.3 45.4 34 43.2"
              stroke="#1E293B"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M46 43.2C47.7 45.4 51.8 45.4 53.5 43.2"
              stroke="#1E293B"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </>
        ) : mood === 'celebrate' || mood === 'proud' ? (
          <>
            <path
              d="M26.5 43.8C28.2 40.4 32.3 40.4 34 43.8"
              stroke="#1E293B"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M46 43.8C47.7 40.4 51.8 40.4 53.5 43.8"
              stroke="#1E293B"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </>
        ) : (
          <>
            <circle cx="30.2" cy="42.5" r="3.8" fill="#1E293B" />
            <circle cx="49.8" cy="42.5" r="3.8" fill="#1E293B" />
            <circle cx="31.5" cy="41.1" r="1.35" fill="#FFFFFF" />
            <circle cx="51.1" cy="41.1" r="1.35" fill="#FFFFFF" />
          </>
        )}

        {/* Nose */}
        <ellipse cx="40" cy="49.5" rx="3.4" ry="2.4" fill="#1E293B" />
        <ellipse cx="39.2" cy="48.8" rx="1.1" ry="0.6" fill="#FFFFFF" fillOpacity="0.45" />

        {/* Mouth */}
        {mood === 'celebrate' ? (
          <path
            d="M35.5 53.8C37 57.6 43 57.6 44.5 53.8Z"
            fill="#FB7185"
            stroke="#1E293B"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M36.2 54.2C37.8 56.2 42.2 56.2 43.8 54.2"
            stroke="#1E293B"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
}

import type { LeadershipKey } from '../data/leadershipTypes';

interface LeadershipIconProps {
  type: LeadershipKey;
  color: string;
  size?: number;
  className?: string;
}

export function LeadershipIcon({
  type,
  color,
  size = 28,
  className = '',
}: LeadershipIconProps) {
  switch (type) {
    case 'listener':
      // Sound waves / active listening symbol
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle cx="10" cy="16" r="3" fill={color} />
          <path
            d="M15.5 11.5C17.2 12.7 18.2 14.3 18.2 16C18.2 17.7 17.2 19.3 15.5 20.5"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M19.5 8.5C22.2 10.4 23.8 13.1 23.8 16C23.8 18.9 22.2 21.6 19.5 23.5"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M23.5 5.5C27.1 8.2 29.2 11.9 29.2 16C29.2 20.1 27.1 23.8 23.5 26.5"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
        </svg>
      );

    case 'clarifier':
      // Focus / clarity lens symbol
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle cx="16" cy="16" r="9.5" stroke={color} strokeWidth="2.2" />
          <circle cx="16" cy="16" r="3.5" fill={color} />
          <path
            d="M16 3V7M16 25V29M3 16H7M25 16H29"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'connector':
      // Connected nodes symbol
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M9 10L16 16M23 10L16 16M16 16V24"
            stroke={color}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="16" cy="16" r="3.2" fill={color} />
          <circle cx="8" cy="9" r="3" stroke={color} strokeWidth="2.2" fill="#17263B" />
          <circle cx="24" cy="9" r="3" stroke={color} strokeWidth="2.2" fill="#17263B" />
          <circle cx="16" cy="25" r="3" stroke={color} strokeWidth="2.2" fill="#17263B" />
        </svg>
      );

    case 'mobiliser':
      // Forward movement / energy symbol
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M5 16H24"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M18 9L25.5 16L18 23"
            stroke={color}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M10 10L15.5 16L10 22"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.55"
          />
        </svg>
      );
  }
}

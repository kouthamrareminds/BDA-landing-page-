export function CompassVisual() {
  return (
    <div
      className="relative mx-auto flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48"
      aria-hidden="true"
    >
      {/* Ambient Gold Glow */}
      <div className="animate-pulse-soft absolute inset-4 rounded-full bg-[#D7BA83]/10 blur-xl" />

      {/* Outer Rotating Degree Ring */}
      <svg
        viewBox="0 0 200 200"
        className="animate-compass-slow absolute inset-0 h-full w-full"
        fill="none"
      >
        <circle
          cx="100"
          cy="100"
          r="92"
          stroke="#D7BA83"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="100"
          cy="100"
          r="76"
          stroke="#34445A"
          strokeWidth="1"
        />
        {/* Cardinal Ticks */}
        <path
          d="M100 4V16M100 184V196M4 100H16M184 100H196"
          stroke="#D7BA83"
          strokeOpacity="0.6"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>

      {/* Inner Counter-Rotating Geometric Ring */}
      <svg
        viewBox="0 0 200 200"
        className="animate-compass-reverse absolute inset-0 h-full w-full"
        fill="none"
      >
        <polygon
          points="100,32 168,100 100,168 32,100"
          stroke="#D7BA83"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <circle cx="100" cy="32" r="2.5" fill="#279B89" />
        <circle cx="168" cy="100" r="2.5" fill="#527CC7" />
        <circle cx="100" cy="168" r="2.5" fill="#9672C3" />
        <circle cx="32" cy="100" r="2.5" fill="#CD9440" />
      </svg>

      {/* Center Compass Star */}
      <svg viewBox="0 0 100 100" className="relative h-20 w-20 sm:h-24 sm:w-24" fill="none">
        <path
          d="M50 10L57 43L90 50L57 57L50 90L43 57L10 50L43 43L50 10Z"
          fill="url(#compassGold)"
          fillOpacity="0.18"
          stroke="#D7BA83"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="50" r="6" fill="#0B1424" stroke="#F1D9A7" strokeWidth="2" />
        <circle cx="50" cy="50" r="2" fill="#F1D9A7" />
        <defs>
          <linearGradient id="compassGold" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F1D9A7" />
            <stop offset="1" stopColor="#D7BA83" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

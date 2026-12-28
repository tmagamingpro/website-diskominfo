export function WaveDivider() {
  return (
    <div className="wave-divider" aria-hidden="true">
      <svg viewBox="0 0 1440 240" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="wave-main" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="var(--welcome-wave-left)" />
            <stop offset="52%" stopColor="var(--welcome-wave-middle)" />
            <stop offset="100%" stopColor="var(--welcome-wave-right)" />
          </linearGradient>
          <linearGradient id="wave-ribbon" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#c58e20" />
            <stop offset="55%" stopColor="#e0b548" />
            <stop offset="100%" stopColor="#f1cc68" />
          </linearGradient>
        </defs>
        <path
          fill="url(#wave-main)"
          d="M0 158C145 112 260 106 390 140c148 38 260 45 400 34 240-20 458-91 650-162v228H0Z"
        />
        <path
          fill="#39a4e8"
          fillOpacity=".58"
          d="M0 194c145-56 260-67 390-36 140 34 275 41 410 30 230-21 452-92 640-158v21c-188 70-395 139-638 160-148 13-272 1-417-31-125-28-240-18-385 41Z"
        />
        <path
          fill="#72b4f2"
          fillOpacity=".28"
          d="M0 211c139-59 255-77 378-47 145 35 280 50 436 31 230-28 437-101 626-169v20c-191 72-392 139-623 167-156 19-296 4-444-32-127-31-248-10-373 46Z"
        />
        <path
          fill="url(#wave-ribbon)"
          d="M450 149c171 39 368 37 564-6 170-37 321-98 426-143v28c-107 50-253 107-421 142-212 45-412 46-569-21Z"
        />
      </svg>
    </div>
  );
}

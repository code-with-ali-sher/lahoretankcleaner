import React from 'react';

export function WhatsAppIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.09-1.33a9.97 9.97 0 0 0 4.95 1.31h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.56 2 12.04 2Zm5.82 14.13c-.24.69-1.43 1.32-1.97 1.39-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.29-5.06-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.38-.44.51-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.81 2.02.96.3.15.49.22.57.35.07.12.07.72-.17 1.41Z" />
    </svg>
  );
}

/** Simple geometric drop-and-tap emblem matching the favicon */
export function BrandMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M16 4.5C16 4.5 9 12.6 9 17.5a7 7 0 0 0 14 0C23 12.6 16 4.5 16 4.5Z"
        fill="#1E88E5"
      />
      <path
        d="M13 18.2a3.2 3.2 0 0 0 3 3.2"
        stroke="#E9F4FB"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M6.5 26.5h19"
        stroke="#A8541F"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

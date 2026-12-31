import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { type SiteCopy } from '../data/site';
import { readSessionFlag, writeSessionFlag } from '../lib/tracking';

const LOADER_SESSION_KEY = 'ltc_loader_seen_v1';

interface LoaderProps {
  copy: SiteCopy;
  heroLoaded: boolean;
}

export function Loader({ copy, heroLoaded }: LoaderProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || readSessionFlag(LOADER_SESSION_KEY)) {
      return;
    }
    setVisible(true);
    writeSessionFlag(LOADER_SESSION_KEY);

    const maxTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1200);

    return () => {
      window.clearTimeout(maxTimer);
    };
  }, []);

  useEffect(() => {
    if (!visible || !heroLoaded) return;
    const finishTimer = window.setTimeout(() => {
      setVisible(false);
    }, 450);
    return () => window.clearTimeout(finishTimer);
  }, [visible, heroLoaded]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={copy.loaderLabel}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-night text-white"
        >
          <svg
            viewBox="0 0 120 120"
            className="h-28 w-28"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <clipPath id="loader-tank-clip">
                <rect x="26" y="42" width="68" height="58" rx="6" />
              </clipPath>
            </defs>

            {/* Falling single blue drop */}
            <motion.path
              d="M60 10C60 10 54 18 54 22a6 6 0 0 0 12 0c0-4-6-12-6-12Z"
              fill="#1E88E5"
              initial={{ y: -8, opacity: 1 }}
              animate={{ y: [0, 34, 42], opacity: [1, 1, 0] }}
              transition={{ duration: 0.55, ease: [0.4, 0, 0.9, 0.6] }}
            />

            {/* Rising water inside tank */}
            <g clipPath="url(#loader-tank-clip)">
              <motion.rect
                x="24"
                y="42"
                width="72"
                height="62"
                fill="#1E88E5"
                initial={{ y: 58 }}
                animate={{ y: 4 }}
                transition={{ delay: 0.32, duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
              />
            </g>

            {/* Rooftop tank outline */}
            <rect
              x="26"
              y="42"
              width="68"
              height="58"
              rx="6"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="2.2"
            />
            <rect
              x="44"
              y="34"
              width="32"
              height="8"
              rx="2"
              stroke="rgba(255,255,255,0.85)"
              strokeWidth="2"
            />
            <path
              d="M32 60h56M32 78h56"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1.5"
            />
            <path
              d="M16 100h88"
              stroke="#A8541F"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading mt-5 px-6 text-center text-lg font-semibold tracking-tight text-white"
          >
            {copy.brand}
          </motion.p>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute bottom-8 min-h-[44px] px-5 text-sm font-medium text-white/80 underline-offset-4 hover:text-white hover:underline"
          >
            {copy.loaderSkip}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

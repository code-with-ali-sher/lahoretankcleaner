import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BUSINESS, type SiteCopy } from '../data/site';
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
          <div className="relative flex h-32 w-32 items-center justify-center">
            {/* Subtle blue progress ring */}
            <svg viewBox="0 0 120 120" className="absolute inset-0 h-full w-full -rotate-90" fill="none" aria-hidden="true">
              <circle cx="60" cy="60" r="56" stroke="rgba(255,255,255,0.14)" strokeWidth="2.5" />
              <motion.circle
                cx="60"
                cy="60"
                r="56"
                stroke="#0091FF"
                strokeWidth="3"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="100"
                initial={{ strokeDashoffset: 100 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>

            {/* Official logo undistorted with 25% clear space */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-24 w-24 items-center justify-center rounded-full bg-white p-4 shadow-lg"
            >
              <img
                src={BUSINESS.logoUrl}
                alt={copy.brand}
                width={80}
                height={80}
                className="h-full w-full object-contain"
              />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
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

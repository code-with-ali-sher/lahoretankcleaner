import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Droplets, Wrench, ShowerHead, Star, Phone, ArrowDown } from 'lucide-react';
import { BUSINESS, type RequestGroupId, type SiteCopy } from '../data/site';
import { WhatsAppIcon } from './Icons';
import { buildWhatsAppUrl, trackEvent } from '../lib/tracking';

interface HeroProps {
  copy: SiteCopy;
  onSelectGroup: (group: RequestGroupId) => void;
  onHeroLoaded: () => void;
}

const TILE_ICONS: Record<RequestGroupId, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  'tank-cleaning': Droplets,
  installation: ShowerHead,
  'plumbing-repairs': Wrench,
};

export function Hero({ copy, onSelectGroup, onHeroLoaded }: HeroProps) {
  const reducedMotion = useReducedMotion();
  const isRtl = copy.dir === 'rtl';

  const handleTileClick = (group: RequestGroupId) => {
    onSelectGroup(group);
    const target = document.getElementById('quick-request');
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[680px] max-h-[940px] h-[100svh] w-full flex-col justify-end overflow-hidden bg-night text-white md:justify-center"
    >
      {/* Full-bleed LCP hero photograph with art-directed crops */}
      <motion.div
        initial={reducedMotion ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        <picture className="block h-full w-full">
          <source media="(min-width: 768px)" srcSet={BUSINESS.heroDesktopImg} width={1920} height={1080} />
          <img
            src={BUSINESS.heroMobileImg}
            alt={copy.heroAlt}
            width={1200}
            height={1600}
            fetchPriority="high"
            decoding="sync"
            onLoad={onHeroLoaded}
            onError={onHeroLoaded}
            className={`h-full w-full object-cover object-[50%_42%] md:object-[80%_center] ${
              isRtl ? 'md:-scale-x-100' : ''
            }`}
          />
        </picture>
      </motion.div>

      {/* Functional directional night scrim for WCAG AA legibility */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isRtl
            ? 'bg-[linear-gradient(to_top,rgba(10,26,43,0.92)_0%,rgba(10,26,43,0.64)_48%,rgba(10,26,43,0.18)_100%)] md:bg-[linear-gradient(to_left,rgba(10,26,43,0.82)_0%,rgba(10,26,43,0.58)_42%,rgba(10,26,43,0.08)_78%,rgba(10,26,43,0)_100%)]'
            : 'bg-[linear-gradient(to_top,rgba(10,26,43,0.92)_0%,rgba(10,26,43,0.64)_48%,rgba(10,26,43,0.18)_100%)] md:bg-[linear-gradient(to_right,rgba(10,26,43,0.82)_0%,rgba(10,26,43,0.58)_42%,rgba(10,26,43,0.08)_78%,rgba(10,26,43,0)_100%)]'
        }`}
      />
      {/* Subtle top scrim so transparent header links stay readable */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-night/55 to-transparent"
      />

      {/* Hero text block */}
      <div className="container-site relative z-10 pb-24 pt-28 md:pb-32 md:pt-24">
        <div className="max-w-[660px] text-start">
          <p
            className={`mb-4 font-mono text-[13px] font-medium text-white/90 ${
              isRtl ? 'urdu-eyebrow' : 'tracking-[0.06em] uppercase'
            }`}
          >
            {copy.hero.eyebrow}
          </p>

          <h1 className="font-heading type-h1 font-bold text-white">
            {copy.hero.h1Lines.map((line, idx) => (
              <span key={line} className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.08 + idx * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <p className="font-body mt-5 max-w-[54ch] text-base leading-relaxed text-white/90 md:text-lg">
            {copy.hero.sub}
          </p>

          {/* Primary actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={buildWhatsAppUrl(copy.whatsappMessages.hero)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'hero' })}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-[14px] bg-whatsapp px-6 text-[16px] font-semibold text-whatsapp-ink whitespace-nowrap transition-colors duration-200 hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{copy.hero.whatsappBtn}</span>
            </a>

            <a
              href={BUSINESS.phoneTel}
              onClick={() => trackEvent('phone_click', { location: 'hero' })}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-[14px] bg-white px-6 text-[16px] font-semibold text-night whitespace-nowrap transition-colors duration-200 hover:bg-mist"
            >
              <Phone className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="tabular-nums" dir="ltr">
                {BUSINESS.phoneDisplay}
              </span>
            </a>
          </div>

          {/* 3-step line */}
          <p className="font-body mt-5 text-[14px] text-white/80 md:text-[15px]">
            {copy.hero.stepsLine}
          </p>

          {/* Quiet Google rating proof line */}
          <a
            href="#proof"
            className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-white/90 transition-colors hover:text-white"
          >
            <span className="inline-flex items-center gap-0.5 text-[#FBBF24]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" strokeWidth={1.5} />
              ))}
            </span>
            <span className="tabular-nums">{copy.hero.ratingChip}</span>
          </a>

          {/* Mobile jump link replacing desktop tiles */}
          <div className="mt-6 md:hidden">
            <a
              href="#quick-request"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-white underline-offset-4 hover:underline"
            >
              <span>{copy.hero.mobileJump.replace(' ↓', '')}</span>
              <ArrowDown className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Desktop bottom three-tile selector bar */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden md:block">
        <div className="container-site pointer-events-auto pb-6">
          <div className="grid grid-cols-3 divide-x divide-line overflow-hidden rounded-[18px] border border-white/15 bg-white text-ink shadow-[0_18px_48px_rgba(10,26,43,0.28)] rtl:divide-x-reverse">
            {copy.hero.tiles.map((tile) => {
              const Icon = TILE_ICONS[tile.id];
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => handleTileClick(tile.id)}
                  className="group flex items-center gap-4 px-6 py-5 text-start transition-colors duration-200 hover:bg-mist"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-mist text-water-ink transition-colors duration-200 group-hover:bg-white">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="font-heading block text-[16px] font-semibold text-ink">
                      {tile.label}
                    </span>
                    <span className="font-body block truncate text-[13px] text-muted">
                      {tile.hint}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

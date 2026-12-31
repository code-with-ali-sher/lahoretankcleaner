import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  CalendarCheck,
  Clock,
  Droplets,
  Headphones,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { BUSINESS, type RequestGroupId, type SiteCopy } from '../data/site';
import { trackEvent } from '../lib/tracking';

interface HeroProps {
  copy: SiteCopy;
  onSelectGroup: (group: RequestGroupId) => void;
  onHeroLoaded: () => void;
}

const HIGHLIGHT_ICONS = {
  water: Droplets,
  hygienic: ShieldCheck,
  ontime: Clock,
  support: Headphones,
} as const;

export function Hero({ copy, onSelectGroup, onHeroLoaded }: HeroProps) {
  const reducedMotion = useReducedMotion();
  const isRtl = copy.dir === 'rtl';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const scrollToSection = (id: string, selectTankGroup = false) => {
    if (selectTankGroup) {
      onSelectGroup('tank-cleaning');
    }
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[linear-gradient(135deg,#FFFFFF_0%,#F0F7FF_44%,#DCEEFF_80%,#CBE5FF_100%)] pt-[92px] sm:pt-[110px] lg:min-h-[680px] lg:pt-[122px]"
    >
      {/* Full-bleed hero background photograph on ALL screens (mobile, tablet, desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <img
          src={BUSINESS.heroDesktopImg}
          alt={copy.heroAlt}
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="sync"
          onLoad={onHeroLoaded}
          onError={onHeroLoaded}
          className={`h-full w-full object-cover object-[74%_24%] sm:object-[78%_28%] lg:object-[right_center] ${
            isRtl ? 'lg:-scale-x-100' : ''
          }`}
        />

        {/* Mobile/Tablet directional light-blue-to-transparent scrim so text stays sharp AND tank/splash clearly shine behind */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(244,250,255,0.88)_0%,rgba(235,245,255,0.74)_36%,rgba(220,238,255,0.28)_64%,rgba(0,45,107,0.12)_100%)] lg:hidden" />

        {/* Desktop horizontal soft blue-white readability scrim */}
        <div
          className={`absolute inset-0 hidden lg:block ${
            isRtl
              ? 'bg-[linear-gradient(to_left,rgba(240,247,255,0.92)_0%,rgba(232,244,255,0.78)_26%,rgba(220,238,255,0.24)_50%,rgba(220,238,255,0)_72%)]'
              : 'bg-[linear-gradient(to_right,rgba(240,247,255,0.92)_0%,rgba(232,244,255,0.78)_26%,rgba(220,238,255,0.24)_50%,rgba(220,238,255,0)_72%)]'
          }`}
        />

        {/* Soft top wash behind the floating white rounded navbar */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/70 to-transparent" />
      </div>

      {/* Main hero content */}
      <div className="container-site relative z-10 flex-1 pb-6 pt-2 sm:pb-10 lg:flex lg:items-center lg:pb-14 lg:pt-4">
        <div className="grid w-full items-center gap-6 lg:grid-cols-12">
          {/* Left Column: Badge, Display Headline, Subheading, Description, CTAs */}
          <div className="max-w-[580px] text-start lg:col-span-6">
            {/* Soft blue badge */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#B9DCFF] bg-[#E8F4FF]/95 px-3.5 py-1.5 text-[12px] font-semibold text-[#005BB8] shadow-[0_4px_14px_rgba(0,119,230,0.10)] backdrop-blur-sm sm:gap-2 sm:px-4 sm:text-[13px]"
            >
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0077E6] sm:h-4 sm:w-4" strokeWidth={2.2} aria-hidden="true" />
              <span>{copy.hero.badge}</span>
            </motion.div>

            {/* Primary H1 Display Heading */}
            <motion.h1
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading mt-4 text-[clamp(2.35rem,9.5vw,4.65rem)] font-bold leading-[1.03] tracking-[-0.025em] text-[#001B44] sm:mt-5"
            >
              <span className="block">{copy.hero.h1LinePrimary}</span>
              <span className="block bg-gradient-to-r from-[#0066CC] to-[#0091FF] bg-clip-text text-transparent">
                {copy.hero.h1LineAccent}
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading mt-3 text-[clamp(1.15rem,4.6vw,1.7rem)] font-bold text-[#001B44] sm:mt-4"
            >
              {copy.hero.subheading}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-body mt-2.5 max-w-[44ch] text-[15px] leading-[1.6] text-[#1A3554] sm:mt-3 md:text-[18px]"
            >
              {copy.hero.sub}
            </motion.p>

            {/* Primary & Secondary CTA Buttons — crisp row on mobile too */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3"
            >
              <button
                type="button"
                onClick={() => {
                  trackEvent('whatsapp_click', { location: 'hero_book_now' });
                  scrollToSection('#quick-request', true);
                }}
                className="group inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#004CA3] via-[#0066CC] to-[#0080F6] px-5 text-[15px] font-semibold text-white whitespace-nowrap shadow-[0_10px_24px_rgba(0,95,199,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_rgba(0,95,199,0.38)] sm:h-14 sm:flex-none sm:gap-2.5 sm:px-8 sm:text-[16px]"
              >
                <CalendarCheck className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" strokeWidth={2} aria-hidden="true" />
                <span>{copy.hero.primaryCta}</span>
                <ArrowIcon
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#from-tank-to-tap')}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border-[1.5px] border-[#002D6B] bg-white/95 px-4 text-[15px] font-semibold text-[#001B44] whitespace-nowrap shadow-[0_6px_18px_rgba(0,43,107,0.10)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0077E6] hover:bg-[#F4F9FF] hover:text-[#0066CC] sm:h-14 sm:flex-none sm:px-7 sm:text-[16px]"
              >
                <Sparkles className="h-4 w-4 shrink-0 text-[#0077E6]" strokeWidth={2} aria-hidden="true" />
                <span>{copy.hero.secondaryCta}</span>
              </button>
            </motion.div>

            {/* Quiet real Google rating link */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.34 }}
              className="mt-4 sm:mt-6"
            >
              <a
                href="#proof"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#proof');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-white/75 px-3 py-1 text-[13px] font-semibold text-[#0F2A47] backdrop-blur-sm transition-colors hover:bg-white sm:bg-transparent sm:px-0 sm:py-0 sm:text-[14px] sm:font-medium sm:backdrop-blur-none"
              >
                <span className="inline-flex items-center gap-0.5 text-[#E59400]" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current sm:h-4 sm:w-4" strokeWidth={1.5} />
                  ))}
                </span>
                <span className="tabular-nums">{copy.hero.ratingChip}</span>
              </a>
            </motion.div>
          </div>

          {/* Open breathing space on mobile so the full-bleed background technician & water splash shine clearly */}
          <div className="h-[150px] sm:h-[190px] lg:hidden" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom sweeping blue wave + Floating 4-item Trust Highlights bar */}
      <div className="relative z-20 pt-2 lg:pt-4">
        {/* Elegant sweeping curved navy & bright-blue wave accents */}
        <svg
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[110px] w-full sm:h-[130px] lg:h-[145px]"
        >
          <path
            d="M0,104 C280,148 560,142 890,94 C1140,56 1300,32 1440,26 L1440,150 L0,150 Z"
            fill="#0080F6"
          />
          <path
            d="M0,118 C320,152 670,136 1010,88 C1200,62 1340,50 1440,46 L1440,150 L0,150 Z"
            fill="#003D8F"
          />
          <path
            d="M0,136 C360,154 780,138 1130,106 C1290,92 1390,88 1440,88 L1440,150 L0,150 Z"
            fill="#FFFFFF"
            opacity="0.96"
          />
        </svg>

        {/* Subtle crisp decorative water droplet accents */}
        <svg
          viewBox="0 0 120 120"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-16 end-[46%] hidden h-12 w-12 text-[#0091FF]/45 lg:block"
          fill="currentColor"
        >
          <path d="M28 16c0 0-12 15-12 23a12 12 0 0 0 24 0c0-8-12-23-12-23Z" opacity="0.5" />
          <path d="M74 44c0 0-8 10-8 15a8 8 0 0 0 16 0c0-5-8-15-8-15Z" opacity="0.7" />
          <circle cx="52" cy="82" r="5" opacity="0.55" />
        </svg>

        {/* Floating white rounded 4-highlight trust strip */}
        <div className="container-site relative z-10 pb-6 sm:pb-10 lg:pb-12">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 overflow-hidden rounded-[22px] border border-[#DCEBFA] bg-white/95 shadow-[0_18px_46px_rgba(0,43,107,0.14)] backdrop-blur-md md:grid-cols-4 md:rounded-full"
          >
            {copy.hero.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[item.id];
              return (
                <div
                  key={item.id}
                  className={`flex items-center justify-start gap-2.5 px-3.5 py-3.5 sm:justify-center sm:gap-3.5 sm:px-6 sm:py-5 ${
                    idx % 2 === 1 ? 'border-s border-[#E1EEF9]' : ''
                  } ${
                    idx >= 2 ? 'border-t border-[#E1EEF9] md:border-t-0' : ''
                  } ${
                    idx > 0 ? 'md:border-s md:border-[#E1EEF9]' : ''
                  }`}
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF4FF] text-[#0077E6] sm:h-11 sm:w-11">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div className="min-w-0 text-start leading-tight">
                    <p className="font-heading text-[13.5px] font-bold text-[#001B44] sm:text-[16px]">
                      {item.top}
                    </p>
                    <p className="font-body mt-0.5 text-[12px] font-medium text-[#3D5675] sm:text-[14px]">
                      {item.bottom}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

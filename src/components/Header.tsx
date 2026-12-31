import React, { useEffect, useState } from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS, type Locale, type SiteCopy } from '../data/site';
import { BrandMark } from './Icons';
import { setLangCookie, trackEvent } from '../lib/tracking';

interface HeaderProps {
  copy: SiteCopy;
  onSwitchLocale: (next: Locale) => void;
}

export function Header({ copy, onSwitchLocale }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const targetLocale: Locale = copy.locale === 'en' ? 'ur' : 'en';

  const handleToggle = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setLangCookie(targetLocale);
    trackEvent('language_switch', { from: copy.locale, to: targetLocale });
    onSwitchLocale(targetLocale);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'border-b border-line bg-white/95 text-ink backdrop-blur-md'
          : 'bg-transparent text-white'
      }`}
    >
      <div className="container-site flex h-16 items-center justify-between gap-3 md:h-[76px] md:gap-8">
        {/* Wordmark */}
        <a
          href={copy.locale === 'ur' ? '/ur/' : '/'}
          className="flex min-w-0 shrink items-center gap-2.5 whitespace-nowrap"
          aria-label={copy.brand}
        >
          <BrandMark className="h-7 w-7 shrink-0" />
          <span className="font-heading truncate text-sm font-bold tracking-tight sm:text-base md:text-lg">
            {copy.brand}
          </span>
        </a>

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3 md:gap-5">
          {/* Open 24 hours — quiet text indicator on desktop */}
          <span
            className={`hidden whitespace-nowrap font-mono text-[12px] font-medium tracking-wide lg:inline-block ${
              scrolled ? 'text-muted' : 'text-white/85'
            }`}
          >
            {copy.open24h}
          </span>

          {/* Language toggle link */}
          <a
            href={copy.brandSwitchHref}
            hrefLang={targetLocale === 'ur' ? 'ur-PK' : 'en-PK'}
            onClick={handleToggle}
            className={`inline-flex h-10 shrink-0 items-center justify-center rounded-[10px] border px-3 text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
              scrolled
                ? 'border-line text-ink hover:bg-mist'
                : 'border-white/35 bg-night/25 text-white hover:bg-white/15'
            }`}
            aria-label={targetLocale === 'ur' ? 'Switch to Urdu' : 'Switch to English'}
          >
            {copy.brandSwitchLabel}
          </a>

          {/* Call button — desktop text + icon, mobile compact icon button */}
          <a
            href={BUSINESS.phoneTel}
            onClick={() => trackEvent('phone_click', { location: 'header' })}
            className={`hidden h-11 shrink-0 items-center gap-2 rounded-[12px] px-4 text-sm font-semibold whitespace-nowrap transition-colors duration-200 md:inline-flex ${
              scrolled
                ? 'bg-copper text-white hover:bg-copper-hover'
                : 'bg-white text-night hover:bg-mist'
            }`}
          >
            <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{copy.header.callNow}</span>
          </a>

          <a
            href={BUSINESS.phoneTel}
            onClick={() => trackEvent('phone_click', { location: 'header_mobile' })}
            aria-label={copy.header.callNow}
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-200 md:hidden ${
              scrolled
                ? 'bg-copper text-white hover:bg-copper-hover'
                : 'bg-white text-night hover:bg-mist'
            }`}
          >
            <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}

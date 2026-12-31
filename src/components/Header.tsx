import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS, type Locale, type SiteCopy } from '../data/site';
import { setLangCookie, trackEvent } from '../lib/tracking';

interface HeaderProps {
  copy: SiteCopy;
  onSwitchLocale: (next: Locale) => void;
}

export function Header({ copy, onSwitchLocale }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#top');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const targetLocale: Locale = copy.locale === 'en' ? 'ur' : 'en';

  const handleToggleLocale = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setLangCookie(targetLocale);
    trackEvent('language_switch', { from: copy.locale, to: targetLocale });
    setMobileOpen(false);
    onSwitchLocale(targetLocale);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setActiveHref(href);
    setMobileOpen(false);
    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4 lg:px-6">
      <div className="mx-auto max-w-[1260px]">
        {/* Premium floating white rounded navigation bar */}
        <div
          className={`flex h-14 items-center justify-between gap-2.5 rounded-full bg-white/95 px-2.5 pe-2 backdrop-blur-md transition-shadow duration-200 sm:h-[70px] sm:px-4 md:gap-5 lg:h-[74px] lg:px-5 ${
            scrolled
              ? 'border border-[#D5E6F6] shadow-[0_14px_38px_rgba(0,43,107,0.14)]'
              : 'border border-white/80 shadow-[0_12px_34px_rgba(0,43,107,0.10)]'
          }`}
        >
          {/* Left: Official Lahore Tank Cleaner Logo + Wordmark */}
          <a
            href={copy.locale === 'ur' ? '/ur/' : '/'}
            onClick={(e) => handleNavClick(e, '#top')}
            className="flex min-w-0 shrink-0 items-center gap-2 whitespace-nowrap sm:gap-3"
            aria-label={copy.brand}
          >
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D9ECFF] bg-white p-0.5 shadow-[0_4px_14px_rgba(0,119,230,0.12)] sm:h-12 sm:w-12 md:h-[52px] md:w-[52px] md:p-1">
              <img
                src={BUSINESS.logoUrl}
                alt={copy.brand}
                width={52}
                height={52}
                className="h-full w-full object-contain"
              />
            </span>
            {copy.locale === 'en' ? (
              <span className="flex flex-col leading-none">
                <span className="font-heading text-[15px] font-bold tracking-tight text-[#001B44] sm:text-[17px] lg:text-[19px]">
                  Lahore{' '}
                  <span className="text-[#0080F6]">tank</span>
                </span>
                <span className="mt-1 flex items-center gap-1.5 text-[9.5px] font-semibold tracking-[0.22em] text-[#0077E6] uppercase sm:text-[10px]">
                  <span className="h-[1.5px] w-3 bg-[#0080F6]" aria-hidden="true" />
                  <span>Cleaner</span>
                  <span className="h-[1.5px] w-3 bg-[#0080F6]" aria-hidden="true" />
                </span>
              </span>
            ) : (
              <span className="font-heading truncate text-base font-bold text-[#001B44] sm:text-lg">
                {copy.brand}
              </span>
            )}
          </a>

          {/* Center: Desktop navigation links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {copy.header.nav.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-2 text-[14.5px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#0066CC]'
                      : 'text-[#001B44] hover:text-[#0077E6]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#0080F6]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Language switch + Prominent blue Call Now button */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <a
              href={copy.brandSwitchHref}
              hrefLang={targetLocale === 'ur' ? 'ur-PK' : 'en-PK'}
              onClick={handleToggleLocale}
              className="hidden h-10 items-center justify-center rounded-full border border-[#CBE0F5] bg-[#F4F9FF] px-3 text-[13px] font-semibold text-[#001B44] whitespace-nowrap transition-colors hover:border-[#0080F6] hover:bg-[#E7F3FF] sm:inline-flex"
              aria-label={targetLocale === 'ur' ? 'Switch to Urdu' : 'Switch to English'}
            >
              {copy.brandSwitchLabel}
            </a>

            {/* Prominent blue Call Now CTA (real phone number) */}
            <a
              href={BUSINESS.phoneTel}
              onClick={() => trackEvent('phone_click', { location: 'header' })}
              className="hidden h-11 items-center gap-2 rounded-full bg-gradient-to-r from-[#004CA3] to-[#0077E6] px-5 text-[14px] font-semibold text-white whitespace-nowrap shadow-[0_8px_20px_rgba(0,95,199,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_24px_rgba(0,95,199,0.34)] md:inline-flex lg:h-12 lg:px-6"
            >
              <Phone className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span className="tabular-nums" dir="ltr">
                {BUSINESS.phoneDisplay}
              </span>
            </a>

            {/* Mobile compact Call button */}
            <a
              href={BUSINESS.phoneTel}
              onClick={() => trackEvent('phone_click', { location: 'header_mobile' })}
              aria-label={copy.header.callNow}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#004CA3] to-[#0077E6] text-white shadow-[0_6px_16px_rgba(0,95,199,0.26)] md:hidden"
            >
              <Phone className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#CBE0F5] bg-[#F4F9FF] text-[#001B44] transition-colors hover:bg-[#E7F3FF] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={2} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown navigation drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              aria-label="Mobile"
              className="mt-2.5 overflow-hidden rounded-[24px] border border-[#D5E6F6] bg-white p-3 shadow-[0_20px_48px_rgba(0,43,107,0.16)] lg:hidden"
            >
              <div className="flex flex-col gap-1">
                {copy.header.nav.map((link) => {
                  const isActive = activeHref === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleNavClick(e, link.href)}
                      className={`flex min-h-[46px] items-center rounded-[14px] px-4 text-[15px] font-semibold transition-colors ${
                        isActive
                          ? 'bg-[#EAF4FF] text-[#0066CC]'
                          : 'text-[#001B44] hover:bg-[#F4F9FF]'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
                <div className="mt-2 flex items-center justify-between gap-2 border-t border-[#E4EFFA] pt-3 px-1">
                  <a
                    href={copy.brandSwitchHref}
                    hrefLang={targetLocale === 'ur' ? 'ur-PK' : 'en-PK'}
                    onClick={handleToggleLocale}
                    className="inline-flex h-11 items-center justify-center rounded-full border border-[#CBE0F5] bg-[#F4F9FF] px-4 text-sm font-semibold text-[#001B44]"
                  >
                    {copy.brandSwitchLabel}
                  </a>
                  <a
                    href={BUSINESS.phoneTel}
                    onClick={() => trackEvent('phone_click', { location: 'header_drawer' })}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#004CA3] to-[#0077E6] px-4 text-sm font-semibold text-white"
                  >
                    <Phone className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span className="tabular-nums" dir="ltr">
                      {BUSINESS.phoneDisplay}
                    </span>
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

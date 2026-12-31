import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronDown, Phone, ArrowUpRight } from 'lucide-react';
import { AREAS, BUSINESS, type Locale, type SiteCopy } from '../data/site';
import { WhatsAppIcon } from './Icons';
import { buildWhatsAppUrl, setLangCookie, trackEvent } from '../lib/tracking';

interface AreasFaqContactProps {
  copy: SiteCopy;
  onSwitchLocale: (next: Locale) => void;
}

export function AreasFaqContact({ copy, onSwitchLocale }: AreasFaqContactProps) {
  const reducedMotion = useReducedMotion();
  const isRtl = copy.dir === 'rtl';

  const [selectedAreaId, setSelectedAreaId] = useState<string | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const selectedArea = AREAS.find((a) => a.id === selectedAreaId) ?? null;
  const targetLocale: Locale = copy.locale === 'en' ? 'ur' : 'en';

  const handleToggleLocale = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setLangCookie(targetLocale);
    trackEvent('language_switch', { from: copy.locale, to: targetLocale });
    onSwitchLocale(targetLocale);
  };

  return (
    <section id="areas-faq-contact" className="bg-night text-white">
      {/* 5A. Service Areas */}
      <div className="container-site section-pad border-b border-line-dark">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[680px]"
        >
          <p
            className={`font-mono text-[13px] font-medium text-[#7CC4FA] ${
              isRtl ? 'urdu-eyebrow' : 'tracking-[0.06em] uppercase'
            }`}
          >
            {copy.areas.eyebrow}
          </p>
          <h2 className="font-heading type-h2 mt-3 font-bold text-white">
            {copy.areas.heading}
          </h2>
          <p className="font-body type-body mt-4 text-white/75">
            {copy.areas.intro}
          </p>
        </motion.div>

        <div className="mt-8 flex flex-wrap gap-2.5">
          {AREAS.map((area, idx) => {
            const active = selectedAreaId === area.id;
            return (
              <motion.button
                key={area.id}
                type="button"
                aria-pressed={active}
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.03, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => setSelectedAreaId(active ? null : area.id)}
                className={`inline-flex min-h-[46px] items-center rounded-[14px] px-4 text-[15px] font-medium transition-colors duration-200 ${
                  active
                    ? 'border-2 border-water bg-night-soft text-white'
                    : 'border border-line-dark bg-white/5 text-white/90 hover:border-white/40 hover:bg-white/10'
                }`}
              >
                {copy.locale === 'ur' ? area.ur : area.en}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {selectedArea && (
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-water/60 bg-night-soft p-6 sm:flex-row sm:items-center"
            >
              <p className="font-body text-[17px] font-medium text-white">
                {copy.areas.selectedPrompt(
                  copy.locale === 'ur' ? selectedArea.ur : selectedArea.en
                )}
              </p>
              <a
                href={buildWhatsAppUrl(
                  copy.whatsappMessages.area(
                    copy.locale === 'ur' ? selectedArea.ur : selectedArea.en
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('whatsapp_click', { location: 'area_chip', area: selectedArea.id })
                }
                className="inline-flex h-12 shrink-0 items-center gap-2 rounded-[14px] bg-whatsapp px-5 text-[15px] font-semibold text-whatsapp-ink transition-colors hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{copy.areas.selectedWhatsApp}</span>
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 flex flex-col gap-2 text-[14px] text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {copy.areas.notListed}{' '}
            <a
              href={buildWhatsAppUrl(copy.whatsappMessages.notListedArea)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'area_not_listed' })}
              className="font-semibold text-[#7CC4FA] underline-offset-4 hover:underline"
            >
              {copy.areas.notListedWhatsApp}
            </a>
          </p>
          <p className="font-mono text-[12px] text-white/60">{copy.areas.confirmNote}</p>
        </div>
      </div>

      {/* 5B. FAQ Accordion */}
      <div id="faq" className="container-site section-pad border-b border-line-dark">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p
              className={`font-mono text-[13px] font-medium text-[#7CC4FA] ${
                isRtl ? 'urdu-eyebrow' : 'tracking-[0.06em] uppercase'
              }`}
            >
              {copy.faq.eyebrow}
            </p>
            <h2 className="font-heading type-h2 mt-3 font-bold text-white">
              {copy.faq.heading}
            </h2>
            <p className="font-body type-body mt-4 text-white/75">
              {copy.faq.intro}
            </p>
          </div>

          <div className="divide-y divide-line-dark border-y border-line-dark lg:col-span-8">
            {copy.faq.items.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;
              return (
                <div key={item.q}>
                  <h3>
                    <button
                      id={btnId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex min-h-[64px] w-full items-center justify-between gap-4 py-5 text-start text-[17px] font-semibold text-white transition-colors hover:text-[#7CC4FA]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-white/70 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={btnId}
                        initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="font-body pb-6 pe-8 text-[16px] leading-relaxed text-white/80">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 5C. Contact (no address, no map) */}
      <div id="contact" className="container-site section-pad border-b border-line-dark">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p
              className={`font-mono text-[13px] font-medium text-[#7CC4FA] ${
                isRtl ? 'urdu-eyebrow' : 'tracking-[0.06em] uppercase'
              }`}
            >
              {copy.contact.eyebrow}
            </p>
            <h2 className="font-heading type-h2 mt-3 font-bold text-white">
              {copy.contact.heading}
            </h2>
            <p className="font-body type-body mt-4 text-white/75">
              {copy.contact.intro}
            </p>
            <p className="mt-5 font-mono text-[14px] font-medium text-white/90">
              {copy.contact.servingLine}
            </p>
            <p className="mt-2 font-heading text-3xl font-bold text-white tabular-nums md:text-4xl" dir="ltr">
              <a
                href={BUSINESS.phoneTel}
                onClick={() => trackEvent('phone_click', { location: 'contact_number' })}
                className="hover:text-[#7CC4FA]"
              >
                {BUSINESS.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={buildWhatsAppUrl(copy.whatsappMessages.contact)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'contact' })}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-[14px] bg-whatsapp px-6 text-[16px] font-semibold text-whatsapp-ink transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{copy.contact.whatsappBtn}</span>
            </a>
            <a
              href={BUSINESS.phoneTel}
              onClick={() => trackEvent('phone_click', { location: 'contact' })}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-[14px] bg-white px-6 text-[16px] font-semibold text-night transition-colors hover:bg-mist"
            >
              <Phone className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="tabular-nums" dir="ltr">
                {BUSINESS.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* 5D. Final call band */}
      <div className="container-site py-20 lg:py-28">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <h2 className="font-heading type-h2 max-w-[680px] font-bold text-white">
            {copy.finalCall.heading}
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={buildWhatsAppUrl(copy.whatsappMessages.finalCall)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'final_call' })}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-[14px] bg-whatsapp px-7 text-[16px] font-semibold text-whatsapp-ink transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{copy.finalCall.whatsappBtn}</span>
            </a>
            <a
              href={BUSINESS.phoneTel}
              onClick={() => trackEvent('phone_click', { location: 'final_call' })}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-[14px] bg-white px-6 text-[16px] font-semibold text-night transition-colors hover:bg-mist"
            >
              <Phone className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="tabular-nums" dir="ltr">
                {BUSINESS.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-line-dark bg-night pb-24 pt-12 md:pb-12">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
            <div>
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white p-2.5">
                  <img
                    src={BUSINESS.logoUrl}
                    alt={copy.brand}
                    width={64}
                    height={64}
                    className="h-full w-full object-contain"
                  />
                </span>
                <div>
                  <span className="font-heading block text-lg font-bold text-white">
                    {copy.brand}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-1.5 block h-0.5 w-8 rounded-full bg-[#0091FF]"
                  />
                </div>
              </div>
              <p className="mt-3 text-[14px] text-white/70">{copy.footer.listedAs}</p>
              <p className="mt-2 font-mono text-[14px] text-white/90 tabular-nums" dir="ltr">
                <a
                  href={BUSINESS.phoneTel}
                  onClick={() => trackEvent('phone_click', { location: 'footer' })}
                  className="hover:text-[#7CC4FA]"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-white/80">
              <a
                href={copy.brandSwitchHref}
                hrefLang={targetLocale === 'ur' ? 'ur-PK' : 'en-PK'}
                onClick={handleToggleLocale}
                className="font-semibold text-white underline-offset-4 hover:underline"
              >
                {copy.brandSwitchLabel}
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                <span>{copy.footer.facebookLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                <span>{copy.footer.googleReviewsLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <p className="mt-10 border-t border-line-dark pt-6 text-[13px] text-white/60">
            {copy.footer.copyright}
          </p>
        </div>
      </footer>
    </section>
  );
}

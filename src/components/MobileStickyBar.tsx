import React from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS, type SiteCopy } from '../data/site';
import { WhatsAppIcon } from './Icons';
import { buildWhatsAppUrl, trackEvent } from '../lib/tracking';

interface MobileStickyBarProps {
  copy: SiteCopy;
}

export function MobileStickyBar({ copy }: MobileStickyBarProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-night/95 px-3 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-md md:hidden"
      role="region"
      aria-label="Quick contact"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={buildWhatsAppUrl(copy.whatsappMessages.hero)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'mobile_sticky' })}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-whatsapp text-[15px] font-semibold text-whatsapp-ink transition-colors hover:bg-whatsapp-hover"
        >
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          <span>{copy.mobileSticky.whatsapp}</span>
        </a>
        <a
          href={BUSINESS.phoneTel}
          onClick={() => trackEvent('phone_click', { location: 'mobile_sticky' })}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-copper text-[15px] font-semibold text-white transition-colors hover:bg-copper-hover"
        >
          <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span>{copy.mobileSticky.call}</span>
        </a>
      </div>
    </div>
  );
}

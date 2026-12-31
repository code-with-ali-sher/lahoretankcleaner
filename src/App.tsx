import React, { useCallback, useEffect, useState } from 'react';
import { COPY, type Locale, type RequestGroupId } from './data/site';
import { Loader } from './components/Loader';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { QuickRequest } from './components/QuickRequest';
import { FromTankToTap } from './components/FromTankToTap';
import { ProofSection } from './components/ProofSection';
import { AreasFaqContact } from './components/AreasFaqContact';
import { MobileStickyBar } from './components/MobileStickyBar';

function detectInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  const path = window.location.pathname;
  if (path === '/ur' || path.startsWith('/ur/')) return 'ur';
  return 'en';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(detectInitialLocale);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [selectedGroupFromHero, setSelectedGroupFromHero] =
    useState<RequestGroupId | null>(null);

  const copy = COPY[locale];

  // Keep <html lang dir> and title synced cleanly on client route transitions
  useEffect(() => {
    document.documentElement.lang = copy.htmlLang;
    document.documentElement.dir = copy.dir;
    document.title = copy.metaTitle;
  }, [copy.htmlLang, copy.dir, copy.metaTitle]);

  useEffect(() => {
    const onPopState = () => {
      setLocale(detectInitialLocale());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleSwitchLocale = useCallback((next: Locale) => {
    const nextPath = next === 'ur' ? '/ur/' : '/';
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setLocale(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleHeroLoaded = useCallback(() => {
    setHeroLoaded(true);
  }, []);

  const handleHeroSelectGroup = useCallback((group: RequestGroupId) => {
    setSelectedGroupFromHero(group);
  }, []);

  const handleHeroSelectionConsumed = useCallback(() => {
    setSelectedGroupFromHero(null);
  }, []);

  return (
    <div dir={copy.dir} lang={copy.htmlLang} className="min-h-screen bg-night">
      <Loader copy={copy} heroLoaded={heroLoaded} />
      <Header copy={copy} onSwitchLocale={handleSwitchLocale} />

      <main>
        <Hero
          copy={copy}
          onSelectGroup={handleHeroSelectGroup}
          onHeroLoaded={handleHeroLoaded}
        />
        <QuickRequest
          copy={copy}
          selectedGroupFromHero={selectedGroupFromHero}
          onHeroSelectionConsumed={handleHeroSelectionConsumed}
        />
        <FromTankToTap copy={copy} />
        <ProofSection copy={copy} />
        <AreasFaqContact copy={copy} onSwitchLocale={handleSwitchLocale} />
      </main>

      <MobileStickyBar copy={copy} />
    </div>
  );
}

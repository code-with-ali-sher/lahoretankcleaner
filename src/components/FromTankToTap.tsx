import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Phone } from 'lucide-react';
import {
  BUSINESS,
  SERVICES,
  type ChapterId,
  type SiteCopy,
} from '../data/site';
import { HouseDiagram } from './HouseDiagram';
import { WhatsAppIcon } from './Icons';
import { buildWhatsAppUrl, trackEvent } from '../lib/tracking';

gsap.registerPlugin(ScrollTrigger);

interface FromTankToTapProps {
  copy: SiteCopy;
}

const CHAPTER_ORDER: ChapterId[] = ['tank', 'pipes', 'bathroom', 'hot-water'];

export function FromTankToTap({ copy }: FromTankToTapProps) {
  const reducedMotion = useReducedMotion() ?? false;
  const isRtl = copy.dir === 'rtl';

  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion || !containerRef.current) {
      setProgress(1);
      return;
    }

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          const idx = Math.min(3, Math.floor(p * 4));
          setActiveIndex(idx);
        },
      });
      triggerRef.current = st;
    }, containerRef);

    return () => {
      ctx.revert();
      triggerRef.current = null;
    };
  }, [reducedMotion]);

  const jumpToChapter = (index: number) => {
    setActiveIndex(index);
    trackEvent('scene_chapter_jump', { chapter: index + 1 });

    if (reducedMotion || !containerRef.current) {
      setProgress(1);
      return;
    }

    const rect = containerRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, containerRef.current.offsetHeight - window.innerHeight);
    const targetProgress = (index + 0.35) / 4;
    window.scrollTo({
      top: docTop + scrollable * targetProgress,
      behavior: 'smooth',
    });
  };

  const servicesForChapter = (chapterId: ChapterId) =>
    SERVICES.filter((s) => s.chapter === chapterId).map((s) =>
      copy.locale === 'ur' ? s.labelUr : s.labelEn
    );

  const activeChapter = copy.scene.chapters[activeIndex] ?? copy.scene.chapters[0];
  const activeServices = servicesForChapter(activeChapter.id);

  // Reduced-motion plain stacked view
  if (reducedMotion) {
    return (
      <section id="from-tank-to-tap" className="section-pad bg-mist text-ink">
        <div className="container-site">
          <div className="max-w-[680px]">
            <p
              className={`font-mono text-[13px] font-medium text-water-ink ${
                isRtl ? 'urdu-eyebrow' : 'tracking-[0.06em] uppercase'
              }`}
            >
              {copy.scene.eyebrow}
            </p>
            <h2 className="font-heading type-h2 mt-3 font-bold text-ink">
              {copy.scene.heading}
            </h2>
            <p className="font-body type-body mt-4 text-muted">{copy.scene.intro}</p>
            <p className="mt-2 font-mono text-[12px] text-muted">
              {copy.scene.confirmTag}
            </p>
          </div>

          <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
            <div className="rounded-[20px] border border-line bg-white p-6 lg:col-span-6">
              <HouseDiagram
                copy={copy}
                activeChapterIndex={activeIndex}
                progress={1}
                reducedMotion
                onSelectChapter={setActiveIndex}
              />
            </div>

            <div className="space-y-6 lg:col-span-6">
              {copy.scene.chapters.map((chapter) => {
                const svcs = servicesForChapter(chapter.id);
                return (
                  <article
                    key={chapter.id}
                    className="rounded-[20px] border border-line bg-white p-7"
                  >
                    <p className="font-mono text-sm font-medium text-water-ink tabular-nums">
                      {chapter.num}
                    </p>
                    <h3 className="font-heading type-h3 mt-1 font-bold text-ink">
                      {chapter.title}
                    </h3>
                    <p className="font-body mt-2 text-[16px] text-muted">
                      {chapter.line}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-[15px] text-ink">
                      {svcs.map((svc) => (
                        <li key={svc} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-copper" />
                          <span>{svc}</span>
                        </li>
                      ))}
                    </ul>
                    {chapter.notePrimary && (
                      <p className="mt-4 text-[14px] text-muted">
                        {chapter.notePrimary}
                      </p>
                    )}
                    {chapter.noteSecondary && (
                      <p className="mt-2 text-[14px] font-medium text-ink">
                        {chapter.noteSecondary}
                      </p>
                    )}
                    {chapter.safetyLine && (
                      <p className="mt-4 rounded-[12px] border border-copper/30 bg-cloud p-3.5 text-[14px] text-ink">
                        {chapter.safetyLine}
                      </p>
                    )}
                    <div className="mt-5">
                      <a
                        href={buildWhatsAppUrl(
                          copy.whatsappMessages.chapter(chapter.whatsappIntro, svcs)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center gap-2 rounded-[14px] bg-whatsapp px-5 text-[15px] font-semibold text-whatsapp-ink hover:bg-whatsapp-hover"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>{chapter.whatsappCta}</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="from-tank-to-tap"
      className="bg-mist text-ink"
    >
      {/* Section intro header above pinned track */}
      <div className="container-site pt-[72px] pb-10 lg:pt-[128px] lg:pb-12">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[660px]">
            <p
              className={`font-mono text-[13px] font-medium text-water-ink ${
                isRtl ? 'urdu-eyebrow' : 'tracking-[0.06em] uppercase'
              }`}
            >
              {copy.scene.eyebrow}
            </p>
            <h2 className="font-heading type-h2 mt-3 font-bold text-ink">
              {copy.scene.heading}
            </h2>
            <p className="font-body type-body mt-4 text-muted">
              {copy.scene.intro}
            </p>
          </div>
          <p className="font-mono text-[12px] text-muted">
            {copy.scene.confirmTag}
          </p>
        </div>
      </div>

      {/* Pinned scroll scene — 4 chapters (~100vh each) */}
      <div ref={containerRef} className="relative h-[320vh] md:h-[360vh]">
        <div className="sticky top-16 flex min-h-[calc(100svh-4rem)] flex-col justify-center py-5 md:top-[76px] md:min-h-[calc(100svh-76px)] md:py-10">
          <div className="container-site">
            <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-12">
              {/* House SVG column (left in EN, right in UR due to RTL grid flow) */}
              <div className="rounded-[20px] border border-line bg-white p-4 sm:p-6 lg:col-span-7">
                <HouseDiagram
                  copy={copy}
                  activeChapterIndex={activeIndex}
                  progress={progress}
                  reducedMotion={false}
                  onSelectChapter={jumpToChapter}
                />

                {/* Thin progress rail with 4 clickable dots */}
                <div className="mt-4 flex items-center gap-3 px-1">
                  <div className="relative h-0.5 flex-1 bg-line">
                    <div
                      className="absolute inset-y-0 start-0 bg-water transition-[width] duration-150"
                      style={{ width: `${Math.max(4, progress * 100)}%` }}
                    />
                  </div>
                  <div
                    className="flex items-center gap-2.5"
                    role="tablist"
                    aria-label={copy.scene.heading}
                  >
                    {CHAPTER_ORDER.map((id, idx) => {
                      const active = idx === activeIndex;
                      const reached = idx <= activeIndex;
                      return (
                        <button
                          key={id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          aria-label={`${copy.scene.chapters[idx].num}: ${copy.scene.chapters[idx].title}`}
                          onClick={() => jumpToChapter(idx)}
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[11px] font-medium tabular-nums transition-colors duration-200 ${
                            active
                              ? 'border-water bg-water text-white'
                              : reached
                              ? 'border-water bg-mist text-water-ink'
                              : 'border-line bg-white text-muted hover:border-water'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Active Chapter narrative column */}
              <div className="lg:col-span-5">
                <AnimatePresence mode="wait">
                  <motion.article
                    key={activeChapter.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-[20px] border border-line bg-white p-6 md:p-7"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-2xl font-medium text-water-ink tabular-nums md:text-3xl">
                        {activeChapter.num}
                      </span>
                      <span className="font-mono text-[12px] text-muted tabular-nums">
                        {activeIndex + 1} / 4
                      </span>
                    </div>

                    <h3 className="font-heading type-h3 mt-2 font-bold text-ink">
                      {activeChapter.title}
                    </h3>

                    <p className="font-body mt-2.5 text-[15px] leading-relaxed text-muted md:text-[16px]">
                      {activeChapter.line}
                    </p>

                    <div className="mt-5 border-t border-line pt-4">
                      <p className="font-mono text-[11px] font-medium tracking-[0.06em] text-muted uppercase">
                        {copy.scene.servicesHeading}
                      </p>
                      <ul className="mt-2.5 space-y-1.5 text-[15px] text-ink">
                        {activeServices.map((svc) => (
                          <li key={svc} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-copper"
                            />
                            <span>{svc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {activeChapter.notePrimary && (
                      <p className="mt-4 text-[14px] leading-relaxed text-muted">
                        {activeChapter.notePrimary}
                      </p>
                    )}

                    {activeChapter.noteSecondary && (
                      <p className="mt-2 text-[14px] font-medium leading-relaxed text-ink">
                        {activeChapter.noteSecondary}
                      </p>
                    )}

                    {activeChapter.safetyLine && (
                      <p className="mt-4 rounded-[12px] border border-copper/35 bg-cloud p-3.5 text-[13.5px] leading-relaxed text-ink">
                        {activeChapter.safetyLine}
                      </p>
                    )}

                    <div className="mt-6">
                      <a
                        href={buildWhatsAppUrl(
                          copy.whatsappMessages.chapter(
                            activeChapter.whatsappIntro,
                            activeServices
                          )
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackEvent('whatsapp_click', {
                            location: `scene_${activeChapter.id}`,
                          })
                        }
                        className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-[14px] bg-whatsapp px-5 text-[15px] font-semibold text-whatsapp-ink transition-colors duration-200 hover:bg-whatsapp-hover"
                      >
                        <WhatsAppIcon className="h-5 w-5 shrink-0" />
                        <span>{activeChapter.whatsappCta}</span>
                      </a>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Closing band right after chapter 4 */}
      <div className="container-site pb-[72px] pt-4 lg:pb-[128px] lg:pt-8">
        <div className="flex flex-col items-start justify-between gap-6 border-t border-line pt-10 md:flex-row md:items-center">
          <p className="font-heading text-2xl font-bold text-ink md:text-3xl">
            {copy.scene.closingLine}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={buildWhatsAppUrl(copy.whatsappMessages.hero)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { location: 'scene_closing' })}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-[14px] bg-whatsapp px-6 text-[16px] font-semibold text-whatsapp-ink transition-colors duration-200 hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              <span>{copy.scene.whatsappBtn}</span>
            </a>
            <a
              href={BUSINESS.phoneTel}
              onClick={() => trackEvent('phone_click', { location: 'scene_closing' })}
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-[14px] bg-copper px-6 text-[16px] font-semibold text-white transition-colors duration-200 hover:bg-copper-hover"
            >
              <Phone className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              <span className="tabular-nums" dir="ltr">
                {BUSINESS.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

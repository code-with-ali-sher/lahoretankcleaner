import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Star, X, Play } from 'lucide-react';
import { BUSINESS, type SiteCopy } from '../data/site';
import { GOOGLE_REVIEWS, OWNER_MEDIA, type OwnerMediaItem } from '../data/reviews';
import { WhatsAppIcon } from './Icons';
import { buildWhatsAppUrl, trackEvent } from '../lib/tracking';

interface ProofSectionProps {
  copy: SiteCopy;
}

export function ProofSection({ copy }: ProofSectionProps) {
  const reducedMotion = useReducedMotion();
  const isRtl = copy.dir === 'rtl';
  const [showAll, setShowAll] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<OwnerMediaItem | null>(null);

  const visibleReviews = showAll ? GOOGLE_REVIEWS : GOOGLE_REVIEWS.slice(0, 8);
  const hasRealGallery = OWNER_MEDIA.length >= 3;

  return (
    <section id="proof" className="section-pad bg-white text-ink">
      <div className="container-site">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[660px]"
        >
          <p
            className={`font-mono text-[13px] font-medium text-water-ink ${
              isRtl ? 'urdu-eyebrow' : 'tracking-[0.06em] uppercase'
            }`}
          >
            {copy.proof.eyebrow}
          </p>
          <h2 className="font-heading type-h2 mt-3 font-bold text-ink">
            {copy.proof.heading}
          </h2>
          <p className="font-body type-body mt-4 text-muted">
            {copy.proof.intro}
          </p>
        </motion.div>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-12">
          {/* Left: Honest Google rating summary */}
          <div className="rounded-[20px] border border-line bg-cloud p-7 lg:col-span-4">
            <p className="font-heading text-6xl font-bold leading-none text-ink tabular-nums md:text-7xl">
              {BUSINESS.ratingValue}
            </p>
            <div
              className="mt-4 flex items-center gap-1 text-[#D97706]"
              aria-label={`${BUSINESS.ratingValue} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" strokeWidth={1.5} aria-hidden="true" />
              ))}
            </div>
            <p className="font-body mt-3 text-[16px] font-medium text-ink tabular-nums">
              {copy.proof.ratingSubtitle}
            </p>
            <p className="mt-1 font-mono text-[12px] text-muted">
              {BUSINESS.googleListedName}
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <a
                href={BUSINESS.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-[14px] bg-night px-5 text-[15px] font-semibold text-white transition-colors duration-200 hover:bg-night-soft"
              >
                <span>{copy.proof.seeAllGoogle}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-[14px] border border-line bg-white px-5 text-[15px] font-semibold text-ink transition-colors duration-200 hover:bg-mist"
              >
                <span>{copy.proof.leaveReview}</span>
              </a>
            </div>
          </div>

          {/* Right: Verbatim reviews wall OR honest sync state (zero fabricated reviews) */}
          <div className="lg:col-span-8">
            {GOOGLE_REVIEWS.length > 0 ? (
              <>
                <div className="grid gap-5 md:grid-cols-2">
                  {visibleReviews.map((review) => (
                    <article
                      key={review.id}
                      className="flex flex-col justify-between rounded-[20px] border border-line bg-white p-7"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-heading text-[16px] font-semibold text-ink">
                            {review.authorName}
                          </p>
                          <span className="font-mono text-[12px] text-muted">
                            {copy.proof.viaGoogle}
                          </span>
                        </div>
                        <div
                          className="mt-2 flex items-center gap-0.5 text-[#D97706]"
                          aria-label={`${review.rating} out of 5 stars`}
                        >
                          {Array.from({ length: Math.round(review.rating) }).map((_, i) => (
                            <Star
                              key={i}
                              className="h-3.5 w-3.5 fill-current"
                              strokeWidth={1.5}
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <p className="font-body mt-4 whitespace-pre-line text-[15px] leading-relaxed text-ink">
                          {review.text}
                        </p>
                      </div>

                      {review.ownerReply && (
                        <div className="mt-5 border-t border-line pt-4">
                          <p className="font-mono text-[11px] font-medium uppercase tracking-wide text-muted">
                            {copy.proof.ownerReplyLabel}
                          </p>
                          <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                            {review.ownerReply}
                          </p>
                        </div>
                      )}
                    </article>
                  ))}
                </div>

                {GOOGLE_REVIEWS.length > 8 && (
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => setShowAll((prev) => !prev)}
                      className="inline-flex h-12 items-center rounded-[12px] border border-line bg-white px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-mist"
                    >
                      {showAll ? copy.proof.showLess : copy.proof.showMore}
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="rounded-[20px] border border-line bg-white p-7 md:p-9">
                <h3 className="font-heading text-xl font-bold text-ink">
                  {copy.proof.pendingTitle}
                </h3>
                <p className="font-body mt-3 max-w-[60ch] text-[16px] leading-relaxed text-muted">
                  {copy.proof.pendingBody}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={BUSINESS.googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-14 items-center justify-center gap-2 rounded-[14px] border border-line bg-cloud px-6 text-[15px] font-semibold text-ink transition-colors hover:bg-mist"
                  >
                    <span>{copy.proof.seeAllGoogle}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                  <a
                    href={buildWhatsAppUrl(copy.whatsappMessages.hero)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('whatsapp_click', { location: 'proof' })}
                    className="inline-flex h-14 items-center justify-center gap-2.5 rounded-[14px] bg-whatsapp px-6 text-[15px] font-semibold text-whatsapp-ink transition-colors hover:bg-whatsapp-hover"
                  >
                    <WhatsAppIcon className="h-5 w-5 shrink-0" />
                    <span>{copy.hero.whatsappBtn}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Owner-only real work gallery — renders ONLY when >= 3 sharp owner items exist */}
        {hasRealGallery && (
          <div className="mt-14 border-t border-line pt-12">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {OWNER_MEDIA.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="group relative overflow-hidden rounded-[20px] border border-line bg-cloud text-start"
                >
                  <img
                    src={item.type === 'video' ? item.poster || item.src : item.src}
                    alt={copy.locale === 'ur' ? item.altUr : item.altEn}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {item.type === 'video' && (
                    <span className="absolute inset-0 flex items-center justify-center bg-night/30 text-white">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-night">
                        <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                      </span>
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-night/90 p-4"
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close"
              className="absolute end-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-night"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="max-h-[86vh] max-w-4xl overflow-hidden rounded-[16px]" onClick={(e) => e.stopPropagation()}>
              {lightboxItem.type === 'video' ? (
                <video
                  src={lightboxItem.src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[86vh] w-auto"
                />
              ) : (
                <img
                  src={lightboxItem.src}
                  alt={copy.locale === 'ur' ? lightboxItem.altUr : lightboxItem.altEn}
                  className="max-h-[86vh] w-auto object-contain"
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

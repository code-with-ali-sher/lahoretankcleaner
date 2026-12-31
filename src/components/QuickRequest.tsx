import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import {
  AREAS,
  BUSINESS,
  SERVICES,
  type RequestGroupId,
  type SiteCopy,
} from '../data/site';
import { WhatsAppIcon } from './Icons';
import { buildWhatsAppUrl, trackEvent } from '../lib/tracking';

interface QuickRequestProps {
  copy: SiteCopy;
  selectedGroupFromHero: RequestGroupId | null;
  onHeroSelectionConsumed: () => void;
}

export function QuickRequest({
  copy,
  selectedGroupFromHero,
  onHeroSelectionConsumed,
}: QuickRequestProps) {
  const reducedMotion = useReducedMotion();
  const isRtl = copy.dir === 'rtl';

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [group, setGroup] = useState<RequestGroupId>('tank-cleaning');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'plastic-tank-cleaning',
  ]);
  const [tankType, setTankType] = useState<string>('plastic');
  const [unknownCapacity, setUnknownCapacity] = useState(false);
  const [selectedAreaId, setSelectedAreaId] = useState<string>('allama-iqbal-town');
  const [whenId, setWhenId] = useState<string>('flexible');

  useEffect(() => {
    if (!selectedGroupFromHero) return;
    setGroup(selectedGroupFromHero);
    const matching = SERVICES.filter((s) => s.requestGroup === selectedGroupFromHero).map(
      (s) => s.id
    );
    setSelectedServices(matching.length > 0 ? [matching[0]] : []);
    setStep(2);
    onHeroSelectionConsumed();
  }, [selectedGroupFromHero, onHeroSelectionConsumed]);

  const groupServices = useMemo(
    () => SERVICES.filter((s) => s.requestGroup === group),
    [group]
  );

  const toggleService = (serviceId: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const handleChooseGroup = (nextGroup: RequestGroupId) => {
    setGroup(nextGroup);
    const matching = SERVICES.filter((s) => s.requestGroup === nextGroup);
    setSelectedServices(matching.length > 0 ? [matching[0].id] : []);
    setStep(2);
  };

  const activeGroupObj = copy.quickRequest.groups.find((g) => g.id === group)!;
  const activeServiceLabels = SERVICES.filter((s) =>
    selectedServices.includes(s.id)
  ).map((s) => (copy.locale === 'ur' ? s.labelUr : s.labelEn));
  const activeTankTypeLabel =
    group === 'tank-cleaning'
      ? copy.quickRequest.tankTypes.find((t) => t.id === tankType)?.label
      : undefined;
  const activeAreaLabel =
    selectedAreaId === 'other'
      ? copy.quickRequest.otherArea
      : (() => {
          const found = AREAS.find((a) => a.id === selectedAreaId);
          return found ? (copy.locale === 'ur' ? found.ur : found.en) : copy.quickRequest.otherArea;
        })();
  const activeWhenLabel =
    copy.quickRequest.whenOptions.find((w) => w.id === whenId)?.label || '';

  const whatsappMessage = copy.whatsappMessages.request({
    group: activeGroupObj.label,
    services: activeServiceLabels,
    tankType: activeTankTypeLabel,
    unknownCapacity: group === 'tank-cleaning' ? unknownCapacity : false,
    area: activeAreaLabel,
    when: activeWhenLabel,
  });

  const ForwardIcon = isRtl ? ArrowLeft : ArrowRight;
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;

  return (
    <section
      id="quick-request"
      className="section-pad scroll-mt-16 bg-white text-ink"
    >
      <div className="container-site">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[680px]"
        >
          <p
            className={`font-mono text-[13px] font-medium text-water-ink ${
              isRtl ? 'urdu-eyebrow' : 'tracking-[0.06em] uppercase'
            }`}
          >
            {copy.quickRequest.eyebrow}
          </p>
          <h2 className="font-heading type-h2 mt-3 font-bold text-ink">
            {copy.quickRequest.heading}
          </h2>
          <p className="font-body type-body mt-4 text-muted">
            {copy.quickRequest.intro}
          </p>
        </motion.div>

        {/* Single clean card — 1px line border, 20px radius, 28px padding */}
        <div className="mt-10 rounded-[20px] border border-line bg-cloud p-6 md:p-8">
          {/* Progress indicator */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
            <div className="flex flex-wrap items-center gap-4 sm:gap-7" role="tablist" aria-label="Request steps">
              {([1, 2, 3] as const).map((s) => {
                const isActive = step === s;
                const isDone = step > s;
                return (
                  <button
                    key={s}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setStep(s)}
                    className={`inline-flex min-h-[40px] items-center gap-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-ink'
                        : isDone
                        ? 'text-water-ink hover:text-ink'
                        : 'text-muted hover:text-ink'
                    }`}
                  >
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border font-mono text-[12px] font-medium tabular-nums ${
                        isActive
                          ? 'border-water bg-water text-white'
                          : isDone
                          ? 'border-water bg-white text-water-ink'
                          : 'border-line bg-white text-muted'
                      }`}
                    >
                      {isDone ? <Check className="h-3.5 w-3.5" strokeWidth={2.2} /> : s}
                    </span>
                    <span className="whitespace-nowrap">
                      {copy.quickRequest.stepLabels[s - 1]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Animated step body */}
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-4 md:grid-cols-3"
              >
                {copy.quickRequest.groups.map((item) => {
                  const isSelected = group === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleChooseGroup(item.id)}
                      className={`flex min-h-[124px] flex-col justify-between rounded-[20px] bg-white p-7 text-start transition-colors duration-200 ${
                        isSelected
                          ? 'border-2 border-water'
                          : 'border border-line hover:border-water/60'
                      }`}
                    >
                      <div>
                        <span className="font-heading block text-[19px] font-semibold text-ink">
                          {item.label}
                        </span>
                        <span className="font-body mt-2 block text-[15px] text-muted">
                          {item.sub}
                        </span>
                      </div>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-water-ink">
                        <span>{copy.quickRequest.next}</span>
                        <ForwardIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </button>
                  );
                })}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-7"
              >
                <div>
                  <h3 className="font-heading text-lg font-semibold text-ink">
                    {copy.quickRequest.step2Heading}
                  </h3>
                  <p className="font-body mt-1 text-[15px] text-muted">
                    {copy.quickRequest.step2Hint}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {groupServices.map((svc) => {
                      const active = selectedServices.includes(svc.id);
                      const label = copy.locale === 'ur' ? svc.labelUr : svc.labelEn;
                      return (
                        <button
                          key={svc.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleService(svc.id)}
                          className={`inline-flex min-h-[48px] items-center gap-2 rounded-[14px] px-4 py-2.5 text-[15px] font-medium transition-colors duration-200 ${
                            active
                              ? 'border-2 border-water bg-mist text-ink'
                              : 'border border-line bg-white text-ink hover:border-water/60'
                          }`}
                        >
                          {active && (
                            <Check className="h-4 w-4 shrink-0 text-water-ink" strokeWidth={2.2} />
                          )}
                          <span>{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {group === 'tank-cleaning' && (
                  <div className="border-t border-line pt-6">
                    <p className="font-heading text-[16px] font-semibold text-ink">
                      {copy.quickRequest.tankTypeLabel}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {copy.quickRequest.tankTypes.map((tt) => {
                        const active = tankType === tt.id;
                        return (
                          <button
                            key={tt.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setTankType(tt.id)}
                            className={`inline-flex min-h-[46px] items-center rounded-[12px] px-4 text-[15px] font-medium transition-colors duration-200 ${
                              active
                                ? 'border-2 border-water bg-mist text-ink'
                                : 'border border-line bg-white text-ink hover:border-water/60'
                            }`}
                          >
                            {tt.label}
                          </button>
                        );
                      })}
                    </div>

                    <label className="mt-5 flex min-h-[44px] cursor-pointer items-center gap-3 text-[15px] text-ink">
                      <input
                        type="checkbox"
                        checked={unknownCapacity}
                        onChange={(e) => setUnknownCapacity(e.target.checked)}
                        className="h-5 w-5 rounded border-line text-water accent-water"
                      />
                      <span>{copy.quickRequest.unknownCapacity}</span>
                    </label>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex h-12 items-center gap-2 rounded-[12px] px-4 text-[15px] font-medium text-muted hover:text-ink"
                  >
                    <BackIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>{copy.quickRequest.back}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="inline-flex h-14 items-center gap-2.5 rounded-[14px] bg-night px-7 text-[16px] font-semibold text-white transition-colors duration-200 hover:bg-night-soft"
                  >
                    <span>{copy.quickRequest.next}</span>
                    <ForwardIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="grid gap-8 lg:grid-cols-12"
              >
                <div className="space-y-7 lg:col-span-7">
                  <div>
                    <h3 className="font-heading text-lg font-semibold text-ink">
                      {copy.quickRequest.step3AreaLabel}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {AREAS.map((area) => {
                        const active = selectedAreaId === area.id;
                        return (
                          <button
                            key={area.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setSelectedAreaId(area.id)}
                            className={`inline-flex min-h-[44px] items-center rounded-[12px] px-3.5 text-[14px] font-medium transition-colors duration-200 ${
                              active
                                ? 'border-2 border-water bg-mist text-ink'
                                : 'border border-line bg-white text-ink hover:border-water/60'
                            }`}
                          >
                            {copy.locale === 'ur' ? area.ur : area.en}
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        aria-pressed={selectedAreaId === 'other'}
                        onClick={() => setSelectedAreaId('other')}
                        className={`inline-flex min-h-[44px] items-center rounded-[12px] px-3.5 text-[14px] font-medium transition-colors duration-200 ${
                          selectedAreaId === 'other'
                            ? 'border-2 border-water bg-mist text-ink'
                            : 'border border-line bg-white text-ink hover:border-water/60'
                        }`}
                      >
                        {copy.quickRequest.otherArea}
                      </button>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-heading text-lg font-semibold text-ink">
                      {copy.quickRequest.whenLabel}
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2.5">
                      {copy.quickRequest.whenOptions.map((opt) => {
                        const active = whenId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => setWhenId(opt.id)}
                            className={`inline-flex min-h-[46px] items-center rounded-[12px] px-4 text-[15px] font-medium transition-colors duration-200 ${
                              active
                                ? 'border-2 border-water bg-mist text-ink'
                                : 'border border-line bg-white text-ink hover:border-water/60'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex h-11 items-center gap-2 text-[15px] font-medium text-muted hover:text-ink"
                  >
                    <BackIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                    <span>{copy.quickRequest.back}</span>
                  </button>
                </div>

                {/* Summary panel */}
                <div className="flex flex-col justify-between rounded-[20px] border border-line bg-white p-6 md:p-7 lg:col-span-5">
                  <div>
                    <p className="font-heading text-[18px] font-semibold text-ink">
                      {copy.quickRequest.summaryTitle}
                    </p>
                    <dl className="mt-4 divide-y divide-line text-[15px]">
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-muted">{copy.quickRequest.summaryGroup}</dt>
                        <dd className="font-medium text-ink text-end">{activeGroupObj.label}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="shrink-0 text-muted">{copy.quickRequest.summaryServices}</dt>
                        <dd className="font-medium text-ink text-end">
                          {activeServiceLabels.length > 0
                            ? activeServiceLabels.join(', ')
                            : '—'}
                        </dd>
                      </div>
                      {activeTankTypeLabel && (
                        <div className="flex justify-between gap-4 py-2.5">
                          <dt className="text-muted">{copy.quickRequest.summaryTankType}</dt>
                          <dd className="font-medium text-ink text-end">{activeTankTypeLabel}</dd>
                        </div>
                      )}
                      {group === 'tank-cleaning' && unknownCapacity && (
                        <div className="flex justify-between gap-4 py-2.5">
                          <dt className="text-muted">{copy.quickRequest.summaryCapacity}</dt>
                          <dd className="font-medium text-ink text-end">
                            {copy.quickRequest.unknownCapacityNote}
                          </dd>
                        </div>
                      )}
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-muted">{copy.quickRequest.summaryArea}</dt>
                        <dd className="font-medium text-ink text-end">{activeAreaLabel}</dd>
                      </div>
                      <div className="flex justify-between gap-4 py-2.5">
                        <dt className="text-muted">{copy.quickRequest.summaryWhen}</dt>
                        <dd className="font-medium text-ink text-end">{activeWhenLabel}</dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6">
                    <a
                      href={buildWhatsAppUrl(whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => {
                        trackEvent('quick_request_submit', { group, area: selectedAreaId });
                        trackEvent('whatsapp_click', { location: 'quick_request' });
                      }}
                      className="inline-flex h-14 w-full items-center justify-center gap-2.5 rounded-[14px] bg-whatsapp px-6 text-[16px] font-semibold text-whatsapp-ink transition-colors duration-200 hover:bg-whatsapp-hover"
                    >
                      <WhatsAppIcon className="h-5 w-5 shrink-0" />
                      <span>{copy.quickRequest.sendWhatsApp}</span>
                    </a>
                    <p className="mt-3 text-center text-[13px] text-muted">
                      {copy.quickRequest.photoNote}
                    </p>
                    <p className="mt-2 text-center text-[14px]">
                      <a
                        href={BUSINESS.phoneTel}
                        onClick={() => trackEvent('phone_click', { location: 'quick_request' })}
                        className="inline-flex items-center gap-1.5 font-medium text-copper hover:underline"
                      >
                        <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                        <span>{copy.quickRequest.orCallUs}</span>
                      </a>
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

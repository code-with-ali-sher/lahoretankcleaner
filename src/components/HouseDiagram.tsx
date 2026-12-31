import React from 'react';
import { type ChapterId, type SiteCopy } from '../data/site';

interface HouseDiagramProps {
  copy: SiteCopy;
  activeChapterIndex: number; // 0..3
  /** Normalized scroll progress 0..1 across the 4 chapters */
  progress: number;
  reducedMotion: boolean;
  onSelectChapter: (index: number) => void;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

export function HouseDiagram({
  copy,
  activeChapterIndex,
  progress,
  reducedMotion,
  onSelectChapter,
}: HouseDiagramProps) {
  const isRtl = copy.dir === 'rtl';
  const effectiveProgress = reducedMotion ? 1 : clamp01(progress);

  // Per-stage progressive fills (earlier stops remain filled)
  const tankFill = clamp01(effectiveProgress / 0.22);
  const riserFill = clamp01((effectiveProgress - 0.04) / 0.16);
  const kitchenPipeFill = clamp01((effectiveProgress - 0.24) / 0.2);
  const bathroomPipeFill = clamp01((effectiveProgress - 0.48) / 0.2);
  const geyserPipeFill = clamp01((effectiveProgress - 0.72) / 0.22);

  const chapterIds: ChapterId[] = ['tank', 'pipes', 'bathroom', 'hot-water'];
  const activeId = chapterIds[activeChapterIndex] ?? 'tank';

  const handleKeyDown = (idx: number) => (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectChapter(idx);
    }
  };

  // Architectural coordinates are drawn in LTR space 0..640 x 0..480.
  // In Urdu RTL, geometry is mirrored horizontally so water flows right-to-left.
  const labelX = (x: number) => (isRtl ? 640 - x : x);

  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 640 480"
        className="h-auto w-full max-h-[38vh] lg:max-h-[560px] select-none overflow-visible"
        role="group"
        aria-label={copy.scene.heading}
      >
        <defs>
          {/* Clip paths for tanks */}
          <clipPath id="roof-tank-interior">
            <rect x="196" y="64" width="76" height="68" rx="4" />
          </clipPath>
          <clipPath id="ug-tank-interior">
            <rect x="44" y="378" width="110" height="68" rx="3" />
          </clipPath>
          <clipPath id="geyser-interior">
            <rect x="442" y="176" width="44" height="72" rx="14" />
          </clipPath>
          <clipPath id="flush-interior">
            <rect x="458" y="216" width="18" height="24" rx="2" />
          </clipPath>
          <linearGradient id="hot-water-grad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#1E88E5" />
            <stop offset="55%" stopColor="#3B9AE8" />
            <stop offset="100%" stopColor="#A8541F" />
          </linearGradient>
        </defs>

        {/* Mirrored geometry group for RTL */}
        <g transform={isRtl ? 'translate(640, 0) scale(-1, 1)' : undefined}>
          {/* Ground & earth cross-section */}
          <line x1="16" y1="362" x2="624" y2="362" stroke="#0A1A2B" strokeWidth="2" />
          <rect x="26" y="362" width="146" height="98" fill="#DCE9F3" opacity="0.55" />

          {/* Underground tank excavation border */}
          <rect
            x="38"
            y="372"
            width="122"
            height="80"
            rx="4"
            fill="#F5F9FC"
            stroke="#0A1A2B"
            strokeWidth="1.75"
          />
          {/* Inspection hatch lid on ground */}
          <rect x="78" y="357" width="42" height="6" rx="1.5" fill="#0A1A2B" />

          {/* Main 2-storey house silhouette */}
          <rect
            x="184"
            y="148"
            width="370"
            height="214"
            fill="#FFFFFF"
            stroke="#0A1A2B"
            strokeWidth="2"
          />
          {/* Roof parapet walls */}
          <path
            d="M184 148 L184 128 L194 128 L194 140 L544 140 L544 128 L554 128 L554 148"
            fill="#F5F9FC"
            stroke="#0A1A2B"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          {/* First floor concrete slab */}
          <rect x="184" y="256" width="370" height="8" fill="#E9F4FB" stroke="#0A1A2B" strokeWidth="1.5" />
          {/* Internal room divider walls */}
          <line x1="330" y1="148" x2="330" y2="256" stroke="#0A1A2B" strokeWidth="1.25" strokeDasharray="0" />
          <line x1="330" y1="264" x2="330" y2="362" stroke="#0A1A2B" strokeWidth="1.25" />

          {/* Quiet architectural room accents (windows, door, table line) */}
          <rect x="208" y="176" width="50" height="44" fill="#F5F9FC" stroke="#52657A" strokeWidth="1.2" />
          <line x1="233" y1="176" x2="233" y2="220" stroke="#52657A" strokeWidth="1" />
          <rect x="492" y="294" width="38" height="68" fill="#F5F9FC" stroke="#52657A" strokeWidth="1.2" />

          {/* Concrete plinth for rooftop tank */}
          <rect x="192" y="132" width="84" height="14" fill="#DCE9F3" stroke="#0A1A2B" strokeWidth="1.4" />

          {/* ==================== WATER FILL INSIDE TANKS ==================== */}
          {/* Underground tank animated water */}
          <g clipPath="url(#ug-tank-interior)">
            <rect
              x="42"
              y={446 - tankFill * 58}
              width="114"
              height={tankFill * 62}
              fill="#1E88E5"
              fillOpacity={0.28 + tankFill * 0.42}
            />
            {tankFill > 0.08 && (
              <line
                x1="44"
                y1={446 - tankFill * 58}
                x2="154"
                y2={446 - tankFill * 58}
                stroke="#1E88E5"
                strokeWidth="2"
              />
            )}
          </g>

          {/* Rooftop black corrugated tank body */}
          <rect
            x="196"
            y="64"
            width="76"
            height="68"
            rx="4"
            fill="#F5F9FC"
            stroke="#0A1A2B"
            strokeWidth="2"
          />
          {/* Tank lid */}
          <rect x="218" y="54" width="32" height="10" rx="2" fill="#0A1A2B" />

          {/* Rooftop tank animated water */}
          <g clipPath="url(#roof-tank-interior)">
            <rect
              x="194"
              y={132 - tankFill * 60}
              width="80"
              height={tankFill * 64}
              fill="#1E88E5"
              fillOpacity={0.25 + tankFill * 0.55}
            />
            {tankFill > 0.08 && (
              <line
                x1="196"
                y1={132 - tankFill * 60}
                x2="272"
                y2={132 - tankFill * 60}
                stroke="#1565C0"
                strokeWidth="2"
              />
            )}
          </g>
          {/* Corrugation ribs */}
          <path
            d="M196 80h76M196 96h76M196 112h76"
            stroke="#0A1A2B"
            strokeWidth="1.2"
            strokeOpacity="0.4"
          />

          {/* ==================== COPPER PIPE NETWORK (BASE) ==================== */}
          {/* Riser from underground tank to rooftop tank */}
          <path
            d="M150 412 L172 412 L172 78 L196 78"
            fill="none"
            stroke="#A8541F"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Main supply downcomer from rooftop tank down inside central wall shaft */}
          <path
            d="M272 120 L318 120 L318 308 L266 308"
            fill="none"
            stroke="#A8541F"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Branch to bathroom (upper floor) */}
          <path
            d="M318 188 L372 188 L372 168 M346 188 L346 218 M372 188 L412 188 L412 224"
            fill="none"
            stroke="#A8541F"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Branch to geyser + hot water output to bathroom shower */}
          <path
            d="M412 188 L452 188 M476 188 L508 188 L508 164 L388 164"
            fill="none"
            stroke="#A8541F"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Inner pale copper channel */}
          <path
            d="M150 412 L172 412 L172 78 L196 78 M272 120 L318 120 L318 308 L266 308 M318 188 L372 188 L372 168 M346 188 L346 218 M372 188 L412 188 L412 224 M412 188 L452 188 M476 188 L508 188 L508 164 L388 164"
            fill="none"
            stroke="#F5F9FC"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.6"
          />

          {/* ==================== ANIMATED BLUE WATER FLOW ==================== */}
          {/* Riser flow (Chapter 01) */}
          <path
            d="M150 412 L172 412 L172 78 L196 78"
            pathLength={100}
            fill="none"
            stroke="#1E88E5"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="100"
            strokeDashoffset={100 - riserFill * 100}
          />
          {/* Kitchen downcomer flow (Chapter 02) */}
          <path
            d="M272 120 L318 120 L318 308 L266 308"
            pathLength={100}
            fill="none"
            stroke="#1E88E5"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="100"
            strokeDashoffset={100 - kitchenPipeFill * 100}
          />
          {/* Bathroom branch flow (Chapter 03) */}
          <path
            d="M318 188 L372 188 L372 168 M346 188 L346 218 M372 188 L412 188 L412 224"
            pathLength={100}
            fill="none"
            stroke="#1E88E5"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="100"
            strokeDashoffset={100 - bathroomPipeFill * 100}
          />
          {/* Geyser & hot water return flow (Chapter 04) */}
          <path
            d="M412 188 L452 188 M476 188 L508 188 L508 164 L388 164"
            pathLength={100}
            fill="none"
            stroke="url(#hot-water-grad)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="100"
            strokeDashoffset={100 - geyserPipeFill * 100}
          />

          {/* Subtle shimmer overlay on the currently active pipe */}
          {!reducedMotion && activeId === 'tank' && (
            <path
              d="M150 412 L172 412 L172 78 L196 78"
              fill="none"
              stroke="#E9F4FB"
              strokeWidth="1.5"
              strokeDasharray="6 18"
              className="pipe-flow-active"
              strokeLinecap="round"
            />
          )}
          {!reducedMotion && activeId === 'pipes' && (
            <path
              d="M272 120 L318 120 L318 308 L266 308"
              fill="none"
              stroke="#E9F4FB"
              strokeWidth="1.5"
              strokeDasharray="6 18"
              className="pipe-flow-active"
              strokeLinecap="round"
            />
          )}
          {!reducedMotion && activeId === 'bathroom' && (
            <path
              d="M318 188 L372 188 L372 168 M372 188 L412 188 L412 224"
              fill="none"
              stroke="#E9F4FB"
              strokeWidth="1.5"
              strokeDasharray="6 18"
              className="pipe-flow-active"
              strokeLinecap="round"
            />
          )}
          {!reducedMotion && activeId === 'hot-water' && (
            <path
              d="M412 188 L452 188 M476 188 L508 188 L508 164 L388 164"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              strokeDasharray="6 18"
              className="pipe-flow-active"
              strokeLinecap="round"
            />
          )}

          {/* ==================== FIXTURES ==================== */}
          {/* Ground floor kitchen sink & water tap */}
          <g>
            {/* Cabinet counter */}
            <rect x="208" y="320" width="84" height="42" fill="#F5F9FC" stroke="#0A1A2B" strokeWidth="1.5" />
            {/* Sink basin */}
            <path d="M236 320 L236 332 L272 332 L272 320" fill="#E9F4FB" stroke="#0A1A2B" strokeWidth="1.4" />
            {/* Curved kitchen tap spout */}
            <path d="M266 308 L266 298 Q256 294 252 308" fill="none" stroke="#0A1A2B" strokeWidth="2.4" strokeLinecap="round" />
            {/* Water stream into basin when active/filled */}
            {kitchenPipeFill > 0.72 && (
              <line
                x1="252"
                y1="311"
                x2="252"
                y2="331"
                stroke="#1E88E5"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={reducedMotion ? undefined : '4 3'}
              />
            )}
          </g>

          {/* Upper floor bathroom fixtures */}
          <g>
            {/* Overhead bath shower arm & head */}
            <path d="M372 168 L388 168" stroke="#0A1A2B" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M364 173 L380 173 L376 167 L368 167 Z" fill="#0A1A2B" />
            {/* Shower spray lines when bathroom pipe is filled */}
            {bathroomPipeFill > 0.65 && (
              <g stroke="#1E88E5" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.85">
                <line x1="366" y1="178" x2="362" y2="208" strokeDasharray="3 4" />
                <line x1="372" y1="178" x2="372" y2="214" strokeDasharray="3 4" />
                <line x1="378" y1="178" x2="382" y2="208" strokeDasharray="3 4" />
              </g>
            )}

            {/* Hand shower bracket & hose */}
            <path
              d="M346 218 C346 232 338 232 338 220"
              fill="none"
              stroke="#0A1A2B"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="346" cy="214" r="3" fill="#0A1A2B" />

            {/* Commode seat & flush tank */}
            <rect
              x="404"
              y="220"
              width="18"
              height="20"
              rx="2"
              fill="#F5F9FC"
              stroke="#0A1A2B"
              strokeWidth="1.5"
            />
            {bathroomPipeFill > 0.78 && (
              <rect
                x="406"
                y="226"
                width="14"
                height="12"
                rx="1"
                fill="#1E88E5"
                fillOpacity="0.6"
              />
            )}
            <path
              d="M404 240 L432 240 Q432 252 418 252 L408 252 L404 240 Z"
              fill="#FFFFFF"
              stroke="#0A1A2B"
              strokeWidth="1.5"
            />
            <rect x="408" y="252" width="14" height="4" fill="#DCE9F3" stroke="#0A1A2B" strokeWidth="1.2" />
          </g>

          {/* Geyser mounted on upper floor right bay */}
          <g>
            <rect
              x="442"
              y="176"
              width="44"
              height="72"
              rx="14"
              fill="#FFFFFF"
              stroke="#0A1A2B"
              strokeWidth="2"
            />
            {/* Geyser animated fill */}
            <g clipPath="url(#geyser-interior)">
              <rect
                x="440"
                y={248 - geyserPipeFill * 68}
                width="48"
                height={geyserPipeFill * 72}
                fill="url(#hot-water-grad)"
                fillOpacity={0.2 + geyserPipeFill * 0.55}
              />
            </g>
            {/* Indicator dial line */}
            <circle cx="464" cy="230" r="4.5" fill={geyserPipeFill > 0.4 ? '#A8541F' : '#52657A'} />
            <rect x="454" y="190" width="20" height="4" rx="2" fill="#0A1A2B" fillOpacity="0.22" />
          </g>

          {/* ==================== ACTIVE FIXTURE HIGHLIGHT OUTLINES ==================== */}
          {/* Chapter 01: Tanks */}
          <g
            role="button"
            tabIndex={0}
            aria-label={`${copy.scene.diagramLabels.ariaPrefix} 01: ${copy.scene.chapters[0].title}`}
            onClick={() => onSelectChapter(0)}
            onKeyDown={handleKeyDown(0)}
            className="cursor-pointer outline-none"
          >
            <rect
              x="184"
              y="46"
              width="100"
              height="94"
              rx="10"
              fill={activeId === 'tank' ? 'rgba(30,136,229,0.08)' : 'transparent'}
              stroke={activeId === 'tank' ? '#1E88E5' : 'transparent'}
              strokeWidth="2"
            />
            <rect
              x="28"
              y="364"
              width="142"
              height="96"
              rx="10"
              fill={activeId === 'tank' ? 'rgba(30,136,229,0.08)' : 'transparent'}
              stroke={activeId === 'tank' ? '#1E88E5' : 'transparent'}
              strokeWidth="2"
            />
          </g>

          {/* Chapter 02: Pipes & kitchen tap */}
          <g
            role="button"
            tabIndex={0}
            aria-label={`${copy.scene.diagramLabels.ariaPrefix} 02: ${copy.scene.chapters[1].title}`}
            onClick={() => onSelectChapter(1)}
            onKeyDown={handleKeyDown(1)}
            className="cursor-pointer outline-none"
          >
            <rect
              x="202"
              y="286"
              width="126"
              height="74"
              rx="10"
              fill={activeId === 'pipes' ? 'rgba(30,136,229,0.08)' : 'transparent'}
              stroke={activeId === 'pipes' ? '#1E88E5' : 'transparent'}
              strokeWidth="2"
            />
          </g>

          {/* Chapter 03: Bathroom */}
          <g
            role="button"
            tabIndex={0}
            aria-label={`${copy.scene.diagramLabels.ariaPrefix} 03: ${copy.scene.chapters[2].title}`}
            onClick={() => onSelectChapter(2)}
            onKeyDown={handleKeyDown(2)}
            className="cursor-pointer outline-none"
          >
            <rect
              x="334"
              y="156"
              width="102"
              height="100"
              rx="10"
              fill={activeId === 'bathroom' ? 'rgba(30,136,229,0.08)' : 'transparent'}
              stroke={activeId === 'bathroom' ? '#1E88E5' : 'transparent'}
              strokeWidth="2"
            />
          </g>

          {/* Chapter 04: Geyser */}
          <g
            role="button"
            tabIndex={0}
            aria-label={`${copy.scene.diagramLabels.ariaPrefix} 04: ${copy.scene.chapters[3].title}`}
            onClick={() => onSelectChapter(3)}
            onKeyDown={handleKeyDown(3)}
            className="cursor-pointer outline-none"
          >
            <rect
              x="436"
              y="168"
              width="58"
              height="88"
              rx="12"
              fill={activeId === 'hot-water' ? 'rgba(30,136,229,0.08)' : 'transparent'}
              stroke={activeId === 'hot-water' ? '#1E88E5' : 'transparent'}
              strokeWidth="2"
            />
          </g>
        </g>

        {/* ==================== UN-MIRRORED LABELS ==================== */}
        <g
          className="text-[11px] font-medium"
          style={{
            fontFamily:
              copy.locale === 'ur'
                ? 'var(--font-urdu-body)'
                : 'var(--font-mono)',
          }}
        >
          <text
            x={labelX(234)}
            y="38"
            textAnchor="middle"
            fill={activeId === 'tank' ? '#1565C0' : '#52657A'}
          >
            {copy.scene.diagramLabels.roofTank}
          </text>
          <text
            x={labelX(99)}
            y="474"
            textAnchor="middle"
            fill={activeId === 'tank' ? '#1565C0' : '#52657A'}
          >
            {copy.scene.diagramLabels.undergroundTank}
          </text>
          <text
            x={labelX(265)}
            y="380"
            textAnchor="middle"
            fill={activeId === 'pipes' ? '#1565C0' : '#52657A'}
          >
            {copy.scene.diagramLabels.pipesAndTap}
          </text>
          <text
            x={labelX(385)}
            y="148"
            textAnchor="middle"
            fill={activeId === 'bathroom' ? '#1565C0' : '#52657A'}
          >
            {copy.scene.diagramLabels.bathroom}
          </text>
          <text
            x={labelX(486)}
            y="270"
            textAnchor="middle"
            fill={activeId === 'hot-water' ? '#1565C0' : '#52657A'}
          >
            {copy.scene.diagramLabels.geyser}
          </text>
        </g>
      </svg>
    </div>
  );
}

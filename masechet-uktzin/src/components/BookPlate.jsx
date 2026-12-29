import React from 'react';
import { HALACHA_CATEGORIES } from '../data/halachaCategories';
import { formatHebrew } from '../utils/hebrew';

const DEFAULT_CAT = HALACHA_CATEGORIES.ochel || Object.values(HALACHA_CATEGORIES)[0];
const PARCHMENT_BG = '#FDFAF2';
const GOLD_RULE = '#C8A252';

function resolveBadgeClass(badgeText, fallbackVariant) {
  if (!badgeText) return fallbackVariant;
  if (badgeText.startsWith('איור לפירוש')) return 'source-badge--bartenura';
  if (badgeText.includes('ולפירוש')) return 'source-badge--both';
  return 'source-badge--mishnah';
}

function renderSvgMedallion(medallion, showNikud) {
  if (!medallion) return null;
  const cx = medallion.x ?? 500;
  const cy = medallion.y ?? 375;
  const rx = medallion.rx ?? 148;
  const ry = medallion.ry ?? 92;
  const color = (HALACHA_CATEGORIES[medallion.category] || DEFAULT_CAT).color;
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={PARCHMENT_BG} stroke={GOLD_RULE} strokeWidth="1.6" />
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx - 7}
        ry={ry - 7}
        fill="none"
        stroke={color}
        strokeWidth="0.95"
        strokeDasharray="3 3"
      />
      <text
        x={cx}
        y={cy - 16}
        textAnchor="middle"
        direction="rtl"
        unicodeBidi="plaintext"
        fontSize="36"
        fontWeight="400"
        fontFamily="var(--font-display)"
        fill={color}
      >
        {formatHebrew(medallion.title, showNikud)}
      </text>
      {medallion.sub1 && (
        <text
          x={cx}
          y={cy + 14}
          textAnchor="middle"
          direction="rtl"
          unicodeBidi="plaintext"
          fontSize="19"
          fontWeight="700"
          fontFamily="var(--font-torah)"
          fill="#241B12"
        >
          {formatHebrew(medallion.sub1, showNikud)}
        </text>
      )}
      {medallion.sub2 && (
        <text
          x={cx}
          y={cy + 39}
          textAnchor="middle"
          direction="rtl"
          unicodeBidi="plaintext"
          fontSize="14.5"
          fontWeight="400"
          fontFamily="var(--font-ui)"
          fill="#6F5B3E"
        >
          {formatHebrew(medallion.sub2, showNikud)}
        </text>
      )}
    </g>
  );
}

function renderSvgOverlayArrows(arrows) {
  if (!arrows || arrows.length === 0) return null;
  return arrows.map((a, idx) => {
    const color = (HALACHA_CATEGORIES[a.category] || DEFAULT_CAT).color;
    return (
      <g key={idx}>
        <line
          x1={a.x1}
          y1={a.y1}
          x2={a.x2}
          y2={a.y2}
          stroke={color}
          strokeWidth={a.width ? Math.min(a.width, 2.2) : 1.8}
          strokeOpacity="0.86"
          strokeDasharray={a.dashed ? '5 4' : undefined}
        />
        {a.endArrow !== false && (
          <circle cx={a.x2} cy={a.y2} r="4.6" fill={PARCHMENT_BG} stroke={color} strokeWidth="1.9" />
        )}
        {a.startArrow && (
          <circle cx={a.x1} cy={a.y1} r="4.6" fill={PARCHMENT_BG} stroke={color} strokeWidth="1.9" />
        )}
      </g>
    );
  });
}

/**
 * Clean, museum-ledger unboxed callout plate ("ירושלים המוארת").
 * Fine hairline leader lines, hollow parchment target rings, sculpted Bellefair titles,
 * antique-gold ledger hairlines, and crisp parchment halo for universal legibility.
 */
export function OverviewBookPlate({ plate, showNikud, compact = false }) {
  const isTopBottom = plate.layout === 'top-bottom' || (!plate.callouts && plate.labels);
  const badgeText = plate.sourceBadge || plate.badge || 'איור למשנה';
  const badgeVariant = resolveBadgeClass(badgeText, 'source-badge--mishnah');

  return (
    <figure className="overview-plate-card" style={{ margin: 0 }}>
      <div className="plate-header-strip">
        <span className={`source-badge ${badgeVariant}`}>{badgeText}</span>
        {plate.dhRef && (
          <span className="plate-dh-ref">{formatHebrew(plate.dhRef, showNikud)}</span>
        )}
        {plate.topBanner && (
          <span className="plate-top-banner">{formatHebrew(plate.topBanner, showNikud)}</span>
        )}
      </div>
      <div
        className={`overview-plate-stage ${compact ? 'overview-plate-stage--compact' : ''} ${
          plate.stageSize === 'sm' ? 'overview-plate-stage--sm' : ''
        }`}
      >
        <img src={plate.image} alt={plate.caption} className="botanical-img" />
        <svg
          className="botanical-svg"
          viewBox={plate.viewBox}
          role="img"
          aria-label={plate.caption}
        >
          {renderSvgOverlayArrows(plate.arrows)}
          {renderSvgMedallion(plate.centerMedallion, showNikud)}
          {isTopBottom
            ? (plate.labels || []).map((lbl, idx) => {
                const cat = HALACHA_CATEGORIES[lbl.category] || DEFAULT_CAT;
                const cleanLabel = formatHebrew(lbl.text, showNikud);
                const strippedLen = lbl.text.replace(
                  /[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g,
                  ''
                ).length;
                const baseFontSize = lbl.fontSize || 20;
                const fontSize = Math.min(30, Math.round(baseFontSize * 1.32));
                const charFactor = fontSize * 0.48;
                const pillW =
                  lbl.width || Math.min(445, Math.max(162, strippedLen * charFactor + 26));
                const pillH = lbl.height || 42;
                const pillX = Math.min(
                  Math.max(12, lbl.pos.x - pillW / 2),
                  1000 - pillW - 12
                );
                const centerX = pillX + pillW / 2;
                const ruleY = lbl.pos.y + Math.round(fontSize * 0.46);
                const textY = lbl.pos.y + Math.round(fontSize * 0.22);
                const hasTarget = Boolean(lbl.target);
                const targetBelow = hasTarget && lbl.target.y > lbl.pos.y;
                const connectY = targetBelow ? ruleY + 2 : lbl.pos.y - Math.round(fontSize * 0.72);
                const connectX = centerX;

                return (
                  <g key={idx} className="svg-ledger-callout">
                    {hasTarget && (
                      <>
                        <line
                          x1={lbl.target.x}
                          y1={lbl.target.y}
                          x2={connectX}
                          y2={connectY}
                          stroke={cat.color}
                          strokeWidth="1.65"
                          strokeOpacity="0.9"
                        />
                        <circle
                          cx={lbl.target.x}
                          cy={lbl.target.y}
                          r="5.4"
                          fill={PARCHMENT_BG}
                          stroke={cat.color}
                          strokeWidth="2.2"
                        />
                      </>
                    )}
                    <rect
                      x={pillX}
                      y={lbl.pos.y - pillH / 2}
                      width={pillW}
                      height={pillH}
                      rx="6"
                      fill="none"
                      stroke="none"
                    />
                    <line
                      x1={pillX + 10}
                      y1={ruleY}
                      x2={pillX + pillW - 10}
                      y2={ruleY}
                      stroke={GOLD_RULE}
                      strokeWidth="1.5"
                    />
                    <text
                      x={centerX}
                      y={textY}
                      textAnchor="middle"
                      direction="rtl"
                      unicodeBidi="plaintext"
                      fontSize={fontSize}
                      fontWeight="400"
                      fontFamily="var(--font-display)"
                      fill={cat.color}
                      stroke={PARCHMENT_BG}
                      strokeWidth="6.5"
                      strokeLinejoin="round"
                      paintOrder="stroke"
                    >
                      {cleanLabel}
                    </text>
                  </g>
                );
              })
            : (plate.callouts || []).map((c) => {
                const cat = HALACHA_CATEGORIES[c.category] || DEFAULT_CAT;
                const isRight = c.side === 'right';
                const pillW = 248;
                const pillH = 54;
                const pillX = isRight ? 730 : 22;
                const pillY = c.y - pillH / 2;
                const lineEndX = isRight ? pillX + 6 : pillX + pillW - 6;

                return (
                  <g key={c.id} className="svg-ledger-callout">
                    <polyline
                      points={`${c.target.x},${c.target.y} ${c.elbow.x},${c.elbow.y} ${lineEndX},${c.y}`}
                      fill="none"
                      stroke={cat.color}
                      strokeWidth="1.3"
                      strokeOpacity="0.85"
                    />
                    <circle
                      cx={c.target.x}
                      cy={c.target.y}
                      r="4.8"
                      fill={PARCHMENT_BG}
                      stroke={cat.color}
                      strokeWidth="1.9"
                    />
                    <rect
                      x={pillX}
                      y={pillY}
                      width={pillW}
                      height={pillH}
                      rx="6"
                      fill="none"
                      stroke="none"
                    />
                    <line
                      x1={pillX + 12}
                      y1={c.y + 4}
                      x2={pillX + pillW - 12}
                      y2={c.y + 4}
                      stroke={GOLD_RULE}
                      strokeWidth="1.4"
                    />
                    <text
                      x={pillX + pillW / 2}
                      y={c.y - 5}
                      textAnchor="middle"
                      direction="rtl"
                      unicodeBidi="plaintext"
                      fontSize="25"
                      fontWeight="400"
                      fontFamily="var(--font-display)"
                      fill="#241B12"
                      stroke={PARCHMENT_BG}
                      strokeWidth="5.5"
                      strokeLinejoin="round"
                      paintOrder="stroke"
                    >
                      {formatHebrew(c.title, showNikud)}
                    </text>
                    <text
                      x={pillX + pillW / 2}
                      y={c.y + 23}
                      textAnchor="middle"
                      direction="rtl"
                      unicodeBidi="plaintext"
                      fontSize="16"
                      fontWeight="700"
                      fontFamily="var(--font-ui)"
                      fill={cat.color}
                      stroke={PARCHMENT_BG}
                      strokeWidth="4.5"
                      strokeLinejoin="round"
                      paintOrder="stroke"
                    >
                      {formatHebrew(c.sub, showNikud)}
                    </text>
                  </g>
                );
              })}
        </svg>
      </div>
      <figcaption className="overview-plate-caption">{formatHebrew(plate.caption, showNikud)}</figcaption>
      {plate.note && (
        <div className="overview-plate-note">{formatHebrew(plate.note, showNikud)}</div>
      )}
    </figure>
  );
}

/**
 * Simple specimen illustration placed beside or beneath Bartenura's commentary.
 */
export function SpecimenInlinePlate({ illustration, showNikud }) {
  const isWide = Boolean(illustration.wide);
  const badgeText = illustration.sourceBadge || illustration.badge || 'איור לפירוש הרע״ב';
  const badgeVariant = resolveBadgeClass(badgeText, 'source-badge--bartenura');

  return (
    <figure className={`row-figure ${isWide ? 'row-figure--wide' : ''}`}>
      <div className="plate-header-strip plate-header-strip--bartenura">
        <span className={`source-badge ${badgeVariant}`}>{badgeText}</span>
        {illustration.dhRef && (
          <span className="plate-dh-ref">{formatHebrew(illustration.dhRef, showNikud)}</span>
        )}
      </div>
      <div
        className={`row-figure-stage ${isWide ? 'row-figure-stage--wide' : ''} ${
          isWide && illustration.stageSize === 'sm' ? 'row-figure-stage--wide-sm' : ''
        }`}
      >
        <img src={illustration.image} alt={illustration.title} className="botanical-img" />
        <svg
          className="botanical-svg"
          viewBox={illustration.viewBox || '0 0 1000 750'}
          aria-hidden="true"
        >
          {renderSvgOverlayArrows(illustration.arrows)}
          {renderSvgMedallion(illustration.centerMedallion, showNikud)}
          {(illustration.labels || []).map((lbl, idx) => {
            const cat = HALACHA_CATEGORIES[lbl.category] || DEFAULT_CAT;
            const cleanLabel = formatHebrew(lbl.text, showNikud);
            const strippedLen = lbl.text.replace(
              /[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g,
              ''
            ).length;
            const rawSize = lbl.fontSize || (isWide ? 21 : 28);
            const fontSize = Math.min(36, Math.round(rawSize * 1.24));
            const charFactor = isWide ? fontSize * 0.48 : fontSize * 0.5;
            const pillW =
              lbl.width ||
              Math.min(460, Math.max(isWide ? 162 : 212, strippedLen * charFactor + 28));
            const pillH = lbl.height || (isWide ? 42 : 54);
            const pillX = Math.min(
              Math.max(12, lbl.pos.x - pillW / 2),
              1000 - pillW - 12
            );
            const centerX = pillX + pillW / 2;
            const ruleY = lbl.pos.y + Math.round(fontSize * 0.46);
            const textY = lbl.pos.y + Math.round(fontSize * 0.22);
            const hasTarget = Boolean(lbl.target);
            const targetBelow = hasTarget && lbl.target.y > lbl.pos.y;
            const connectY = targetBelow ? ruleY + 2 : lbl.pos.y - Math.round(fontSize * 0.72);
            const connectX = centerX;

            return (
              <g key={idx} className="svg-ledger-callout">
                {hasTarget && (
                  <>
                    <line
                      x1={lbl.target.x}
                      y1={lbl.target.y}
                      x2={connectX}
                      y2={connectY}
                      stroke={cat.color}
                      strokeWidth={isWide ? '1.7' : '2.2'}
                      strokeOpacity="0.9"
                    />
                    <circle
                      cx={lbl.target.x}
                      cy={lbl.target.y}
                      r={isWide ? '5.6' : '7.2'}
                      fill={PARCHMENT_BG}
                      stroke={cat.color}
                      strokeWidth={isWide ? '2.2' : '2.6'}
                    />
                  </>
                )}
                <rect
                  x={pillX}
                  y={lbl.pos.y - pillH / 2}
                  width={pillW}
                  height={pillH}
                  rx="7"
                  fill="none"
                  stroke="none"
                />
                <line
                  x1={pillX + 10}
                  y1={ruleY}
                  x2={pillX + pillW - 10}
                  y2={ruleY}
                  stroke={GOLD_RULE}
                  strokeWidth={isWide ? '1.5' : '1.9'}
                />
                <text
                  x={centerX}
                  y={textY}
                  textAnchor="middle"
                  direction="rtl"
                  unicodeBidi="plaintext"
                  fontSize={fontSize}
                  fontWeight="400"
                  fontFamily="var(--font-display)"
                  fill={cat.color}
                  stroke={PARCHMENT_BG}
                  strokeWidth={isWide ? '6.5' : '7.5'}
                  strokeLinejoin="round"
                  paintOrder="stroke"
                >
                  {cleanLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="row-figure-caption">{formatHebrew(illustration.title, showNikud)}</figcaption>
      {illustration.note && (
        <div className="row-figure-note">{formatHebrew(illustration.note, showNikud)}</div>
      )}
      {illustration.legendRows && illustration.legendRows.length > 0 && (
        <div className="row-figure-legend">
          {illustration.legendRows.map((lr, i) => (
            <div key={i} className="row-figure-legend-item">
              <strong>{lr.label}</strong> {formatHebrew(lr.text, showNikud)}
            </div>
          ))}
        </div>
      )}
    </figure>
  );
}

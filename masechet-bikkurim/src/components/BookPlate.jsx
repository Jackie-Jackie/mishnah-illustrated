import React from 'react';
import { HALACHA_CATEGORIES } from '../data/halachaCategories';
import { formatHebrew } from '../utils/hebrew';

function renderSvgMedallion(medallion, showNikud) {
  if (!medallion) return null;
  const cx = medallion.x ?? 500;
  const cy = medallion.y ?? 375;
  const rx = medallion.rx ?? 148;
  const ry = medallion.ry ?? 92;
  const color = (HALACHA_CATEGORIES[medallion.category] || HALACHA_CATEGORIES['mikdash']).color;
  return (
    <g>
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx}
        ry={ry}
        fill="#FFFDF8"
        stroke={color}
        strokeWidth="2.4"
      />
      <ellipse
        cx={cx}
        cy={cy}
        rx={rx - 7}
        ry={ry - 7}
        fill="none"
        stroke={color}
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <text
        x={cx}
        y={cy - 18}
        textAnchor="middle"
        direction="rtl"
        unicodeBidi="plaintext"
        fontSize="34"
        fontWeight="700"
        fontFamily="var(--font-torah)"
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
          fill="#1E1914"
        >
          {formatHebrew(medallion.sub1, showNikud)}
        </text>
      )}
      {medallion.sub2 && (
        <text
          x={cx}
          y={cy + 40}
          textAnchor="middle"
          direction="rtl"
          unicodeBidi="plaintext"
          fontSize="16"
          fontWeight="600"
          fontFamily="var(--font-ui)"
          fill="#5A626D"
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
    const color = (HALACHA_CATEGORIES[a.category] || HALACHA_CATEGORIES['mikdash']).color;
    return (
      <g key={idx}>
        <line
          x1={a.x1}
          y1={a.y1}
          x2={a.x2}
          y2={a.y2}
          stroke={color}
          strokeWidth={a.width || 2.8}
          strokeDasharray={a.dashed ? '6 4' : undefined}
        />
        {a.endArrow !== false && (
          <circle cx={a.x2} cy={a.y2} r="5.5" fill={color} />
        )}
        {a.startArrow && (
          <circle cx={a.x1} cy={a.y1} r="5.5" fill={color} />
        )}
      </g>
    );
  });
}

/**
 * Clean, print-native overview plate used on Page 1 of a Mishnah spread (`איור למשנה`).
 */
export function OverviewBookPlate({ plate, showNikud, compact = false }) {
  const isTopBottom = plate.layout === 'top-bottom' || (!plate.callouts && plate.labels);
  const badgeText = plate.badge || 'איור למשנה';

  return (
    <figure className="overview-plate-card" style={{ margin: 0 }}>
      <div className="plate-header-strip">
        <span className="source-badge source-badge--mishnah">{badgeText}</span>
        {plate.topBanner && (
          <span className="plate-top-banner">{formatHebrew(plate.topBanner, showNikud)}</span>
        )}
      </div>
      <div
        className={`overview-plate-stage ${compact ? 'overview-plate-stage--compact' : ''} ${
          plate.stageSize === 'sm' ? 'overview-plate-stage--sm' : ''
        }`}
      >
        <img
          src={plate.image}
          alt={plate.caption}
          className="botanical-img"
        />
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
                const cat = HALACHA_CATEGORIES[lbl.category] || HALACHA_CATEGORIES['mikdash'];
                const cleanLabel = formatHebrew(lbl.text, showNikud);
                const strippedLen = lbl.text.replace(/[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g, '').length;
                const fontSize = lbl.fontSize || 20;
                const charFactor = fontSize * 0.59;
                const pillW = lbl.width || Math.min(440, Math.max(150, strippedLen * charFactor + 32));
                const pillH = lbl.height || 44;
                const pillX = Math.min(
                  Math.max(12, lbl.pos.x - pillW / 2),
                  1000 - pillW - 12
                );
                const pillY = lbl.pos.y - pillH / 2;
                const hasTarget = Boolean(lbl.target);
                const connectY = hasTarget && lbl.target.y > lbl.pos.y ? pillY + pillH : pillY;
                const connectX = pillX + pillW / 2;

                return (
                  <g key={idx}>
                    {hasTarget && (
                      <>
                        <line
                          x1={lbl.target.x}
                          y1={lbl.target.y}
                          x2={connectX}
                          y2={connectY}
                          stroke={cat.color}
                          strokeWidth="2.1"
                          strokeDasharray="5 3"
                        />
                        <circle
                          cx={lbl.target.x}
                          cy={lbl.target.y}
                          r="7.5"
                          fill={cat.color}
                          stroke="#FFFDF8"
                          strokeWidth="2.4"
                        />
                      </>
                    )}
                    <rect
                      x={pillX}
                      y={pillY}
                      width={pillW}
                      height={pillH}
                      rx="8"
                      fill="#FFFDF8"
                      stroke={cat.color}
                      strokeWidth="1.9"
                    />
                    <text
                      x={pillX + pillW / 2}
                      y={lbl.pos.y + Math.round(fontSize * 0.34)}
                      textAnchor="middle"
                      direction="rtl"
                      unicodeBidi="plaintext"
                      fontSize={fontSize}
                      fontWeight="700"
                      fontFamily="var(--font-torah)"
                      fill={cat.color}
                    >
                      {cleanLabel}
                    </text>
                  </g>
                );
              })
            : (plate.callouts || []).map((c) => {
                const cat = HALACHA_CATEGORIES[c.category] || HALACHA_CATEGORIES['mikdash'];
                const isRight = c.side === 'right';
                const pillW = 248;
                const pillH = 54;
                const pillX = isRight ? 730 : 22;
                const pillY = c.y - pillH / 2;
                const lineEndX = isRight ? pillX : pillX + pillW;

                return (
                  <g key={c.id}>
                    <polyline
                      points={`${c.target.x},${c.target.y} ${c.elbow.x},${c.elbow.y} ${lineEndX},${c.y}`}
                      fill="none"
                      stroke={cat.color}
                      strokeWidth="1.8"
                      strokeDasharray="5 3"
                    />
                    <circle
                      cx={c.target.x}
                      cy={c.target.y}
                      r="7"
                      fill={cat.color}
                      stroke="#FFFDF8"
                      strokeWidth="2.5"
                    />
                    <rect
                      x={pillX}
                      y={pillY}
                      width={pillW}
                      height={pillH}
                      rx="8"
                      fill="#FFFDF8"
                      stroke={cat.color}
                      strokeWidth="1.6"
                    />
                    <text
                      x={pillX + pillW / 2}
                      y={c.y - 4}
                      textAnchor="middle"
                      direction="rtl"
                      unicodeBidi="plaintext"
                      fontSize="19.5"
                      fontWeight="700"
                      fontFamily="var(--font-torah)"
                      fill="#1E1914"
                    >
                      {formatHebrew(c.title, showNikud)}
                    </text>
                    <text
                      x={pillX + pillW / 2}
                      y={c.y + 18}
                      textAnchor="middle"
                      direction="rtl"
                      unicodeBidi="plaintext"
                      fontSize="16.5"
                      fontWeight="700"
                      fontFamily="var(--font-torah)"
                      fill={cat.color}
                    >
                      {formatHebrew(c.sub, showNikud)}
                    </text>
                  </g>
                );
              })}
        </svg>
      </div>
      <figcaption className="overview-plate-caption">{plate.caption}</figcaption>
      {plate.note && <div className="overview-plate-note">{formatHebrew(plate.note, showNikud)}</div>}
    </figure>
  );
}

/**
 * Dedicated specimen/diagram plate anchored to Bartenura's commentary (`איור לפירוש הרע״ב`).
 */
export function SpecimenInlinePlate({ illustration, showNikud }) {
  const isWide = Boolean(illustration.wide);
  const badgeText = illustration.badge || 'איור לפירוש הרע״ב';

  return (
    <figure className={`row-figure ${isWide ? 'row-figure--wide' : ''}`}>
      <div className="plate-header-strip plate-header-strip--bartenura">
        <span className="source-badge source-badge--bartenura">{badgeText}</span>
        {illustration.dhRef && (
          <span className="plate-dh-ref">{formatHebrew(illustration.dhRef, showNikud)}</span>
        )}
      </div>
      <div
        className={`row-figure-stage ${isWide ? 'row-figure-stage--wide' : ''} ${
          isWide && illustration.stageSize === 'sm' ? 'row-figure-stage--wide-sm' : ''
        }`}
      >
        <img
          src={illustration.image}
          alt={illustration.title}
          className="botanical-img"
        />
        <svg
          className="botanical-svg"
          viewBox={illustration.viewBox || '0 0 1000 750'}
          aria-hidden="true"
        >
          {renderSvgOverlayArrows(illustration.arrows)}
          {renderSvgMedallion(illustration.centerMedallion, showNikud)}
          {(illustration.labels || []).map((lbl, idx) => {
            const cat = HALACHA_CATEGORIES[lbl.category] || HALACHA_CATEGORIES['mikdash'];
            const cleanLabel = formatHebrew(lbl.text, showNikud);
            const strippedLen = lbl.text.replace(/[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g, '').length;
            const fontSize = lbl.fontSize || (isWide ? 21 : 27);
            const charFactor = isWide ? fontSize * 0.6 : fontSize * 0.64;
            const pillW = lbl.width || Math.min(460, Math.max(isWide ? 160 : 210, strippedLen * charFactor + 36));
            const pillH = lbl.height || (isWide ? 46 : 58);
            const pillX = Math.min(
              Math.max(12, lbl.pos.x - pillW / 2),
              1000 - pillW - 12
            );
            const pillY = lbl.pos.y - pillH / 2;
            const hasTarget = Boolean(lbl.target);
            const connectY = hasTarget && lbl.target.y > lbl.pos.y ? pillY + pillH : pillY;
            const connectX = pillX + pillW / 2;

            return (
              <g key={idx}>
                {hasTarget && (
                  <>
                    <line
                      x1={lbl.target.x}
                      y1={lbl.target.y}
                      x2={connectX}
                      y2={connectY}
                      stroke={cat.color}
                      strokeWidth={isWide ? '2.2' : '3'}
                      strokeDasharray="6 4"
                    />
                    <circle
                      cx={lbl.target.x}
                      cy={lbl.target.y}
                      r={isWide ? '8' : '10'}
                      fill={cat.color}
                      stroke="#FFFDF8"
                      strokeWidth="2.8"
                    />
                  </>
                )}
                <rect
                  x={pillX}
                  y={pillY}
                  width={pillW}
                  height={pillH}
                  rx="10"
                  fill="#FFFDF8"
                  stroke={cat.color}
                  strokeWidth={isWide ? '2' : '2.6'}
                />
                <text
                  x={pillX + pillW / 2}
                  y={lbl.pos.y + Math.round(fontSize * 0.34)}
                  textAnchor="middle"
                  direction="rtl"
                  unicodeBidi="plaintext"
                  fontSize={fontSize}
                  fontWeight="700"
                  fontFamily="var(--font-torah)"
                  fill={cat.color}
                >
                  {cleanLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="row-figure-caption">{illustration.title}</figcaption>
      {illustration.note && <div className="row-figure-note">{formatHebrew(illustration.note, showNikud)}</div>}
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

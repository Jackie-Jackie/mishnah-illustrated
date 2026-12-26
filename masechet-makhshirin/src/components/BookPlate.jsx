import React from 'react';
import { HALACHA_CATEGORIES } from '../data/halachaCategories';
import { formatHebrew } from '../utils/hebrew';

/**
 * Clean, print-native overview plate used on Page 1 of a Mishnah spread.
 * Supports either left/right side callouts (`callouts`) or top/bottom horizontal labels (`labels`).
 */
export function OverviewBookPlate({ plate, showNikud, compact = false }) {
  const isTopBottom = plate.layout === 'top-bottom' || (!plate.callouts && plate.labels);

  return (
    <figure className="overview-plate-card" style={{ margin: 0 }}>
      <div
        className={`overview-plate-stage ${compact ? 'overview-plate-stage--compact' : ''}`}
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
          {isTopBottom
            ? (plate.labels || []).map((lbl, idx) => {
                const cat = HALACHA_CATEGORIES[lbl.category];
                const cleanLabel = formatHebrew(lbl.text, showNikud);
                const strippedLen = lbl.text.replace(/[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g, '').length;
                const pillW = Math.min(430, Math.max(195, strippedLen * 12.2 + 34));
                const pillH = 48;
                const pillX = Math.min(
                  Math.max(14, lbl.pos.x - pillW / 2),
                  1000 - pillW - 14
                );
                const pillY = lbl.pos.y - pillH / 2;
                const connectY = lbl.target.y > lbl.pos.y ? pillY + pillH : pillY;
                const connectX = pillX + pillW / 2;

                return (
                  <g key={idx}>
                    <line
                      x1={lbl.target.x}
                      y1={lbl.target.y}
                      x2={connectX}
                      y2={connectY}
                      stroke={cat.color}
                      strokeWidth="2.2"
                      strokeDasharray="5 3"
                    />
                    <circle
                      cx={lbl.target.x}
                      cy={lbl.target.y}
                      r="8"
                      fill={cat.color}
                      stroke="#FFFDF8"
                      strokeWidth="2.5"
                    />
                    <rect
                      x={pillX}
                      y={pillY}
                      width={pillW}
                      height={pillH}
                      rx="9"
                      fill="#FFFDF8"
                      stroke={cat.color}
                      strokeWidth="1.9"
                    />
                    <text
                      x={pillX + pillW / 2}
                      y={lbl.pos.y + 7}
                      textAnchor="middle"
                      direction="rtl"
                      unicodeBidi="plaintext"
                      fontSize="21"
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
                const cat = HALACHA_CATEGORIES[c.category];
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
    </figure>
  );
}

/**
 * Simple specimen illustration placed directly beside Bartenura's commentary.
 */
export function SpecimenInlinePlate({ illustration, showNikud }) {
  return (
    <figure className="row-figure">
      <div className="row-figure-stage">
        <img
          src={illustration.image}
          alt={illustration.title}
          className="botanical-img"
        />
        <svg
          className="botanical-svg"
          viewBox={illustration.viewBox}
          aria-hidden="true"
        >
          {illustration.labels.map((lbl, idx) => {
            const cat = HALACHA_CATEGORIES[lbl.category];
            const cleanLabel = formatHebrew(lbl.text, showNikud);
            const strippedLen = lbl.text.replace(/[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7]/g, '').length;
            const pillW = Math.min(460, Math.max(245, strippedLen * 19 + 46));
            const pillH = 64;
            const pillX = Math.min(
              Math.max(14, lbl.pos.x - pillW / 2),
              1000 - pillW - 14
            );
            const pillY = lbl.pos.y - pillH / 2;
            const connectY = lbl.target.y > lbl.pos.y ? pillY + pillH : pillY;
            const connectX = pillX + pillW / 2;

            return (
              <g key={idx}>
                <line
                  x1={lbl.target.x}
                  y1={lbl.target.y}
                  x2={connectX}
                  y2={connectY}
                  stroke={cat.color}
                  strokeWidth="3.2"
                  strokeDasharray="6 4"
                />
                <circle
                  cx={lbl.target.x}
                  cy={lbl.target.y}
                  r="11"
                  fill={cat.color}
                  stroke="#FFFDF8"
                  strokeWidth="3"
                />
                <rect
                  x={pillX}
                  y={pillY}
                  width={pillW}
                  height={pillH}
                  rx="11"
                  fill="#FFFDF8"
                  stroke={cat.color}
                  strokeWidth="2.8"
                />
                <text
                  x={pillX + pillW / 2}
                  y={lbl.pos.y + 10}
                  textAnchor="middle"
                  direction="rtl"
                  unicodeBidi="plaintext"
                  fontSize="30"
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
      {illustration.note && <div className="row-figure-note">{illustration.note}</div>}
    </figure>
  );
}

import React from 'react';
import { BookOpen } from 'lucide-react';
import { getAnchorTheme } from '../data/halachaCategories';
import { formatHebrew } from '../utils/hebrew';
import { HalachicTable } from './HalachicTable';
import { PageNoteTrigger } from './PageNotes';

const PARCHMENT_BG = '#FDFAF2';
const GOLD_RULE = '#C8A252';

/**
 * Splits verbatim Mishnah text into plain & anchored spans cleanly without altering a single character.
 * Matches in earliest-occurrence order so overlapping or repeated phrases never duplicate text.
 */
function buildAnchoredSegments(mishnahText, anchors) {
  if (!anchors || anchors.length === 0) return [{ text: mishnahText, anchor: null }];

  const hits = [];
  for (let i = 0; i < anchors.length; i++) {
    const a = anchors[i];
    if (!a.match) continue;
    const start = mishnahText.indexOf(a.match, a.fromIndex || 0);
    if (start === -1) continue;
    hits.push({ start, end: start + a.match.length, anchor: a, idx: i });
  }
  hits.sort((a, b) => a.start - b.start || a.idx - b.idx);

  const segments = [];
  let cursor = 0;
  for (const h of hits) {
    if (h.start < cursor) continue;
    if (h.start > cursor) {
      segments.push({ text: mishnahText.slice(cursor, h.start), anchor: null });
    }
    segments.push({ text: mishnahText.slice(h.start, h.end), anchor: h.anchor, idx: h.idx });
    cursor = h.end;
  }
  if (cursor < mishnahText.length) {
    segments.push({ text: mishnahText.slice(cursor), anchor: null });
  }
  return segments;
}

export function AnchoredMishnahBox({ text, anchors, showNikud, compact = false }) {
  const segments = buildAnchoredSegments(text, anchors);
  const isLong = compact || text.length > 320;

  return (
    <section
      className={`vc-mishnah-panel ${isLong ? 'vc-mishnah-panel--compact' : ''}`}
      aria-label="לשון המשנה"
    >
      {segments.map((seg, i) => {
        const rendered = formatHebrew(seg.text, showNikud);
        if (!seg.anchor) return <React.Fragment key={i}>{rendered}</React.Fragment>;
        const theme = getAnchorTheme(seg.anchor.color, seg.idx);
        return (
          <span
            key={i}
            className="vc-hl"
            style={{ '--hl-color': theme.color, '--hl-bg': theme.bg }}
          >
            <span className="vc-hl-num" aria-hidden="true">
              {seg.anchor.num}
            </span>
            {rendered}
          </span>
        );
      })}
    </section>
  );
}

/**
 * Museum-grade Illuminated Jerusalem plate supporting numbered anchor medallions (1..N)
 * and distinct styling for Primary Mishnah plates vs Commentator Companion plates.
 */
export function CompanionPlate({ plate, showNikud }) {
  const isCommentator = plate.kind === 'commentator';
  const badgeText =
    plate.badge || (isCommentator ? 'איור עזר להבהרת המפרשים' : 'איור לחלקי המשנה');
  const stageCls =
    plate.stageSize === 'sm'
      ? 'vc-plate-stage--sm'
      : plate.stageSize === 'md'
        ? 'vc-plate-stage--md'
        : '';

  return (
    <figure
      className={`vc-plate-card ${isCommentator ? 'vc-plate-card--commentator' : ''}`}
      style={{ margin: 0 }}
    >
      <div className="vc-plate-head">
        <span
          className={`vc-plate-badge ${
            isCommentator ? 'vc-plate-badge--commentator' : 'vc-plate-badge--mishnah'
          }`}
        >
          {badgeText}
        </span>
        {plate.subtitle && (
          <span className="vc-plate-subtitle">{formatHebrew(plate.subtitle, showNikud)}</span>
        )}
      </div>

      <div className={`vc-plate-stage ${stageCls}`}>
        <img src={plate.image} alt={plate.caption} className="botanical-img" />
        <svg
          className="botanical-svg"
          viewBox={plate.viewBox || '0 0 1000 750'}
          role="img"
          aria-label={plate.caption}
        >
          {(plate.callouts || []).map((c, idx) => {
            const theme = getAnchorTheme(c.color, idx);
            const titleText = formatHebrew(c.title, showNikud);
            const subText = c.sub ? formatHebrew(c.sub, showNikud) : '';
            const hasTarget = Boolean(c.target);
            const hasNum = c.num !== undefined && c.num !== null && c.num !== '';
            const fontSize = c.fontSize || 23;
            const subSize = c.subSize || 14.5;
            const cx = c.pos.x;
            const cy = c.pos.y;

            const targetBelow = hasTarget && c.target.y > cy;
            const badgeY = hasNum ? (targetBelow ? cy + 28 : cy - 26) : cy;
            const titleY = hasNum ? (targetBelow ? cy - 2 : cy + 8) : cy;
            const subY = titleY + Math.round(subSize * 1.48);
            const connectY = hasNum
              ? targetBelow
                ? badgeY + 14
                : badgeY - 14
              : targetBelow
                ? (subText ? subY + 6 : titleY + 8)
                : titleY - Math.round(fontSize * 0.78);

            const linePoints = c.elbow
              ? `${c.target.x},${c.target.y} ${c.elbow.x},${c.elbow.y} ${cx},${connectY}`
              : hasTarget
                ? `${c.target.x},${c.target.y} ${cx},${connectY}`
                : '';

            return (
              <g key={idx} className="svg-ledger-callout">
                {hasTarget && (
                  <>
                    <polyline
                      points={linePoints}
                      fill="none"
                      stroke={theme.color}
                      strokeWidth="1.65"
                      strokeOpacity="0.88"
                    />
                    <circle
                      cx={c.target.x}
                      cy={c.target.y}
                      r="5"
                      fill={PARCHMENT_BG}
                      stroke={theme.color}
                      strokeWidth="2.1"
                    />
                  </>
                )}
                {hasNum && (
                  <>
                    <circle cx={cx} cy={badgeY} r="14" fill={theme.color} />
                    <text
                      x={cx}
                      y={badgeY + 5}
                      textAnchor="middle"
                      fontSize="15"
                      fontWeight="700"
                      fontFamily="var(--font-ui)"
                      fill={PARCHMENT_BG}
                    >
                      {String(c.num)}
                    </text>
                  </>
                )}
                <text
                  x={cx}
                  y={titleY}
                  textAnchor="middle"
                  direction="rtl"
                  unicodeBidi="plaintext"
                  fontSize={fontSize}
                  fontWeight="400"
                  fontFamily="var(--font-display)"
                  fill={theme.color}
                  stroke={PARCHMENT_BG}
                  strokeWidth="6.5"
                  strokeLinejoin="round"
                  paintOrder="stroke"
                >
                  {titleText}
                </text>
                {!hasNum && (
                  <line
                    x1={cx - 62}
                    y1={titleY + 6}
                    x2={cx + 62}
                    y2={titleY + 6}
                    stroke={GOLD_RULE}
                    strokeWidth="1.25"
                  />
                )}
                {subText && (
                  <text
                    x={cx}
                    y={subY}
                    textAnchor="middle"
                    direction="rtl"
                    unicodeBidi="plaintext"
                    fontSize={subSize}
                    fontWeight="400"
                    fontFamily="var(--font-ui)"
                    fill="#5E4D37"
                    stroke={PARCHMENT_BG}
                    strokeWidth="5.5"
                    strokeLinejoin="round"
                    paintOrder="stroke"
                  >
                    {subText}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {plate.caption && (
        <figcaption className="vc-plate-caption">{formatHebrew(plate.caption, showNikud)}</figcaption>
      )}
    </figure>
  );
}

function HelperCardsList({ items, showNikud, title = 'ביאורי עזר לחלקי המשנה', compact = false }) {
  if (!items || items.length === 0) return null;

  return (
    <section className={`vc-helpers-section ${compact ? 'vc-helpers-section--compact' : ''}`}>
      {title && <h3 className="vc-helpers-title">{title}</h3>}
      <div className={`vc-helper-list ${items.length >= 5 || compact ? 'vc-helper-list--dense' : ''}`}>
        {items.map((item, idx) => {
          const theme = getAnchorTheme(item.color, idx);
          return (
            <div
              key={`${item.num ?? idx}-${idx}`}
              className="vc-helper-card"
              style={{ '--hc-color': theme.color, '--hc-soft': theme.soft }}
            >
              <div className="vc-helper-badge" aria-hidden="true">
                {item.num ?? '◆'}
              </div>
              <div className="vc-helper-body">
                <div className="vc-helper-head">
                  <span className="vc-helper-quote">
                    {formatHebrew(item.quote, showNikud)}
                  </span>
                  {item.sources && <span className="vc-helper-sources">{item.sources}</span>}
                </div>
                <p className="vc-helper-text">{formatHebrew(item.note, showNikud)}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ExtraNotesBox({ notes, showNikud }) {
  if (!notes || notes.length === 0) return null;
  return (
    <aside className="vc-dispute-box" aria-label="שיטות מפרשים והרחבות">
      {notes.map((n, idx) => (
        <p key={idx} className="vc-dispute-p">
          <strong>{formatHebrew(n.label, showNikud)}:</strong>{' '}
          {formatHebrew(n.text, showNikud)}
        </p>
      ))}
    </aside>
  );
}

/**
 * Renders a Mishnah in the clean Visual Companion format ("דף עזר מאויר") across 1 or 2 A4 sheets.
 */
export function VisualCompanionPage({ mishnah, showNikud, folios, onOpenBartenura }) {
  const sheets = mishnah.sheets || [
    {
      plates: mishnah.plates || [],
      helperIds: null,
      visualBlock: mishnah.visualBlock,
      extraNotes: mishnah.extraNotes,
    },
  ];
  const allHelpers = mishnah.anchors || [];
  const hasBartenura = (mishnah.bartenuraEntries || []).length > 0;

  return (
    <>
      {sheets.map((sheet, sIdx) => {
        const isFirst = sIdx === 0;
        const isLast = sIdx === sheets.length - 1;
        const sheetHelpers =
          sheet.helperIds === null
            ? allHelpers
            : (sheet.helperIds || [])
                .map((num) => allHelpers.find((a) => a.num === num))
                .filter(Boolean);
        const commentatorHelpers = sheet.commentatorHelpers || [];
        const combinedHelpers = [...sheetHelpers, ...commentatorHelpers];

        const isClassicOnly =
          isFirst &&
          sheets.length === 1 &&
          (sheet.plates || []).length === 0 &&
          !sheet.visualBlock;

        return (
          <article
            key={sIdx}
            id={isFirst ? `section-${mishnah.id}` : undefined}
            className={`book-page vc-page ${isClassicOnly ? 'book-page--classic' : ''}`}
            aria-label={`${mishnah.chapterNum} ${mishnah.mishnahNum}${
              sIdx > 0 ? ` · המשך (${sIdx + 1})` : ''
            }`}
          >
            <div className="book-running-head">
              <span className="running-tractate">
                {isFirst
                  ? `${mishnah.tractate} · דפי עזר מאוירים`
                  : `${mishnah.tractate} · המשך דף עזר`}
              </span>
              <span className="running-ornament" aria-hidden="true">
                ◆
              </span>
              <span className="running-loc-wrap">
                <span className="running-loc">
                  {mishnah.chapterNum} · {mishnah.mishnahNum}
                </span>
                {isFirst && hasBartenura && (
                  <button
                    type="button"
                    className="bartenura-peek-btn"
                    onClick={() => onOpenBartenura?.(mishnah)}
                    title="קרא פירוש הרע״ב המלא או פתח קהתי בספריא"
                  >
                    <BookOpen size={12} />
                    <span>ברטנורא</span>
                  </button>
                )}
                <PageNoteTrigger
                  pageId={isFirst ? mishnah.id : `${mishnah.id}-p${sIdx + 1}`}
                  pageLabel={`${mishnah.chapterNum} ${mishnah.mishnahNum}${
                    sIdx > 0 ? ` (עמוד ${sIdx + 1})` : ''
                  } · ${mishnah.title}`}
                />
              </span>
            </div>

            {isFirst && (
              <>
                <div
                  className={`chapter-title-block ${
                    mishnah.compactSheet1 ? 'chapter-title-block--tight' : ''
                  }`}
                >
                  <div className="chapter-kicker">
                    {mishnah.chapterNum} · {mishnah.mishnahNum} ·{' '}
                    {(sheet.plates || []).length > 0 ? 'דף עזר חזותי' : 'דף עזר הלכתי'}
                  </div>
                  <h2
                    className={`chapter-main-heading ${
                      mishnah.compactSheet1 ? 'chapter-main-heading--sm' : ''
                    }`}
                  >
                    {formatHebrew(mishnah.title, showNikud)}
                  </h2>
                </div>

                <AnchoredMishnahBox
                  text={mishnah.mishnahText}
                  anchors={mishnah.anchors}
                  showNikud={showNikud}
                  compact={Boolean(mishnah.compactSheet1)}
                />
              </>
            )}

            {sheet.leadNote && (
              <p className="vc-lead-note">{formatHebrew(sheet.leadNote, showNikud)}</p>
            )}

            {(sheet.plates || []).length > 0 && (
              <div
                className={`vc-plates-grid ${
                  sheet.plates.length === 2 ? 'vc-plates-grid--two' : ''
                }`}
              >
                {sheet.plates.map((plate, pIdx) => (
                  <CompanionPlate key={pIdx} plate={plate} showNikud={showNikud} />
                ))}
              </div>
            )}

            {sheet.visualBlock && (
              <HalachicTable block={sheet.visualBlock} showNikud={showNikud} />
            )}

            {sheet.secondaryVisualBlock && (
              <HalachicTable block={sheet.secondaryVisualBlock} showNikud={showNikud} />
            )}

            <HelperCardsList
              items={combinedHelpers}
              showNikud={showNikud}
              title={
                sheet.helpersTitle !== undefined
                  ? sheet.helpersTitle
                  : isFirst
                    ? 'ביאורי עזר לחלקי המשנה'
                    : 'ביאורי מפרשים והרחבות'
              }
              compact={Boolean(sheet.compactHelpers)}
            />

            <ExtraNotesBox notes={sheet.extraNotes} showNikud={showNikud} />

            {isLast && mishnah.closingColophon && (
              <aside className="closing-colophon-box" aria-label="הדרן עלך וחתימת המסכת">
                <div className="closing-colophon-hadran">
                  {formatHebrew(mishnah.closingColophon.hadran, showNikud)}
                </div>
                <div className="closing-colophon-sub">{mishnah.closingColophon.subtitle}</div>
              </aside>
            )}

            <footer className="book-running-foot">
              <span>
                {mishnah.sourcesColophon ||
                  'נוסח המשנה: תורת אמת (CC-BY-NC) · ביאורי עזר מקוריים ע״פ מפרשי המשנה'}
              </span>
              <span className="page-folio-num">{folios[sIdx]}</span>
            </footer>
          </article>
        );
      })}
    </>
  );
}

import React from 'react';
import { HALACHA_CATEGORIES } from '../data/halachaCategories';
import { formatHebrew } from '../utils/hebrew';
import { OverviewBookPlate, SpecimenInlinePlate } from './BookPlate';
import { HalachicTable } from './HalachicTable';

function renderBartenuraGroups(groups, showNikud, denseLevel = 'normal') {
  if (!groups || groups.length === 0) {
    return (
      <div className="bartenura-continuation-note">
        משנה זו היא המשך ישיר לסוגיית המשנה הקודמת, ופירושה מבואר בדברי המפרשים הסמוכים לה.
      </div>
    );
  }
  const hasAnyEntries = groups.some((g) => g.entries && g.entries.length > 0);
  if (!hasAnyEntries) {
    return (
      <div className="bartenura-continuation-note">
        משנה זו היא המשך ישיר לסוגיית המשנה הקודמת, ופירושה מבואר בדברי המפרשים הסמוכים לה.
      </div>
    );
  }
  const denseCls =
    denseLevel === 'xl'
      ? 'bartenura-rows--dense bartenura-rows--xl'
      : denseLevel === 'dense'
        ? 'bartenura-rows--dense'
        : '';

  return (
    <div className={`bartenura-rows ${denseCls}`}>
      {groups.map((group) => {
        const cat = HALACHA_CATEGORIES[group.category] || Object.values(HALACHA_CATEGORIES)[0];
        const hasSideFigure = !group.noFigure && group.illustration && !group.illustration.wide;
        const hasWideFigure = !group.noFigure && group.illustration && group.illustration.wide;
        return (
          <section
            key={group.id}
            className={`bartenura-row ${!hasSideFigure ? 'bartenura-row--full' : ''}`}
            style={{ '--row-color': cat.color }}
          >
            <div>
              <h3 className="row-clause-heading">{formatHebrew(group.heading, showNikud)}</h3>
              <div className="row-entries">
                {group.entries.map((entry, idx) => (
                  <p key={idx} className="row-entry-p">
                    {entry.dh && (
                      <span className="row-entry-dh">{formatHebrew(entry.dh, showNikud)}</span>
                    )}
                    {formatHebrew(entry.text, showNikud)}
                  </p>
                ))}
              </div>
              {hasWideFigure && (
                <div className="bartenura-wide-plate-wrap">
                  <SpecimenInlinePlate illustration={group.illustration} showNikud={showNikud} />
                </div>
              )}
              {group.visualBlock && (
                <div className="bartenura-visual-wrap">
                  <HalachicTable block={group.visualBlock} showNikud={showNikud} />
                </div>
              )}
            </div>

            {hasSideFigure && (
              <SpecimenInlinePlate illustration={group.illustration} showNikud={showNikud} />
            )}
          </section>
        );
      })}
    </div>
  );
}

export function MishnahBookPages({ mishnah, showNikud, folios }) {
  const mLen = mishnah.mishnahText.length;
  const isXXL = mLen > 1400;
  const isXL = !isXXL && mLen > 700;
  const isLongMishnah = Boolean(mishnah.compactSheet1) || mLen > 340;

  const commentaryHeading = mishnah.commentaryHeading || 'פירוש רבי עובדיה מברטנורא';
  const commentarySubhead =
    mishnah.commentarySubhead ||
    (mishnah.commentaryHeading || 'פירוש רבי עובדיה מברטנורא');

  const mishnahBoxCls = isXXL
    ? 'mishnah-box--xxl'
    : isXL
      ? 'mishnah-box--xl'
      : isLongMishnah
        ? 'mishnah-box--long'
        : '';

  const bPages = mishnah.bartenuraPages || [mishnah.bartenuraGroups];

  const getDenseLevel = (groups) => {
    const chars = groups.reduce(
      (sum, g) => sum + g.entries.reduce((s, e) => s + e.dh.length + e.text.length, 0),
      0
    );
    const hasInlineVisual = groups.some((g) => (!g.noFigure && g.illustration) || g.visualBlock);
    if (chars > 1900 || (hasInlineVisual && chars > 1150)) return 'xl';
    if (chars > 1200 || (hasInlineVisual && chars > 650)) return 'dense';
    return 'normal';
  };

  if (mishnah.singlePage) {
    const denseSingle = mishnah.forceDense || getDenseLevel(mishnah.bartenuraGroups);
    const isClassicTextOnly =
      !mishnah.overviewPlate &&
      !mishnah.visualBlock &&
      !mishnah.secondaryVisualBlock &&
      !(mishnah.bartenuraGroups || []).some((g) => (!g.noFigure && g.illustration) || g.visualBlock);

    return (
      <article
        id={`section-${mishnah.id}`}
        className={`book-page ${isClassicTextOnly ? 'book-page--classic' : ''}`}
        aria-label={`${mishnah.chapterNum} ${mishnah.mishnahNum}`}
      >
        <div className="book-running-head">
          <span className="running-tractate">{mishnah.tractate}</span>
          <span className="running-loc">
            {mishnah.chapterNum} · {mishnah.mishnahNum}
          </span>
        </div>

        <div className="chapter-title-block chapter-title-block--tight">
          <div className="chapter-kicker">
            {mishnah.chapterNum} — {mishnah.mishnahNum}
          </div>
          <h2 className="chapter-main-heading chapter-main-heading--sm">{mishnah.title}</h2>
        </div>

        <section
          className={`mishnah-box ${
            mishnah.compactSheet1
              ? 'mishnah-box--long'
              : mLen > 450
                ? 'mishnah-box--long'
                : 'mishnah-box--compact'
          }`}
          aria-label="לשון המשנה"
        >
          {formatHebrew(mishnah.mishnahText, showNikud)}
        </section>

        <p className={`gentle-intro-text ${isClassicTextOnly ? '' : 'gentle-intro-text--tight'}`}>
          {formatHebrew(mishnah.gentleIntro, showNikud)}
        </p>

        {mishnah.categories && (
          <div
            className={`simple-legend-row ${mishnah.categories.length === 4 ? 'simple-legend-row--four' : ''}`}
            aria-label="עיקרי המשנה"
          >
            {mishnah.categories.map((item, idx) => {
              const cat = HALACHA_CATEGORIES[item.id] || Object.values(HALACHA_CATEGORIES)[0];
              return (
                <div
                  key={`${item.id}-${idx}`}
                  className="simple-legend-item simple-legend-item--compact"
                  style={{
                    '--cat-color': cat.color,
                    '--cat-bg': cat.bg,
                    '--cat-border': cat.border,
                  }}
                >
                  <div className="simple-legend-title">{formatHebrew(item.label, showNikud)}</div>
                  <div className="simple-legend-meaning">{item.meaning}</div>
                  <div className="simple-legend-rule">{formatHebrew(item.rule, showNikud)}</div>
                </div>
              );
            })}
          </div>
        )}

        {mishnah.disputeStrip && (
          <div className="dispute-strip-row">
            {mishnah.disputeStrip.map((item, idx) => {
              const cat = HALACHA_CATEGORIES[item.id] || Object.values(HALACHA_CATEGORIES)[0];
              return (
                <div
                  key={idx}
                  className="simple-legend-item"
                  style={{
                    '--cat-color': cat.color,
                    '--cat-bg': cat.bg,
                    '--cat-border': cat.border,
                  }}
                >
                  <div className="simple-legend-title">{item.label}</div>
                  <div className="simple-legend-meaning" style={{ marginBottom: 0 }}>
                    {item.text}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {mishnah.overviewPlate && (
          <OverviewBookPlate plate={mishnah.overviewPlate} showNikud={showNikud} compact />
        )}

        {mishnah.visualBlock && (
          <HalachicTable block={mishnah.visualBlock} showNikud={showNikud} />
        )}

        {mishnah.secondaryVisualBlock && (
          <HalachicTable block={mishnah.secondaryVisualBlock} showNikud={showNikud} />
        )}

        <div className="single-page-subhead">{commentarySubhead}</div>

        {renderBartenuraGroups(mishnah.bartenuraGroups, showNikud, denseSingle)}

        {mishnah.marginNote && (
          <aside className="margin-note-box" aria-label="הערת מפרשים והלכה">
            <div className="margin-note-title">
              {formatHebrew(mishnah.marginNote.title, showNikud)}
            </div>
            <div className="margin-note-grid">
              {mishnah.marginNote.items.map((item, idx) => (
                <div className="margin-note-item" key={idx}>
                  <strong>{item.authority}</strong> {formatHebrew(item.text, showNikud)}
                </div>
              ))}
            </div>
          </aside>
        )}

        {mishnah.closingColophon && (
          <aside className="closing-colophon-box" aria-label="הדרן עלך וחתימת המסכת">
            <div className="closing-colophon-hadran">
              {formatHebrew(mishnah.closingColophon.hadran, showNikud)}
            </div>
            <div className="closing-colophon-sub">{mishnah.closingColophon.subtitle}</div>
          </aside>
        )}

        <footer className="book-running-foot">
          <span>{mishnah.sourcesColophon}</span>
          <span className="page-folio-num">{folios[0]}</span>
        </footer>
      </article>
    );
  }

  return (
    <>
      {/* ==================== SHEET 1: Mishnah, Gentle Intro & Visual/Table ==================== */}
      <article
        id={`section-${mishnah.id}`}
        className="book-page"
        aria-label={`${mishnah.chapterNum} ${mishnah.mishnahNum} — המשנה`}
      >
        <div className="book-running-head">
          <span className="running-tractate">{mishnah.tractate}</span>
          <span className="running-loc">
            {mishnah.chapterNum} · {mishnah.mishnahNum}
          </span>
        </div>

        <div className={`chapter-title-block ${isLongMishnah ? 'chapter-title-block--tight' : ''}`}>
          <div className="chapter-kicker">
            {mishnah.chapterNum} — {mishnah.mishnahNum}
          </div>
          <h2 className={`chapter-main-heading ${isLongMishnah ? 'chapter-main-heading--sm' : ''}`}>
            {mishnah.title}
          </h2>
        </div>

        <section className={`mishnah-box ${mishnahBoxCls}`} aria-label="לשון המשנה">
          {formatHebrew(mishnah.mishnahText, showNikud)}
        </section>

        <p className={`gentle-intro-text ${isLongMishnah ? 'gentle-intro-text--tight' : ''}`}>
          {formatHebrew(mishnah.gentleIntro, showNikud)}
        </p>

        {mishnah.categories && (
          <div
            className={`simple-legend-row ${mishnah.categories.length === 4 ? 'simple-legend-row--four' : ''}`}
            aria-label="עיקרי המשנה"
          >
            {mishnah.categories.map((item, idx) => {
              const cat = HALACHA_CATEGORIES[item.id] || Object.values(HALACHA_CATEGORIES)[0];
              return (
                <div
                  key={`${item.id}-${idx}`}
                  className={`simple-legend-item ${isLongMishnah || isXL || isXXL ? 'simple-legend-item--compact' : ''}`}
                  style={{
                    '--cat-color': cat.color,
                    '--cat-bg': cat.bg,
                    '--cat-border': cat.border,
                  }}
                >
                  <div className="simple-legend-title">{formatHebrew(item.label, showNikud)}</div>
                  <div className="simple-legend-meaning">{item.meaning}</div>
                  <div className="simple-legend-rule">{formatHebrew(item.rule, showNikud)}</div>
                </div>
              );
            })}
          </div>
        )}

        {mishnah.overviewPlate && !isXXL && (
          <OverviewBookPlate
            plate={mishnah.overviewPlate}
            showNikud={showNikud}
            compact={isLongMishnah}
          />
        )}

        {mishnah.visualBlock && (
          <HalachicTable block={mishnah.visualBlock} showNikud={showNikud} />
        )}

        {mishnah.secondaryVisualBlock && (
          <HalachicTable block={mishnah.secondaryVisualBlock} showNikud={showNikud} />
        )}

        <footer className="book-running-foot">
          <span>{mishnah.tractate} — מהדורה מאוירת</span>
          <span className="page-folio-num">{folios[0]}</span>
        </footer>
      </article>

      {/* ==================== SHEET 2 (+ optional SHEET 3): Commentary ==================== */}
      {bPages.map((pageGroups, pIdx) => {
        const isLastSheet = pIdx === bPages.length - 1;
        return (
          <article
            key={pIdx}
            className="book-page"
            aria-label={`${mishnah.chapterNum} ${mishnah.mishnahNum} — ${commentaryHeading}${pIdx > 0 ? ' (המשך)' : ''}`}
          >
            <div className="book-running-head">
              <span className="running-tractate">
                {commentaryHeading}{pIdx > 0 ? ' (המשך)' : ''}
              </span>
              <span className="running-loc">
                {mishnah.tractate} · {mishnah.chapterNum} · {mishnah.mishnahNum}
              </span>
            </div>

            {pIdx === 0 && isXXL && mishnah.overviewPlate && (
              <div style={{ marginBottom: '0.45rem' }}>
                <OverviewBookPlate plate={mishnah.overviewPlate} showNikud={showNikud} compact />
              </div>
            )}

            {renderBartenuraGroups(pageGroups, showNikud, mishnah.forceDense || getDenseLevel(pageGroups))}

            {isLastSheet && mishnah.marginNote && (
              <aside className="margin-note-box" aria-label="הערת מפרשים והלכה">
                <div className="margin-note-title">
                  {formatHebrew(mishnah.marginNote.title, showNikud)}
                </div>
                <div className="margin-note-grid">
                  {mishnah.marginNote.items.map((item, idx) => (
                    <div className="margin-note-item" key={idx}>
                      <strong>{item.authority}</strong> {formatHebrew(item.text, showNikud)}
                    </div>
                  ))}
                </div>
              </aside>
            )}

            {isLastSheet && mishnah.closingColophon && (
              <aside className="closing-colophon-box" aria-label="הדרן עלך וחתימת המסכת">
                <div className="closing-colophon-hadran">
                  {formatHebrew(mishnah.closingColophon.hadran, showNikud)}
                </div>
                <div className="closing-colophon-sub">{mishnah.closingColophon.subtitle}</div>
              </aside>
            )}

            <footer className="book-running-foot">
              <span>{mishnah.sourcesColophon}</span>
              <span className="page-folio-num">{folios[pIdx + 1]}</span>
            </footer>
          </article>
        );
      })}
    </>
  );
}

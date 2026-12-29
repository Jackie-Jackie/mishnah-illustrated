import React from 'react';
import { formatHebrew } from '../utils/hebrew';
import { PageNoteTrigger } from './PageNotes';

export function IntroPage({ intro, folio, showNikud = true }) {
  const opening = intro.paragraphs.slice(0, 2);
  const fourRules = intro.paragraphs.slice(2, 6);
  const scope = intro.paragraphs.slice(6, 10);
  const gemaraNotes = intro.paragraphs.slice(10);

  return (
    <article id="section-intro" className="book-page intro-page" aria-label="עמוד א׳ · שער והקדמת קהתי">
      <div className="book-running-head">
        <span className="running-tractate">{intro.tractate}</span>
        <span className="running-ornament" aria-hidden="true">◆</span>
        <span className="running-loc-wrap">
          <span className="running-loc">סדר טהרות · הקדמה כללית</span>
          <PageNoteTrigger pageId="intro" pageLabel="שער והקדמה למסכת" />
        </span>
      </div>

      {/* Serene Cover Title + Botanical Header Vignette */}
      <div className="intro-cover-header">
        <div className="intro-kicker">{intro.subtitle}</div>
        <h1 className="intro-main-title">{intro.heading}</h1>
        <div className="intro-author">{intro.authorCredit}</div>
        <div className="intro-emblem-wrap">
          <img
            src={intro.emblemImage}
            alt="עיטור בוטני של פירות מסכת עוקצין: תאנה, רימון, ענבים, חיטים וזיתים"
            className="intro-emblem-img"
          />
        </div>
      </div>

      {/* Verbatim Kehati Opening */}
      <div className="intro-prose-block">
        {opening.map((p, idx) => (
          <p key={idx} className="intro-p">
            {formatHebrew(p, showNikud)}
          </p>
        ))}
      </div>

      {/* The 4 Foundational Rules of Tum'at Ochlin (Kehati verbatim) */}
      <section className="intro-rules-box" aria-label="ארבעת עיקרי טומאת אוכלים">
        <div className="intro-rules-heading">ארבעת עיקרי ההלכות של טומאת אוכלים</div>
        <div className="intro-rules-list">
          {fourRules.map((rule, idx) => (
            <p key={idx} className="intro-rule-p">
              {formatHebrew(rule, showNikud)}
            </p>
          ))}
        </div>
        <div className="liquids-strip" aria-label="שבעת המשקים המכשירים">
          <span className="liquids-label">שבעת המשקים המכשירים (י״ד ש״ח ד״ם):</span>
          <div className="liquids-pills">
            {intro.sevenLiquids.map((liq) => (
              <span key={liq} className="liquid-pill">
                {formatHebrew(liq, showNikud)}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Scope & Naming of Uktzin (Kehati verbatim) */}
      <div className="intro-prose-block">
        {scope.map((p, idx) => (
          <p key={idx} className="intro-p">
            {formatHebrew(p, showNikud)}
          </p>
        ))}
      </div>

      {/* Talmudic Notes on the Depth of Uktzin (Kehati verbatim) */}
      <aside className="intro-gemara-box" aria-label="מעלתה ועומקה של מסכת עוקצין בגמרא">
        {gemaraNotes.map((p, idx) => (
          <p key={idx} className="intro-gemara-p">
            {formatHebrew(p, showNikud)}
          </p>
        ))}
      </aside>

      <footer className="book-running-foot">
        <span>{intro.colophon}</span>
        <span className="page-folio-num">{folio}</span>
      </footer>
    </article>
  );
}

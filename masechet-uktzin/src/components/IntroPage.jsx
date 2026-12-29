import React from 'react';
import { formatHebrew } from '../utils/hebrew';
import { PageNoteTrigger } from './PageNotes';

export function IntroPage({ intro, folio, showNikud = true }) {
  return (
    <article
      id="section-intro"
      className="book-page intro-page"
      aria-label="עמוד א׳ · שער ומדריך לדפי העזר"
    >
      <div className="book-running-head">
        <span className="running-tractate">{intro.tractate}</span>
        <span className="running-ornament" aria-hidden="true">
          ◆
        </span>
        <span className="running-loc-wrap">
          <span className="running-loc">סדר טהרות · שער ומבוא</span>
          <PageNoteTrigger pageId="intro" pageLabel="שער ומדריך למסכת עוקצין" />
        </span>
      </div>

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

      <div className="intro-prose-block">
        {(intro.overviewParagraphs || []).map((p, idx) => (
          <p key={idx} className="intro-p">
            {formatHebrew(p, showNikud)}
          </p>
        ))}
      </div>

      <section className="intro-rules-box" aria-label="מושגי היסוד של המסכת">
        <div className="intro-rules-heading">ארבעת מושגי היסוד במסכת עוקצין</div>
        <div className="vc-intro-grid">
          {(intro.coreConcepts || []).map((c, idx) => (
            <div key={idx} className="vc-intro-card" style={{ '--ic-c': c.color }}>
              <div className="vc-intro-card-title">{formatHebrew(c.title, showNikud)}</div>
              <p className="vc-intro-card-text">{formatHebrew(c.text, showNikud)}</p>
            </div>
          ))}
        </div>
        <div className="liquids-strip" aria-label="שבעת המשקים המכשירים">
          <span className="liquids-label">שבעת המשקים המכשירים (י״ד ש״ח ד״ם):</span>
          <div className="liquids-pills">
            {(intro.sevenLiquids || []).map((liq) => (
              <span key={liq} className="liquid-pill">
                {formatHebrew(liq, showNikud)}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="intro-gemara-box" aria-label="איך לומדים עם דפי העזר">
        <div className="intro-rules-heading" style={{ marginBottom: '0.22rem' }}>
          איך להשתמש בדפי העזר המאוירים
        </div>
        {(intro.guideBullets || []).map((b, idx) => (
          <p key={idx} className="intro-gemara-p">
            <strong>{b.label}:</strong> {formatHebrew(b.text, showNikud)}
          </p>
        ))}
      </section>

      <footer className="book-running-foot">
        <span>{intro.colophon}</span>
        <span className="page-folio-num">{folio}</span>
      </footer>
    </article>
  );
}

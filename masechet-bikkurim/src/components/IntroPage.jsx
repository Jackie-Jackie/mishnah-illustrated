import React from 'react';
import { formatHebrew } from '../utils/hebrew';

export function IntroPage({ intro, folios, showNikud = true }) {
  const splitAt = intro.splitAt && intro.splitAt < intro.paragraphs.length ? intro.splitAt : null;
  const page1Paras = splitAt ? intro.paragraphs.slice(0, splitAt) : intro.paragraphs;
  const page2Paras = splitAt ? intro.paragraphs.slice(splitAt) : [];
  const totalP1Chars = page1Paras.join(' ').length;
  const isCompactP1 = totalP1Chars > 1850;
  const isCompactP2 = page2Paras.join(' ').length > 1850;

  return (
    <>
      <article id="section-intro" className="book-page intro-page" aria-label="עמוד א׳ — שער והקדמת קהתי">
        <div className="book-running-head">
          <span className="running-tractate">{intro.tractate}</span>
          <span className="running-loc">{intro.orderLabel || 'הקדמה כללית'}</span>
        </div>

        <div className="intro-cover-header">
          <div className="intro-kicker">{intro.subtitle}</div>
          <h1 className="intro-main-title">{intro.heading}</h1>
          <div className="intro-author">{intro.authorCredit}</div>
          {intro.emblemImage && (
            <div className="intro-emblem-wrap">
              <img
                src={intro.emblemImage}
                alt={intro.emblemAlt || intro.heading}
                className="intro-emblem-img"
              />
            </div>
          )}
        </div>

        <div className="intro-prose-block">
          {page1Paras.map((p, idx) => (
            <p key={idx} className={`intro-p ${isCompactP1 ? 'intro-p--compact' : ''}`}>
              {formatHebrew(p, showNikud)}
            </p>
          ))}
        </div>

        {!splitAt && intro.highlightBox && (
          <section className="intro-rules-box" aria-label={intro.highlightBox.title}>
            <div className="intro-rules-heading">{intro.highlightBox.title}</div>
            {intro.highlightBox.summary && (
              <p className="intro-rule-p">{intro.highlightBox.summary}</p>
            )}
            {intro.highlightBox.pills && (
              <div className="liquids-strip">
                <span className="liquids-label">{intro.highlightBox.pillsLabel}</span>
                <div className="liquids-pills">
                  {intro.highlightBox.pills.map((pill) => (
                    <span key={pill} className="liquid-pill">
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        <footer className="book-running-foot">
          <span>{intro.colophon}</span>
          <span className="page-folio-num">{folios[0]}</span>
        </footer>
      </article>

      {splitAt && (
        <article className="book-page intro-page" aria-label="המשך הקדמת קהתי">
          <div className="book-running-head">
            <span className="running-tractate">{intro.tractate}</span>
            <span className="running-loc">הקדמת הרב פנחס קהתי (המשך)</span>
          </div>

          <div className="intro-prose-block">
            {page2Paras.map((p, idx) => (
              <p key={idx} className={`intro-p ${isCompactP2 ? 'intro-p--compact' : ''}`}>
                {formatHebrew(p, showNikud)}
              </p>
            ))}
          </div>

          {intro.highlightBox && (
            <section className="intro-rules-box" aria-label={intro.highlightBox.title}>
              <div className="intro-rules-heading">{intro.highlightBox.title}</div>
              {intro.highlightBox.summary && (
                <p className="intro-rule-p">{intro.highlightBox.summary}</p>
              )}
              {intro.highlightBox.pills && (
                <div className="liquids-strip">
                  <span className="liquids-label">{intro.highlightBox.pillsLabel}</span>
                  <div className="liquids-pills">
                    {intro.highlightBox.pills.map((pill) => (
                      <span key={pill} className="liquid-pill">
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          <footer className="book-running-foot">
            <span>{intro.colophon}</span>
            <span className="page-folio-num">{folios[1]}</span>
          </footer>
        </article>
      )}
    </>
  );
}

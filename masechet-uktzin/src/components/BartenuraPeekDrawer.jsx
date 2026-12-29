import React from 'react';
import { BookOpen, ExternalLink, X } from 'lucide-react';
import { formatHebrew } from '../utils/hebrew';

export function BartenuraPeekDrawer({ mishnah, showNikud, onClose }) {
  if (!mishnah) return null;

  const [ch, num] = mishnah.id.split('-');
  const sefariaUrl = `https://www.sefaria.org/Mishnah_Oktzin.${ch}.${num}?lang=he&with=Kehati`;
  const entries = mishnah.bartenuraEntries || [];

  return (
    <div
      className="drawer-backdrop bartenura-peek-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`פירוש הרע״ב ל${mishnah.chapterNum} ${mishnah.mishnahNum}`}
      onClick={onClose}
    >
      <div className="drawer-panel notes-drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <div className="notes-drawer-title">
              <BookOpen size={16} style={{ verticalAlign: '-2px', marginLeft: 6 }} />
              פירוש רבי עובדיה מברטנורא
            </div>
            <div className="notes-drawer-sub">
              {mishnah.tractate} · {mishnah.chapterNum} {mishnah.mishnahNum}
            </div>
          </div>
          <button type="button" className="btn-quiet" onClick={onClose} aria-label="סגור">
            <X size={15} />
          </button>
        </div>

        <div className="drawer-scroll">
          <div className="peek-external-strip">
            <a
              href={sefariaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="peek-sefaria-link"
            >
              <span>פתח פירוש קהתי ומפרשים נוספים ב-Sefaria</span>
              <ExternalLink size={14} />
            </a>
          </div>

          <div className="peek-entries">
            {entries.map((entry, idx) => (
              <p key={idx} className="peek-entry-p">
                {entry.dh && (
                  <span className="row-entry-dh">{formatHebrew(entry.dh, showNikud)}</span>
                )}
                {formatHebrew(entry.text, showNikud)}
              </p>
            ))}
          </div>

          <div className="peek-colophon">
            פירוש הרע״ב: מהדורת תורת אמת (CC-BY-NC) · מוסתר אוטומטית בהדפסה ל-PDF
          </div>
        </div>
      </div>
    </div>
  );
}

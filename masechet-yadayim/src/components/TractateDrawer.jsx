import React from 'react';
import { BookOpen, X, CheckCircle2, Clock } from 'lucide-react';
import { TRACTATE_INDEX } from '../data/tractateIndex';

export function TractateDrawer({ isOpen, onClose, onJumpTo }) {
  if (!isOpen) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`מפת ${TRACTATE_INDEX.title}`}
      onClick={onClose}
    >
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <div style={{ fontFamily: 'var(--font-torah)', fontWeight: 700, fontSize: '1.25rem' }}>
              {TRACTATE_INDEX.title}
            </div>
            <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
              {TRACTATE_INDEX.totalChapters} פרקים · {TRACTATE_INDEX.totalMishnayot} משניות · המסכת המלאה מוכנה
            </div>
          </div>
          <button
            type="button"
            className="btn-quiet"
            onClick={onClose}
            aria-label="סגור מפת מסכת"
            style={{ padding: '0.35rem 0.5rem' }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-scroll">
          <a href="../" className="drawer-library-link">
            <BookOpen size={15} />
            <span>חזרה לספריית המשנה המאוירת</span>
          </a>

          {TRACTATE_INDEX.chapters.map((ch) => (
            <div className="chapter-block" key={ch.chapter}>
              <h3 className="chapter-block-title">
                {ch.hebrewNum}: {ch.title}
              </h3>
              {ch.mishnayot.map((m) => {
                const isReady = m.status === 'ready';
                return (
                  <button
                    key={m.id}
                    type="button"
                    className={`mishnah-nav-item ${isReady ? 'ready' : 'planned'}`}
                    disabled={!isReady}
                    onClick={() => {
                      if (isReady) {
                        onJumpTo(m.id);
                        onClose();
                      }
                    }}
                  >
                    <span>
                      <strong>{m.id === 'intro' ? 'הקדמה' : `משנה ${m.num}`}</strong>: {m.title}
                    </span>
                    {isReady ? (
                      <span className="status-pill-ready">
                        <CheckCircle2 size={12} style={{ verticalAlign: '-2px', marginLeft: 3 }} />
                        מוכן
                      </span>
                    ) : (
                      <span className="status-pill-planned">
                        <Clock size={11} style={{ verticalAlign: '-2px', marginLeft: 3 }} />
                        בהמשך
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}
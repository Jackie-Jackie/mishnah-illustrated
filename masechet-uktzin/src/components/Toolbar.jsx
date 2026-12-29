import React from 'react';
import { BookOpen, Map, MessageSquarePlus, Printer, Type } from 'lucide-react';
import { usePageNotes } from './PageNotes';

const CHAPTER_TABS = [
  { id: 'all', label: 'כל המסכת' },
  { id: 1, label: 'פרק א׳' },
  { id: 2, label: 'פרק ב׳' },
  { id: 3, label: 'פרק ג׳' },
];

const CHAPTER_JUMPS = {
  all: [
    { id: 'intro', label: 'הקדמה' },
    { id: '1-1', label: 'פרק א׳' },
    { id: '2-1', label: 'פרק ב׳' },
    { id: '3-1', label: 'פרק ג׳' },
    { id: '3-12', label: 'סיום (ג:יב)' },
  ],
  1: [
    { id: 'intro', label: 'הקדמה' },
    { id: '1-1', label: 'א׳' },
    { id: '1-2', label: 'ב׳' },
    { id: '1-3', label: 'ג׳' },
    { id: '1-4', label: 'ד׳' },
    { id: '1-5', label: 'ה׳' },
    { id: '1-6', label: 'ו׳' },
  ],
  2: [
    { id: '2-1', label: 'א׳' },
    { id: '2-2', label: 'ב׳' },
    { id: '2-3', label: 'ג׳' },
    { id: '2-4', label: 'ד׳' },
    { id: '2-5', label: 'ה׳' },
    { id: '2-6', label: 'ו׳' },
    { id: '2-7', label: 'ז׳' },
    { id: '2-8', label: 'ח׳' },
    { id: '2-9', label: 'ט׳' },
    { id: '2-10', label: 'י׳' },
  ],
  3: [
    { id: '3-1', label: 'א׳' },
    { id: '3-2', label: 'ב׳' },
    { id: '3-3', label: 'ג׳' },
    { id: '3-4', label: 'ד׳' },
    { id: '3-5', label: 'ה׳' },
    { id: '3-6', label: 'ו׳' },
    { id: '3-7', label: 'ז׳' },
    { id: '3-8', label: 'ח׳' },
    { id: '3-9', label: 'ט׳' },
    { id: '3-10', label: 'י׳' },
    { id: '3-11', label: 'י״א' },
    { id: '3-12', label: 'י״ב' },
  ],
};

export function Toolbar({
  activeChapter,
  onSelectChapter,
  showNikud,
  onToggleNikud,
  onOpenDrawer,
  onJumpTo,
  onPrint,
  visiblePages,
  totalTractatePages,
}) {
  const notesCtx = usePageNotes();
  const jumps = CHAPTER_JUMPS[activeChapter] || CHAPTER_JUMPS.all;
  const subLabel =
    activeChapter === 'all'
      ? `3 פרקים · ${totalTractatePages} עמודים`
      : `פרק ${activeChapter === 1 ? 'א׳' : activeChapter === 2 ? 'ב׳' : 'ג׳'} · ${visiblePages} עמודים`;

  return (
    <header className="desk-toolbar">
      <div className="desk-toolbar-inner">
        <div className="toolbar-brand">
          <a href="../" className="btn-library-back" title="חזרה לספריית המסכתות">
            <BookOpen size={14} />
            <span>ספרייה</span>
          </a>
          <div className="toolbar-monogram" aria-hidden="true">
            עו
          </div>
          <div className="toolbar-brand-text">
            <span className="toolbar-title">מסכת עוקצין המאוירת</span>
            <span className="toolbar-sub">{subLabel}</span>
          </div>
        </div>

        <div className="toolbar-nav-cluster">
          <div className="toolbar-chapters" role="tablist" aria-label="בחירת פרק">
            {CHAPTER_TABS.map((tab) => (
              <button
                key={String(tab.id)}
                type="button"
                role="tab"
                aria-selected={activeChapter === tab.id}
                className={`chapter-tab ${activeChapter === tab.id ? 'active' : ''}`}
                onClick={() => onSelectChapter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <nav className="toolbar-jumps" aria-label="מעבר מהיר למשנה">
            {jumps.map((j) => (
              <button
                key={j.id}
                type="button"
                className="jump-pill"
                onClick={() => onJumpTo(j.id)}
              >
                {j.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="toolbar-actions">
          <button type="button" className="btn-quiet" onClick={onOpenDrawer}>
            <Map size={15} />
            <span>מפה</span>
          </button>

          <button
            type="button"
            className={`btn-quiet ${showNikud ? 'active' : ''}`}
            onClick={onToggleNikud}
          >
            <Type size={15} />
            <span>{showNikud ? 'ניקוד' : 'ללא ניקוד'}</span>
          </button>

          <button
            type="button"
            className={`btn-quiet ${notesCtx?.unlocked && notesCtx?.openCountTotal > 0 ? 'active' : ''}`}
            onClick={() => notesCtx?.openForPage(null, null)}
            title="הערות עריכה מסונכרנות"
          >
            <MessageSquarePlus size={15} />
            <span>
              הערות{notesCtx?.unlocked && notesCtx.openCountTotal > 0 ? ` (${notesCtx.openCountTotal})` : ''}
            </span>
          </button>

          <button type="button" className="btn-quiet btn-pdf" onClick={onPrint}>
            <Printer size={15} />
            <span className="btn-pdf-label">הדפסה / PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}

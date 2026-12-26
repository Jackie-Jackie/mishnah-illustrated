import React from 'react';
import { BookOpen, Map, Printer, Type } from 'lucide-react';

export function Toolbar({
  tractateMeta,
  chaptersIndex,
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
  const compactMulti = chaptersIndex.length > 4;
  const chapterTabs = [
    { id: 'all', label: compactMulti ? 'הכל' : 'כל המסכת' },
    ...chaptersIndex.map((c) => ({
      id: c.chapter,
      label: compactMulti ? `פ״${c.hebrewNum.replace(/^פרק\s+/, '').replace(/׳$/, '')}` : c.hebrewNum,
    })),
  ];

  const jumps =
    activeChapter === 'all'
      ? [
          { id: 'intro', label: 'הקדמה' },
          ...chaptersIndex.map((c) => ({
            id: c.mishnayot.find((m) => m.id !== 'intro')?.id || 'intro',
            label: compactMulti ? c.hebrewNum.replace(/^פרק\s+/, '') : c.hebrewNum,
          })),
        ]
      : (chaptersIndex.find((c) => c.chapter === activeChapter)?.mishnayot || []).map((m) => ({
          id: m.id,
          label: m.id === 'intro' ? 'הקדמה' : m.num,
        }));

  const activeObj = chaptersIndex.find((c) => c.chapter === activeChapter);
  const subLabel =
    activeChapter === 'all'
      ? `${chaptersIndex.length} פרקים · ${totalTractatePages} עמודים`
      : `${activeObj?.hebrewNum || ''} · ${visiblePages} עמודים`;

  return (
    <header className="desk-toolbar">
      <div className="desk-toolbar-inner">
        <div className="toolbar-brand">
          <a href="../" className="btn-library-back" title="חזרה לספריית המסכתות">
            <BookOpen size={14} />
            <span>ספרייה</span>
          </a>
          <div className="toolbar-monogram" aria-hidden="true">
            {tractateMeta.monogram}
          </div>
          <div>
            <span className="toolbar-title">{tractateMeta.title} המאוירת</span>
            <span className="toolbar-sub">{subLabel}</span>
          </div>
        </div>

        <div className="toolbar-nav-cluster">
          <div className="toolbar-chapters" role="tablist" aria-label="בחירת פרק">
            {chapterTabs.map((tab) => (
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

          <button type="button" className="btn-quiet btn-pdf" onClick={onPrint}>
            <Printer size={15} />
            <span className="btn-pdf-label">הדפסה / PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}
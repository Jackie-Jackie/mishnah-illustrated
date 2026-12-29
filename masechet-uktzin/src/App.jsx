import React, { useMemo, useState } from 'react';
import { Toolbar } from './components/Toolbar';
import { TractateDrawer } from './components/TractateDrawer';
import { IntroPage } from './components/IntroPage';
import { MishnahBookPages } from './components/MishnahBookPages';
import { VisualCompanionPage } from './components/VisualCompanionPage';
import { BartenuraPeekDrawer } from './components/BartenuraPeekDrawer';
import { PageNotesDrawer, PageNotesProvider } from './components/PageNotes';
import { CHAPTER_1_INTRO, CHAPTER_1_MISHNAYOT } from './data/chapter1';
import { CHAPTER_2_MISHNAYOT } from './data/chapter2';
import { CHAPTER_3_MISHNAYOT } from './data/chapter3';
import { toHebrewFolio } from './utils/hebrew';

export default function App() {
  const [activeChapter, setActiveChapter] = useState('all');
  const [showNikud, setShowNikud] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [peekMishnah, setPeekMishnah] = useState(null);

  const { allBlocks, totalTractatePages } = useMemo(() => {
    const tagged = [
      ...CHAPTER_1_MISHNAYOT.map((m) => ({ chapter: 1, mishnah: m })),
      ...CHAPTER_2_MISHNAYOT.map((m) => ({ chapter: 2, mishnah: m })),
      ...CHAPTER_3_MISHNAYOT.map((m) => ({ chapter: 3, mishnah: m })),
    ];

    let folioNum = 2;
    const blocks = tagged.map(({ chapter, mishnah }) => {
      let count;
      if (mishnah.companionMode) {
        count = mishnah.sheets ? mishnah.sheets.length : 1;
      } else {
        count = mishnah.singlePage
          ? 1
          : 1 + (mishnah.bartenuraPages ? mishnah.bartenuraPages.length : 1);
      }
      const folios = [];
      for (let i = 0; i < count; i++) {
        folios.push(toHebrewFolio(folioNum++));
      }
      return { chapter, mishnah, folios };
    });

    return {
      allBlocks: blocks,
      totalTractatePages: folioNum - 1,
    };
  }, []);

  const showIntro = activeChapter === 'all' || activeChapter === 1;
  const visibleBlocks = useMemo(
    () =>
      activeChapter === 'all'
        ? allBlocks
        : allBlocks.filter((b) => b.chapter === activeChapter),
    [allBlocks, activeChapter]
  );

  const visiblePages =
    (showIntro ? 1 : 0) +
    visibleBlocks.reduce((sum, b) => sum + b.folios.length, 0);

  const handleSelectChapter = (chapterId) => {
    setActiveChapter(chapterId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpTo = (sectionId) => {
    const targetChapter =
      sectionId === 'intro' ? 1 : Number(sectionId.split('-')[0]);

    if (activeChapter !== 'all' && activeChapter !== targetChapter) {
      setActiveChapter(targetChapter);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          const el = document.getElementById(`section-${sectionId}`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
      return;
    }

    const el = document.getElementById(`section-${sectionId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <PageNotesProvider tractate="uktzin">
      <Toolbar
        activeChapter={activeChapter}
        onSelectChapter={handleSelectChapter}
        showNikud={showNikud}
        onToggleNikud={() => setShowNikud((v) => !v)}
        onOpenDrawer={() => setDrawerOpen(true)}
        onJumpTo={handleJumpTo}
        onPrint={() => window.print()}
        visiblePages={visiblePages}
        totalTractatePages={totalTractatePages}
      />

      <main className="book-desk">
        {showIntro && (
          <IntroPage intro={CHAPTER_1_INTRO} folio={toHebrewFolio(1)} showNikud={showNikud} />
        )}

        {visibleBlocks.map(({ mishnah, folios }) =>
          mishnah.companionMode ? (
            <VisualCompanionPage
              key={mishnah.id}
              mishnah={mishnah}
              showNikud={showNikud}
              folios={folios}
              onOpenBartenura={setPeekMishnah}
            />
          ) : (
            <MishnahBookPages
              key={mishnah.id}
              mishnah={mishnah}
              showNikud={showNikud}
              folios={folios}
            />
          )
        )}
      </main>

      <TractateDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onJumpTo={handleJumpTo}
      />

      <BartenuraPeekDrawer
        mishnah={peekMishnah}
        showNikud={showNikud}
        onClose={() => setPeekMishnah(null)}
      />

      <PageNotesDrawer />
    </PageNotesProvider>
  );
}

import React, { useMemo, useState } from 'react';
import { Toolbar } from './components/Toolbar';
import { TractateDrawer } from './components/TractateDrawer';
import { IntroPage } from './components/IntroPage';
import { MishnahBookPages } from './components/MishnahBookPages';
import { TRACTATE_META, TRACTATE_INTRO, ALL_CHAPTERS } from './data/tractateData';
import { TRACTATE_INDEX } from './data/tractateIndex';
import { toHebrewFolio } from './utils/hebrew';

export default function App() {
  const [activeChapter, setActiveChapter] = useState('all');
  const [showNikud, setShowNikud] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const { introFolios, allBlocks, totalTractatePages } = useMemo(() => {
    const introCount =
      TRACTATE_INTRO.splitAt && TRACTATE_INTRO.splitAt < TRACTATE_INTRO.paragraphs.length ? 2 : 1;
    let folioNum = 1;
    const iFolios = [];
    for (let i = 0; i < introCount; i++) iFolios.push(toHebrewFolio(folioNum++));

    const blocks = [];
    for (const ch of ALL_CHAPTERS) {
      for (const mishnah of ch.mishnayot) {
        const count = mishnah.singlePage
          ? 1
          : 1 + (mishnah.bartenuraPages ? mishnah.bartenuraPages.length : 1);
        const folios = [];
        for (let i = 0; i < count; i++) folios.push(toHebrewFolio(folioNum++));
        blocks.push({ chapter: ch.chapter, mishnah, folios });
      }
    }

    return {
      introFolios: iFolios,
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
    (showIntro ? introFolios.length : 0) +
    visibleBlocks.reduce((sum, b) => sum + b.folios.length, 0);

  const handleSelectChapter = (chapterId) => {
    setActiveChapter(chapterId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpTo = (sectionId) => {
    const targetChapter = sectionId === 'intro' ? 1 : Number(sectionId.split('-')[0]);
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
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Toolbar
        tractateMeta={TRACTATE_META}
        chaptersIndex={TRACTATE_INDEX.chapters}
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
        {showIntro && <IntroPage intro={TRACTATE_INTRO} folios={introFolios} showNikud={showNikud} />}

        {visibleBlocks.map(({ mishnah, folios }) => (
          <MishnahBookPages
            key={mishnah.id}
            mishnah={mishnah}
            showNikud={showNikud}
            folios={folios}
          />
        ))}
      </main>

      <TractateDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onJumpTo={handleJumpTo}
      />
    </>
  );
}

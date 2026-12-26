import canonical from '../canonical/p3-m4.json' with { type: 'json' };

export const MISHNAH_P3_M4 = {
  id: '3-4',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ד׳',
  title: 'גיליונות ספר תורה: למעלה, למטה, בתחילה ובסוף',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'השוליים החלקים שבקלף הספר (הגיליונות) נתקדשו בקדושת הספר וכולם מטמאים את הידיים: השוליים שמלמעלה (שלוש אצבעות), השוליים שמלמטה (טפח), הגיליון שבראש הספר (כדי היקף גלילת הספר כולו) והגיליון שבסופו (כדי לגלול את העמוד; ובתנ״ך המחובר יחד הסדר הפוך שלא תהא תורה שומר לנביאים וכתובים). רבי יהודה מסייג את הגיליון שבסוף הספר וקובע שאינו מטמא את הידיים עד שיחברו לו עמוד.',
  categories: [
    {
      id: 'tamei',
      label: 'גיליונות עליון ותחתון',
      meaning: 'שלוש אצבעות מעל הכתב וטפח מתחתיו',
      rule: 'מטמאים את הידיים · קדושת הקלף\u00A0✓',
    },
    {
      id: 'reviit',
      label: 'גיליון התחילה והסוף',
      meaning: 'היקף כל הספר בראשו וכדי עמוד בסופו',
      rule: 'מטמאים את הידיים · בתנ״ך מחובר להפך',
    },
    {
      id: 'machloket',
      label: 'שיטת רבי יהודה בסוף הספר',
      meaning: 'הגיליון האחרון לפני חיבור העמוד',
      rule: 'תנא קמא מטמא מיד · רבי יהודה תולה בעמוד',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'ספר תורה: עמוד עץ הזית (משמאל), הגיליון העליון (מימין למעלה) והיריעות התפורות',
    image: './illustrations/ch3-torah-scroll.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'machloket',
        text: 'עמוד הספר (רבי יהודה)',
        target: { x: 350, y: 340 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tamei',
        text: 'גיליון עליון ג׳ אצבעות',
        target: { x: 560, y: 295 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'reviit',
        text: 'דפי הקלף וגיליון הסוף',
        target: { x: 500, y: 370 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  plateCue: 'ch3-torah-scroll',
  bartenuraGroups: [
    {
      id: 'm3-4-top-bottom',
      category: 'tamei',
      heading: 'שיעור הגיליונות העליון והתחתון',
      entries: canonical.bartenuraEntries.slice(0, 1),
      noFigure: true,
    },
    {
      id: 'm3-4-start-end',
      category: 'reviit',
      heading: 'גיליון התחילה והסוף בספר תורה לבדו ובתנ״ך מחובר',
      entries: canonical.bartenuraEntries.slice(1, 2),
      noFigure: true,
    },
  ],
};

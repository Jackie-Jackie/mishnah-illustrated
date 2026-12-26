import canonical from '../canonical/p2-m6.json' with { type: 'json' };

export const MISHNAH_P2_M6 = {
  id: '2-6',
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ו׳',
  title: 'חבית ששקעה בתוך בור של יין — גבול השפה',
  plateCue: 'ch2-amphora-stew',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'חבית חרס של יין (משמאל) ומישור הנוזל בכלי הסמוך (מימין) — גבול השפה לפנים ולחוץ',
    image: './illustrations/ch2-amphora-stew.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'pasul',
        text: 'מן השפה ולפנים — חיבור',
        target: { x: 395, y: 340 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'מן השפה ולחוץ — טהור',
        target: { x: 575, y: 380 },
        pos: { x: 755, y: 95 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'חבית של יין תרומה שנפלה ושקעה בתוך בור של יין חולין, כך שיין הבור צף מעל פיה. קו שפת החבית קובע את גבול החיבור: שלשל טבול יום ידו ונגע ביין מן השפה ולפנים, הרי זה חיבור ונפסל כל יין התרומה שבחבית; נגע מן השפה ולחוץ (ביין הבור שמחוץ לפי החבית), אינו חיבור. רבי יוחנן בן נורי מחמיר שאפילו עלה יין הבור רום קומה מעל פיה ונגע כנגד פיה הרי זה חיבור, ואין הלכה כמותו.',
  categories: [
    {
      id: 'pasul',
      label: 'מן השפה ולפנים',
      meaning: 'הכניס טבול יום ידו לתוך חלל פי החבית',
      rule: 'חיבור גמור · כל יין התרומה שבחבית נפסל',
    },
    {
      id: 'tahor',
      label: 'מן השפה ולחוץ (להלכה)',
      meaning: 'נגע ביין החולין שמחוץ לפי החבית',
      rule: 'אינו חיבור · יין התרומה שבחבית טהור\u00A0✓',
    },
    {
      id: 'machloket',
      label: 'רבי יוחנן בן נורי',
      meaning: 'מחייב חיבור אף ברום קומה כנגד פי החבית',
      rule: 'אין הלכה כרבי יוחנן בן נורי\u00A0✕ · הגבול הוא השפה',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm2-6-inside',
      category: 'pasul',
      heading: 'א׳. חבית יין תרומה ששקעה בבור חולין — מגע מן השפה ולפנים',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm2-6-outside',
      category: 'tahor',
      heading: 'ב׳. מגע מן השפה ולחוץ ושיטת רבי יוחנן בן נורי',
      entries: canonical.bartenuraEntries.slice(2, 4),
      noFigure: true,
    },
  ],
};

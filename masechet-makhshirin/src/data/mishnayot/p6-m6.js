import canonical from '../canonical/p6-m6.json' with { type: 'json' };

export const MISHNAH_P6_M6 = {
  id: '6-6',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ו׳',
  mishnahNum: 'משנה ו׳',
  title: 'משקין הטמאים שמטמאים ומכשירים כאחד',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch6-seven-liquids',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה מונה שישה משקים טמאים מן התורה שמטמאים ומכשירים כאחד (אף בלא כוונה): זובו של זב, רוקו, שכבת זרעו, מימי רגליו, רביעית דם מן המת, ודם הנידה. שלושה תנאים חולקים כל אחד על פרט אחד וממעטים אותו מהכשר: רבי אליעזר ממעט שכבת זרע, רבי אלעזר בן עזריה ממעט דם הנידה, ורבי שמעון ממעט דם המת (ומוסיף שאם נפל על דלעת שלא הוכשרה, מגרדים אותו והדלעת טהורה). ופוסק הרע״ב שאין הלכה כאף אחד משלושת התנאים החולקים, אלא כולם מטמאים ומכשירים כתנא קמא.',
  categories: [
    {
      id: 'ki-yutan',
      label: 'ששת המשקין הטמאים (הלכה)',
      meaning: 'זוב, רוק, שכבת זרע ומי רגליים של זב, רביעית דם המת ודם נידה',
      rule: 'מטמאין ומכשירין כתנא קמא',
    },
    {
      id: 'safek',
      label: 'רבי אליעזר ורבי אלעזר בן עזריה',
      meaning: 'רבי אליעזר: שכבת זרע אינה מכשרת · רבי אלעזר בן עזריה: דם נידה אינו מכשיר',
      rule: 'אין הלכה כמותם',
    },
    {
      id: 'safek',
      label: 'דעת רבי שמעון בדם המת',
      meaning: 'דם המת אינו מכשיר, ואם נפל על דלעת גורדה וטהורה (אין הלכה)',
      rule: 'אין הלכה כרבי שמעון',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'משקין הטמאים שמטמאים ומכשירים כאחד כתולדות מים ודם: הלכה כתנא קמא בכולם',
    image: './illustrations/ch6-seven-liquids.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'תולדות מים (רוק וזוב)',
        target: { x: 395, y: 315 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'mashkeh',
        text: 'דם המת ודם הנידה (הלכה)',
        target: { x: 605, y: 345 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'safek',
        text: 'ששת המשקין — מטמאין',
        target: { x: 475, y: 405 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm6-6-shisha',
      category: 'ki-yutan',
      heading: 'מקור ששת המשקים המטמאים ומכשירים מן הפסוקים',
      entries: canonical.bartenuraEntries.slice(0, 6),
      noFigure: true,
    },
    {
      id: 'm6-6-cholkin',
      category: 'safek',
      heading: 'שיטות התנאים החולקים והכרעת ההלכה כתנא קמא',
      entries: canonical.bartenuraEntries.slice(6),
      noFigure: true,
    },
  ],
};

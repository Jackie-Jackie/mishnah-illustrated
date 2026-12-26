import canonical from '../canonical/p4-m9.json' with { type: 'json' };

export const MISHNAH_P4_M9 = {
  id: '4-9',
  singlePage: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ט׳',
  title: 'הממלא מים בקילון: כמה זמן נותרת לחות התעלה מכשירה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch4-marzev-spout',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המושך מים להשקיית שדה דרך תעלת הולכה (״קילון״): מאחר שהמים הומשכו בה לרצון, פירות הנופלים לתוכה במשך שלושה ימים מוכשרים לטומאה, כי סתם קילון אינו מתייבש בפחות משלושה ימים. רבי עקיבא מוסיף ומדייק את המציאות בפועל: אם ידוע שהתייבשו המים מיד — טהורים מיד; ואם ידוע שלא נגבו — אף עד שלושים יום מכשירים. ומבאר הרע״ב (על פי התוספתא) שאין כאן מחלוקת, אלא תנא קמא מדבר בסתם ורבי עקיבא בידוע.',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'תעלת הולכת מים (קילון): סתמה אינה מתייבשת עד שלושה ימים, ובידוע — הכול תלוי בייבוש',
    image: './illustrations/ch4-marzev-spout.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'תעלת הולכת המים לרצון',
        target: { x: 470, y: 260 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'נגבו המים — מיד טהורים',
        target: { x: 550, y: 505 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm4-9-all',
      category: 'ki-yutan',
      heading: 'פירוש הרע״ב: מהו קילון וההתאמה בין תנא קמא לרבי עקיבא',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};

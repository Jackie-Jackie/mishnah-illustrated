import canonical from '../canonical/p2-m7.json' with { type: 'json' };

export const MISHNAH_P2_M7 = {
  id: '2-7',
  tractate: 'מסכת ביכורים',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ז׳',
  title: 'דם מהלכי שתיים (דם אדם): הכשר זרעים ופטור משום דם',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  singlePage: true,
  forceDense: 'dense',
  gentleIntro:
    'דם מהלכי שתיים (דם אדם) משמש דוגמה לדבר השווה לצד אחד בדין אחד ולצד אחר בדין שני: הוא שווה לדם בהמה בהכשר זרעים לטומאה, ושווה לדם השרץ בפטור מחיוב אכילת דם. הברטנורא משלים את לשון המשנה הקצרה ומבאר את חילוקי ההתראה.',
  visualBlock: {
    type: 'table',
    compact: true,
    dense: true,
    badge: 'טבלה השוואתית',
    title: 'השוואת דם בהמה, דם אדם ודם השרץ',
    columns: ['סוג הדם', 'הכשר זרעים', 'חיוב אכילה משום דם', 'הערה משלימה'],
    rows: [
      {
        category: 'mevi-kore',
        cells: [
          'דם בהמה טהורה',
          {
            text: 'מכשיר ✓',
            sub: '״על הארץ תשפכנו כמים״ (דברים יב, טז)',
            category: 'mevi-kore',
            strong: true,
          },
          {
            text: 'חייב כרת ✓',
            sub: 'איסור דם מן התורה (״כל דם לא תאכלו״)',
            category: 'mevi-kore',
            strong: true,
          },
          'מקור ההיקש למים לעניין הכשר זרעים ולאיסור אכילת דם.',
        ],
      },
      {
        category: 'mevi-lo-kore',
        cells: [
          { text: 'דם אדם', sub: 'מהלכי שתיים' },
          {
            text: 'מכשיר ✓',
            sub: 'שווה לדם בהמה (שבעה משקים)',
            category: 'mevi-kore',
            strong: true,
          },
          {
            text: 'פטור משום דם ✕',
            sub: 'אין בו כרת ולאו מן התורה (יכין)',
            category: 'mevi-lo-kore',
            strong: true,
          },
          'אסור באכילה מדרבנן אם פירש לכלי או לכיכר (רמב״ם, מאכלות אסורות ו, ב).',
        ],
      },
      {
        category: 'lo-mevi',
        cells: [
          { text: 'דם השרץ', sub: 'שמונה שרצים (ויקרא יא, כט)' },
          {
            text: 'אינו מכשיר ✕',
            sub: '״וזה לכם הטמא״ (מכשירין ו, ה)',
            category: 'lo-mevi',
            strong: true,
          },
          {
            text: 'פטור משום דם ✕',
            sub: 'פטור כשהתרו בו משום דם',
            category: 'lo-mevi',
            strong: true,
          },
          'חייב מלקות משום שרץ אם התרו בו משום שרץ, כי דמו כבשרו (רע״ב, רמב״ם ור״ש).',
        ],
      },
    ],
    footnote:
      'המשנה נקטה ״את הזרעים״ מלשון הכתוב ״וכי יותן מים על זרע״ (ויקרא יא, לח), והוא הדין לשאר אוכלים (קהתי).',
  },
  bartenuraGroups: [
    {
      id: 'p2-m7-g1',
      category: 'mevi-kore',
      heading: 'א׳. דם מהלכי שתיים והכשר הזרעים',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(0, 2),
    },
    {
      id: 'p2-m7-g2',
      category: 'lo-mevi',
      heading: 'ב׳. השוואתו לדם השרץ ודין ההתראה',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(2, 3),
    },
  ],
  marginNote: {
    title: 'לשון ״מהלכי שתיים״ וגדר האיסור (מפרשים)',
    items: [
      {
        authority: 'תוספות יום טוב:',
        text: 'לשון כוללת ופסיקה (״לישנא דפסיקא״) הבאה לכלול את כל מיני בני אדם לכל הדעות שבתלמוד.',
      },
      {
        authority: 'תפארת ישראל (יכין):',
        text: 'מביא בשם היעב״ץ שהלשון באה לרבות גם את ״אדני השדה״ (כלאיים ח, ה) הנחשבים מהלכי שתיים.',
      },
      {
        authority: 'משנה ראשונה (בקהתי):',
        text: 'לכלול גם דם הקזה מן החי המהלך, שהרי דם חללים כבר נלמד מן הפסוק ״ודם חללים ישתה״.',
      },
      {
        authority: 'ר״ש משאנץ ורמב״ם:',
        text: 'מן התורה אין בדם אדם אפילו מצוות פרישה (כתובות ס ע״א), אך אם פירש לכלי או לכיכר אסרוהו חכמים משום מראית העין.',
      },
    ],
  },
};

import canonical from '../canonical/p4-m5.json' with { type: 'json' };

export const MISHNAH_P4_M5 = {
  id: '4-5',
  tractate: 'מסכת ביכורים',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ה׳',
  title: 'כיצד אינו שווה לשניהם, דברי רבי יוסי וטומטום',
  commentaryHeading: 'פירוש על נוסחת הגר״א (במקום הרע״ב)',
  commentarySubhead: 'פירוש על נוסחת הגר״א (במקום הרע״ב)',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו, נוסחת הגר״א) · פירוש: תורת אמת (וילנא, במקום הרע״ב)',
  mishnahText: canonical.mishnahText,
  compactSheet1: true,
  gentleIntro:
    'משנת הסיום פורשת את הציר הרביעי: חמש הלכות התלויות בוודאות מין (זכר או נקבה) או בספק כפול, שבהן האנדרוגינוס אינו שווה לא לאנשים ולא לנשים. בחתימת הפרק מסכם רבי יוסי את מעמד האנדרוגינוס לעומת הטומטום.',
  visualBlock: {
    badge: 'חלק ד׳',
    title: 'חמש דרכים שאינו שווה לא לאנשים ולא לנשים (משנה ה׳)',
    type: 'table',
    dense: true,
    compact: true,
    columns: ['#', 'הדין', 'מדוע לא כאנשים ולא כנשים (על פי הפירוש וקהתי)'],
    rows: [
      {
        category: 'lo-mevi',
        cells: [
          'א׳',
          { text: 'אין שורפים תרומה על טומאת זיבתו', strong: true },
          'כשראה לובן לבד או אודם לבד טומאתו בספק ואין שורפים\u00A0✕ (אך אם ראה לובן ואודם כאחת, שורפים ממה נפשך\u00A0✓, נדה כח ע״א).',
        ],
      },
      {
        category: 'lo-mevi',
        cells: [
          'ב׳',
          { text: 'אין חייבים עליו על ביאת מקדש', strong: true },
          'אף אם ראה לובן ואודם כאחת אינו חייב\u00A0✕, שנאמר ״מזכר עד נקבה תשלחו״ (במדבר ה, ג): זכר ודאי ונקבה ודאית בלבד.',
        ],
      },
      {
        category: 'lo-mevi',
        cells: [
          'ג׳',
          { text: 'אינו נמכר בעבד עברי', strong: true },
          'לא כאיש (אינו נמכר בגניבתו\u00A0✕, שספק נקבה היא) ולא כאישה (אין אביו מוכרו לאמה\u00A0✕, שספק זכר הוא).',
        ],
      },
      {
        category: 'lo-mevi',
        cells: [
          'ד׳',
          { text: 'אינו נערך', strong: true },
          'פרשת ערכין (ויקרא כז) נוהגת בזכר ודאי או בנקבה ודאית בלבד, ולכן אינו נערך\u00A0✕.',
        ],
      },
      {
        category: 'lo-mevi',
        cells: [
          'ה׳',
          { text: '״הריני נזיר שזה לא איש ולא אישה״', strong: true },
          'הרי זה נזיר\u00A0✓, מפני שאינו איש גמור ואינו אישה גמורה (ובלשון הר״ש: שאינו איש או שאינו אישה).',
        ],
      },
    ],
  },
  secondaryVisualBlock: {
    badge: 'חתימת הפרק',
    title: 'אנדרוגינוס מול טומטום (דברי רבי יוסי ושיטות המפרשים)',
    type: 'cards',
    compact: true,
    cols: 2,
    items: [
      {
        category: 'lo-mevi',
        title: 'אנדרוגינוס',
        ref: 'ברייה בפני עצמה / ספק קבוע',
        body: 'לר״ש משאנץ רבי יוסי חולק על תנא קמא ומוסיף ספק שלישי (שלושה ספקות: ספק ברייה, ספק איש, ספק אישה). לתוספות (יבמות פג ע״א) רבי יוסי מפרש את תנא קמא שזהו ספק קבוע לעולם שלא ניתן להכריע בו.',
      },
      {
        category: 'mikdash',
        title: 'טומטום',
        ref: 'ודאי איש או ודאי אישה',
        body: 'אינו ברייה בפני עצמה אלא זכר ודאי או נקבה ודאית שמינם מכוסה (״פעמים שהוא איש, פעמים שהוא אישה״, ובתוספתא: ״או ספק איש או ספק אישה״), ולתוספות ספקו עשוי להתברר.',
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'p4-m5-g1',
      category: 'lo-mevi',
      heading: 'א׳. שריפת תרומה וביאת מקדש',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(0, 2),
    },
    {
      id: 'p4-m5-g2',
      category: 'mevi-lo-kore',
      heading: 'ב׳. עבד עברי, אמה עברייה ופרשת ערכין',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(2, 5),
    },
    {
      id: 'p4-m5-g3',
      category: 'mikdash',
      heading: 'ג׳. מעמד הטומטום בגרסת התוספתא',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(5, 6),
    },
  ],
  closingColophon: {
    hadran: 'הדרן עלך מסכת ביכורים וסליקא לה מסכת ביכורים',
    subtitle: 'וסליק לה סדר זרעים · חזק ונתחזק',
  },
};

import canonical from '../canonical/p4-m1.json' with { type: 'json' };

export const MISHNAH_P4_M1 = {
  id: '4-1',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה א׳',
  title: 'בו ביום: עריבת הרגליים שנסדקה וטומאת מדרס',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פרק ד׳ מרכז ארבע הכרעות שהוכרעו ״בו ביום״, היום ההיסטורי שבו מינו את רבי אלעזר בן עזריה לראש הישיבה ביבנה. כאן נמנו חכמים וגמרו ברוב דעות על עריבת הרגליים (כלי רחצה לרגליים שנפחו משני לוגים ועד תשעה קבים) שנסדקה סמוך לשוליה ואינה מחזיקה מים לרחיצת רגל אחת: עדיין היא טמאה טומאת מדרס, משום שגם קודם שנסדקה היו רגילים לשבת בתוכה. רבי עקיבא חלק ואמר ״עריבת הרגליים כשמה״ (שאינה מיוחדת לישיבה), ופוסק הברטנורא שאין הלכה כרבי עקיבא.',
  categories: [
    {
      id: 'reviit',
      label: '״בו ביום נמנו וגמרו״',
      meaning: 'יום מינוי רבי אלעזר בן עזריה ביבנה',
      rule: 'עמדו למניין\u00A0✓ · הוכרע על פי הרוב\u00A0✓',
    },
    {
      id: 'tamei',
      label: 'עריבת הרגליים שנסדקה',
      meaning: 'שיעורה משני לוגים ועד תשעה קבים',
      rule: 'טמאה מדרס · שמשמשת לישיבה',
    },
    {
      id: 'machloket',
      label: 'שיטת רבי עקיבא',
      meaning: '״עריבת הרגליים כשמה״ (אין עליה שם מדרס)',
      rule: 'רבי עקיבא מטהר\u00A0✓ · אין הלכה כרבי עקיבא',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'הכרעות ״בו ביום״ בישיבת יבנה: כלי המידה (מימין למטה) לצד סל התנובה',
    image: './illustrations/ch4-ammon-moab.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'reviit',
        text: 'בו ביום נמנו וגמרו ביבנה',
        target: { x: 555, y: 315 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'tamei',
        text: 'עריבת רגליים טמאה מדרס',
        target: { x: 610, y: 515 },
        pos: { x: 755, y: 668 },
      },
      {
        category: 'machloket',
        text: 'מחלוקת רבי עקיבא וחכמים',
        target: { x: 495, y: 455 },
        pos: { x: 245, y: 668 },
      },
    ],
  },
  plateCue: 'ch4-ammon-moab',
  bartenuraGroups: [
    {
      id: 'm4-1-bo-bayom',
      category: 'reviit',
      heading: 'משמעות ״בו ביום״ ו״נמנו וגמרו״ בישיבת יבנה',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm4-1-areva',
      category: 'tamei',
      heading: 'דין עריבת הרגליים שנסדקה ומחלוקת רבי עקיבא',
      entries: canonical.bartenuraEntries.slice(2, 6),
      noFigure: true,
    },
  ],
};

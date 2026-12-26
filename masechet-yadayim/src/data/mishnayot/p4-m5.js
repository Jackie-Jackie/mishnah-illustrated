import canonical from '../canonical/p4-m5.json' with { type: 'json' };

export const MISHNAH_P4_M5 = {
  id: '4-5',
  compactSheet1: true,
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ה׳',
  title: 'תרגום שבעזרא ובדניאל, כתב אשורי, עור ודיו לעניין טומאת ידיים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה חוזרת לנושא כתבי הקודש המטמאים את הידיים וקובעת את התנאים ההלכתיים לכך: הקטעים הארמיים (תרגום) שבספרי עזרא ודניאל נכתבו כך במקורם ולכן מטמאים את הידיים. אולם אם שינו את לשונם (כתבו תרגום בעברית או עברית בתרגום), או שכתבו את המקרא בכתב עברי קדום (ששימש לדברי חול ולכותים), אין הספר מטמא את הידיים. ספר תורה וכתבי הקודש אינם מטמאים את הידיים אלא כשהם כתובים בלשונם המקורית, בכתב אשורי (הכתב שבלוחות), על גבי עור (קלף) ובדיו.',
  categories: [
    {
      id: 'tamei',
      label: 'כתבי הקודש כהלכתם',
      meaning: 'כולל קטעי הארמית המקוריים בעזרא ובדניאל',
      rule: 'כתב אשורי, עור ודיו\u00A0✓ · מטמא את הידיים',
    },
    {
      id: 'tahor',
      label: 'שינוי לשון או כתב עברי',
      meaning: 'תרגום שתורגם לעברית, עברית לתרגום או כתב עברי',
      rule: 'אינו מטמא את הידיים · חסר קדושת ספר כשר',
    },
    {
      id: 'reviit',
      label: 'שלושת תנאי הכתיבה',
      meaning: 'צורת האות, חומר המצע וחומר הכתיבה',
      rule: 'אשורית\u00A0✓ · על העור\u00A0✓ · ובדיו\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'קולמוס וקסת דיו (משמאל) ומגילת קלף משורטטת (למטה): תנאי כתב אשורי, עור ודיו',
    image: './illustrations/ch4-script-aqueduct.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'reviit',
        text: 'כתיבה בדיו ובכתב אשורי',
        target: { x: 335, y: 375 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'כתב עברי אינו מטמא',
        target: { x: 620, y: 375 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tamei',
        text: 'קלף עור: עזרא ודניאל',
        target: { x: 435, y: 475 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  plateCue: 'ch4-script-aqueduct',
  bartenuraGroups: [
    {
      id: 'm4-5-targum',
      category: 'tahor',
      heading: 'שינוי לשון התרגום או לשון הקודש',
      entries: canonical.bartenuraEntries.slice(0, 1),
      noFigure: true,
    },
    {
      id: 'm4-5-ashuri',
      category: 'reviit',
      heading: 'כתב עברי קדום לעומת כתב אשורי',
      entries: canonical.bartenuraEntries.slice(1, 2),
      noFigure: true,
    },
  ],
};

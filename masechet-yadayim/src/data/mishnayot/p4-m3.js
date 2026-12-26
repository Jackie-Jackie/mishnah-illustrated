import canonical from '../canonical/p4-m3.json' with { type: 'json' };

export const MISHNAH_P4_M3 = {
  id: '4-3',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ג׳',
  title: 'בו ביום: עמון ומואב מעשרין מעשר עני בשביעית וקבלת רבי אליעזר',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'דיון סוער בו ביום על מעשר שביעית בעמון ומואב (בחלקים שלא נכבשו בסיחון): רבי טרפון גזר מעשר עני כמצרים הקרובה לסמוך עניי ישראל, ורבי אלעזר בן עזריה גזר מעשר שני כבבל וכסדר השנים. לאחר דברי רבי ישמעאל והכרעת רבי יהושע (שמצרים מעשה חדש ומעשה זקנים לעומת בבל שמעשה ישן ונביאים), נמנו וגמרו מעשר עני. רבי יוסי בן דורמסקית בישר לרבי אליעזר בלוד, והוא בכה מהתרגשות ואישר שקיבל כן מרבן יוחנן בן זכאי עד הלכה למשה מסיני.',
  categories: [
    {
      id: 'tahor',
      label: 'רבי טרפון ורבי יהושע',
      meaning: 'מעשר עני כמצרים (מעשה חדש וזקנים)',
      rule: 'עמון ומואב מעשר עני\u00A0✓ · הוכרע ברוב\u00A0✓',
    },
    {
      id: 'machloket',
      label: 'רבי אלעזר בן עזריה',
      meaning: 'מעשר שני כבבל וכסדר השנים לאחר שישית',
      rule: 'ראיה מ״היקבע אדם אלהים״ · לא התקבל להלכה',
    },
    {
      id: 'reviit',
      label: 'עדות רבי אליעזר בלוד',
      meaning: 'מסורת מרבן יוחנן בן זכאי עד סיני',
      rule: 'סוד ה׳ ליראיו\u00A0✓ · תואם מניין חכמי יבנה\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'סל תאנים עם שיבולי חיטה וענפי זית (במרכז) וכד מדידה למעשר עני בשביעית (מימין למטה)',
    image: './illustrations/ch4-ammon-moab.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'עמון ומואב: מעשר עני',
        target: { x: 555, y: 315 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'reviit',
        text: 'סמיכת עניי ישראל בשביעית',
        target: { x: 495, y: 455 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'machloket',
        text: 'קבלת רבי אליעזר בלוד',
        target: { x: 610, y: 515 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  plateCue: 'ch4-ammon-moab',
  bartenuraGroups: [
    {
      id: 'm4-3-ammon-debate',
      category: 'machloket',
      heading: 'גבולות עמון ומואב וטעמי רבי אלעזר בן עזריה',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm4-3-yehoshua-eliezer',
      category: 'tahor',
      heading: 'הכרעת רבי יהושע וקבלת רבי אליעזר מהלכה למשה מסיני',
      entries: canonical.bartenuraEntries.slice(3, 9),
      noFigure: true,
    },
  ],
};

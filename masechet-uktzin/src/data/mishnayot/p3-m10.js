import canonical from '../canonical/p3-m10.json' with { type: 'json' };

export const MISHNAH_P3_M10 = {
  id: '3-10',
  compactSheet1: true,
  tractate: 'מסכת עוקצין',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה י׳',
  title: 'כוורת דבורים: האם היא כקרקע או ככלי (רבי אליעזר וחכמים)',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'משנה י׳ דנה במחלוקת מפורסמת בין רבי אליעזר לחכמים על מעמד כוורת דבורים המונחת ישירות על הקרקע (לא מחוברת בטיט ולא עומדת על יתדות). לרבי אליעזר דינה כקרקע לארבעה דינים (קניין, פרוזבול, טומאה במקומה ורדיית דבש בשבת). לחכמים (ולהלכה) היא מיטלטלין וככלי לכל דבר.',
  overviewPlate: {
    sourceBadge: 'איור למשנה ולפירוש הרע״ב',
    dhRef: 'ד״ה כוורת דבורים',
    stageSize: 'sm',
    layout: 'top-bottom',
    caption: 'שלושת מצבי הכוורת הגלילית העתיקה (מימין לשמאל): מחוברת בטיט, מונחת על הקרקע ועל שתי יתדות',
    image: './illustrations/p3-m10/beehive-three-states.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ochel',
        text: 'מחוברת בטיט: לכולם כקרקע',
        target: { x: 830, y: 468 },
        pos: { x: 800, y: 615 },
      },
      {
        category: 'yad',
        text: 'על הקרקע: מחלוקת רבי אליעזר וחכמים',
        target: { x: 500, y: 295 },
        pos: { x: 500, y: 175 },
      },
      {
        category: 'shomer',
        text: 'על שתי יתדות: לכולם ככלי',
        target: { x: 198, y: 455 },
        pos: { x: 200, y: 615 },
      },
    ],
  },
  visualBlock: {
    type: 'table',
    compact: true,
    dense: true,
    badge: 'ארבעת הדינים',
    title: 'כוורת המונחת ישירות על הקרקע: רבי אליעזר מול חכמים (להלכה)',
    columns: ['הדין במשנה', 'רבי אליעזר (כקרקע)', 'חכמים, להלכה (ככלי ומיטלטלין)'],
    rows: [
      [
        'דרכי הקניין',
        'נקנית בכסף, בשטר ובחזקה כקרקע',
        'נקנית כמיטלטלין (במשיכה ובהגבהה)',
      ],
      [
        'כתיבת פרוזבול',
        { text: 'כותבים עליה פרוזבול\u00A0✓', category: 'ochel', pill: true },
        { text: 'אין כותבים עליה פרוזבול\u00A0✕', category: 'neither', pill: true },
      ],
      [
        'טומאה במקומה',
        { text: 'טהורה במקומה המיוחד\u00A0✕', category: 'ochel', pill: true },
        { text: 'מקבלת טומאה במקומה\u00A0✓', category: 'shomer', pill: true },
      ],
      [
        'רדיית דבש בשבת',
        'חייב חטאת (כתולש מן המחובר)',
        'פטור מחטאת (אך אסור מדברי סופרים)',
      ],
    ],
  },
  bartenuraGroups: [
    {
      id: 'm3-10-ground',
      category: 'ochel',
      heading: 'א׳. גדרי המחלוקת, דין קרקע ודין פרוזבול',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm3-10-shabbat',
      category: 'shomer',
      heading: 'ב׳. טומאת הכוורת במקומה ודין הרודה מחלות הדבש בשבת',
      entries: canonical.bartenuraEntries.slice(3, 5),
      noFigure: true,
    },
  ],
  marginNote: {
    title: 'ריאליה היסטורית וביאורי מפרשים במשנה י׳',
    items: [
      {
        authority: '״במקומה המיוחד לה״ ועדות הכהנים (תוי״ט ור״ש משאנץ):',
        text: 'לרבי אליעזר הכוורת טהורה דווקא במקומה המיוחד לה, אך אם טולטלה גזרו בה טומאה (ר״ת ותוי״ט). בתוספתא (בר״ש משאנץ) מעיד רבי יהודה שכהנים לא נמנעו מלרדות בטהרה.',
      },
      {
        authority: 'הרקע החקלאי בארץ ישראל (משנת ארץ ישראל):',
        text: 'כוורת תקופת המשנה הייתה גליל שוכב קלוע קש או חרס. בארץ ישראל נהגו הן כוורות קבועות והן ניידות, ומכאן המחלוקת אם רואים אותה כקרקע או ככלי.',
      },
    ],
  },
};

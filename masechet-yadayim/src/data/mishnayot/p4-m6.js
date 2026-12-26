import canonical from '../canonical/p4-m6.json' with { type: 'json' };

export const MISHNAH_P4_M6 = {
  id: '4-6',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ו׳',
  title: 'ויכוח הצדוקים והפרושים: כתבי הקודש מול ספרי המירס ולפי חיבתן טומאתן',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'בסיום המסכת מובאים ויכוחים בין הצדוקים (הכופרים בתורה שבעל פה) לבין הפרושים (חכמי ישראל). הצדוקים מתרעמים: מדוע כתבי הקודש מטמאים ידיים ואילו ספרי המירס (ספרי המינים) אינם מטמאים? רבן יוחנן בן זכאי עונה להם בדרך חכמה מן התורה עצמה: מדוע עצמות חמור טהורות ועצמות יוחנן כהן גדול טמאות? כשמשיבים הצדוקים שלפי חיבתן היא טומאתן (שלא יעשה אדם מעצמות אביו ואמו תרוודות וכפות), הוא חותם: אף כתבי הקודש לפי חיבתן טומאתן! והברטנורא מוסיף שהטעם הפנימי לגזירה הוא הרחקת הספרים מתרומה ומעכברים.',
  categories: [
    {
      id: 'machloket',
      label: 'קבילת הצדוקים',
      meaning: 'תמיהה על טומאת כתבי הקודש מול ספרי המירס',
      rule: 'כתבי הקודש מטמאים ידיים · ספרי המירס טהורים\u00A0✓',
    },
    {
      id: 'reviit',
      label: 'משל רבן יוחנן בן זכאי',
      meaning: 'עצמות חמור טהורות ועצמות כהן גדול טמאות',
      rule: 'לפי חיבתן היא טומאתן\u00A0✓ · שמירת כבודם',
    },
    {
      id: 'tahor',
      label: 'טעם הגזירה בדברי הרע״ב',
      meaning: 'תשובת רבן יוחנן בן זכאי לשיטתם והטעם הפנימי',
      rule: 'הגנה על הספרים מן העכברים אצל התרומה\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'קולמוס, דיו ומגילת קלף (משמאל) לצד אמת המים (מימין): ויכוח רבן יוחנן בן זכאי עם הצדוקים',
    image: './illustrations/ch4-script-aqueduct.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'reviit',
        text: 'לפי חיבתן היא טומאתן',
        target: { x: 335, y: 375 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'machloket',
        text: 'ספרי המירס אינם מטמאים',
        target: { x: 620, y: 375 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tamei',
        text: 'כתבי הקודש מטמאים ידיים',
        target: { x: 435, y: 475 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  plateCue: 'ch4-script-aqueduct',
  bartenuraGroups: [
    {
      id: 'm4-6-sects',
      category: 'machloket',
      heading: 'מיהם הצדוקים ומיהם הפרושים',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm4-6-reason',
      category: 'reviit',
      heading: 'ספרי המירס, תרוודות וטעם טומאת כתבי הקודש',
      entries: canonical.bartenuraEntries.slice(3, 5),
      noFigure: true,
    },
  ],
};

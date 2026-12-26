import canonical from '../canonical/p4-m8.json' with { type: 'json' };

export const MISHNAH_P4_M8 = {
  id: '4-8',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ח׳',
  title: 'כתיבת שם המושל בגט, תשובת הפרושים וחתימת המסכת ב״ה׳ הצדיק״',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'בחתימת מסכת ידיים קובל צדוקי גלילי על הפרושים שהם כותבים בגט את שם המושל (במניין שנות המלכות) באותו שטר עם שם משה (״כדת משה וישראל״). משיבים הפרושים: אתם כותבים בתורה את שם המושל (פרעה) עם שם ה׳ בדף אחד, ולא עוד אלא ששם המושל קודם מלמעלה ושם ה׳ למטה, ככתוב ״ויאמר פרעה מי ה׳ אשר אשמע בקולו לשלח את ישראל״. וכדי שלא לחתום את המסכת בדבר רע, משלימה המשנה בסיומת של שבח וצדק אלוקי: ״וכשלקה מהו אומר? ה׳ הצדיק״.',
  categories: [
    {
      id: 'machloket',
      label: 'קבילת הצדוקי הגלילי',
      meaning: 'מניין לשנות המלך לצד ״כדת משה וישראל״ בגט',
      rule: 'השגחת שלום מלכות בגט\u00A0✓ · אינו גנאי למשה',
    },
    {
      id: 'reviit',
      label: 'תשובת הפרושים מן התורה',
      meaning: '״ויאמר פרעה מי ה׳״ באותו דף ובאותו פסוק',
      rule: 'שם המושל מוקדם לשם ה׳ בדף\u00A0✓',
    },
    {
      id: 'tahor',
      label: 'חתימת המסכת בדבר טוב',
      meaning: '״וכשלקה מהו אומר? ה׳ הצדיק״',
      rule: 'אין מסיימים בדבר רע\u00A0✓ · ה׳ הצדיק\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'קולמוס ודיו (משמאל) ודף קלף (למטה): כתיבת שם המושל בגט וחתימת המסכת ב״ה׳ הצדיק״',
    image: './illustrations/ch4-script-aqueduct.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'machloket',
        text: 'כתיבת המושל ומשה בגט',
        target: { x: 335, y: 375 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'reviit',
        text: 'תשובת הפרושים מדף התורה',
        target: { x: 620, y: 375 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'tahor',
        text: 'חתימת המסכת: ה׳ הצדיק',
        target: { x: 435, y: 475 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  plateCue: 'ch4-script-aqueduct',
  bartenuraGroups: [
    {
      id: 'm4-8-get',
      category: 'machloket',
      heading: 'קבילת הצדוקי הגלילי על כתיבת המושל עם משה בגט',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm4-8-ending',
      category: 'tahor',
      heading: 'תשובת הפרושים מפרעה וחתימת המסכת ב״ה׳ הצדיק״',
      entries: canonical.bartenuraEntries.slice(2, 5),
      noFigure: true,
    },
  ],
  closingColophon: {
    hadran: 'הדרן עלך מסכת ידיים וסליקא לה מסכת ידיים',
    subtitle: 'חזק ונתחזק · סדר טהרות',
  },
};

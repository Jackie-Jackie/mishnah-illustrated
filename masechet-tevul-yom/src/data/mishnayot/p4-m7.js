import canonical from '../canonical/p4-m7.json' with { type: 'json' };

export const MISHNAH_P4_M7 = {
  id: '4-7',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ז׳',
  title: 'התורם את הבור על מנת שתעלה שלום — וחתימת המסכת',
  plateCue: 'ch4-sealed-lugin',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'כד שמן ויין חתום (משמאל), כלי תרומה (מימין) וענף זית (למטה משמאל) — התורם מן הבור על מנת שתעלה שלום',
    image: './illustrations/ch4-sealed-lugin.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'על מנת שתעלה שלום',
        target: { x: 425, y: 325 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'pasul',
        text: 'לשבר ושפיכה ולא לטומאה',
        target: { x: 575, y: 415 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'machloket',
        text: 'נשברה בבור — אינה מדמעת',
        target: { x: 390, y: 475 },
        pos: { x: 245, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'חתימת מסכת טבול יום חוזרת לדיני תנאי בהפרשת תרומה מן הבור (יין או שמן): האומר ״הרי זו תרומה על מנת שתעלה שלום״ — סתם תנאו מכוון כנגד שבר ושפיכה, אבל לא כנגד טומאה (שאם נטמאה, תרומתו תרומה; רבי שמעון חולק, ואין הלכה כמותו). נשברה החבית קודם שהתרחקה שיעור שתוכל להתגלגל ולחזור אל הבור — לא חל עליה שם תרומה ואינה מדמעת. רבי יוסי מקל אף במי שחשב בלבו להתנות ושכח, משום תנאי בית דין — ואין הלכה כמותו.',
  categories: [
    {
      id: 'tahor',
      label: 'תנאי שתעלה שלום (להלכה)',
      meaning: 'סתם תנאי מכוון מפני שבר ושפיכה בלבד',
      rule: 'נשברה בדרך · אינה מדמעת והבור מותר\u00A0✓',
    },
    {
      id: 'pasul',
      label: 'גבול הבור ודין טומאה',
      meaning: 'כל שמתגלגלת לבור לא עלתה שלום; טומאה אינה בתנאי',
      rule: 'נטמאה — תרומתו תרומה · אין הלכה כרבי שמעון\u00A0✕',
    },
    {
      id: 'machloket',
      label: 'תנאי בית דין (רבי יוסי)',
      meaning: 'חשב להתנות ושכח — לדבריו אינה מדמעת',
      rule: 'אין הלכה כרבי יוסי\u00A0✕ · צריך תנאי מפורש',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm4-7-condition',
      category: 'tahor',
      heading: 'א׳. התורם מן הבור על מנת שתעלה שלום ומחלוקת רבי שמעון בטומאה',
      entries: canonical.bartenuraEntries.slice(0, 4),
      noFigure: true,
    },
    {
      id: 'm4-7-broken',
      category: 'machloket',
      heading: 'ב׳. שיעור התגלגלות לבור ושיטת רבי יוסי בתנאי בית דין',
      entries: canonical.bartenuraEntries.slice(4, 7),
      noFigure: true,
    },
  ],
  closingColophon: {
    hadran: 'הדרן עלך מסכת טבול יום וסליקא לה מסכת טבול יום',
    subtitle: 'חזק ונתחזק · סדר טהרות',
  },
};

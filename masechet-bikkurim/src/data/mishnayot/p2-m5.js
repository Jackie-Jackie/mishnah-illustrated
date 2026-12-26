import canonical from '../canonical/p2-m5.json' with { type: 'json' };

export const MISHNAH_P2_M5 = {
  id: '2-5',
  tractate: 'מסכת ביכורים',
  chapterNum: 'פרק ב׳',
  mishnahNum: 'משנה ה׳',
  title: 'תרומת מעשר: שווה לביכורים בשתי דרכים ולתרומה בשתי דרכים',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  singlePage: true,
  compactSheet1: true,
  gentleIntro:
    'המשנה חותמת את חטיבת ההשוואה הראשונה ומציבה את תרומת המעשר (העשירית שהלוי מפריש לכהן מן המעשר הראשון) כגשר בין ביכורים לתרומה גדולה: בשתי דרכים היא שווה לביכורים (ניטלת מן הטהור על הטמא ושלא מן המוקף), ובשתי דרכים היא שווה לתרומה גדולה (אוסרת את הגורן ויש לה שיעור).',
  visualBlock: {
    type: 'bridge',
    badge: 'תרשים השוואתי למשנה',
    title: 'תרומת מעשר בין ביכורים לתרומה גדולה',
    compact: true,
    columnsData: [
      {
        category: 'mevi-kore',
        title: 'שווה לביכורים (2 דרכים)',
        items: [
          'ניטלת מן הטהור על הטמא',
          'ניטלת שלא מן המוקף (בלא חובת סמיכות פיזית)',
        ],
      },
      {
        category: 'mikdash',
        highlight: true,
        title: 'תרומת מעשר',
        subtitle: 'עשירית שמפריש הלוי לכהן מן המעשר הראשון (מעשר מן המעשר)',
      },
      {
        category: 'mevi-lo-kore',
        title: 'שווה לתרומה גדולה (2 דרכים)',
        items: [
          'אוסרת את הגורן (טובלת עד הפרשתה)',
          'יש לה שיעור (1/10 מהתורה; תרומה 1/50 מדרבנן)',
        ],
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'p2-m5-g1',
      category: 'mikdash',
      heading: 'טעם ״מן הטהור על הטמא״ ושלא מן המוקף (רע״ב ד״ה 1–2)',
      entries: canonical.bartenuraEntries.slice(0, 2),
      illustration: {
        badge: 'איור לפירוש הרע״ב',
        dhRef: 'ד״ה ״ניטלת מן הטהור על הטמא״',
        wide: true,
        stageSize: 'sm',
        title: 'תרומה גדולה (חובת מוקף וחשש מגע בין טהור לטמא) מול תרומת מעשר (ריחוק בטוח)',
        note: 'הרע״ב חושף ש״מוקף״ פירושו סמיכות פיזית בין הכלים, וכי פטור ממוקף הוא שמתיר הפרשה מן הטהור על הטמא.',
        image: './illustrations/p2-m5-bart-mukaf.jpg',
        viewBox: '0 0 1000 750',
        labels: [
          {
            category: 'mevi-lo-kore',
            text: 'תרומה גדולה: חובת מוקף וחשש מגע',
            fontSize: 18,
            width: 340,
            height: 40,
            target: { x: 750, y: 365 },
            pos: { x: 750, y: 155 },
          },
          {
            category: 'lo-mevi',
            text: 'טהור סמוך לטמא: אסור מטהור על טמא',
            fontSize: 18,
            width: 350,
            height: 40,
            target: { x: 660, y: 460 },
            pos: { x: 750, y: 618 },
          },
          {
            category: 'mevi-kore',
            text: 'תרומת מעשר: טהור מופרש בריחוק',
            fontSize: 18,
            width: 310,
            height: 40,
            target: { x: 220, y: 190 },
            pos: { x: 375, y: 155 },
          },
          {
            category: 'mevi-kore',
            text: 'שלא מן המוקף: מותר מטהור על טמא',
            fontSize: 18,
            width: 325,
            height: 40,
            target: { x: 300, y: 585 },
            pos: { x: 185, y: 685 },
          },
        ],
      },
    },
  ],
  marginNote: {
    title: 'מחלוקות מפרשים (ר״ש, תוי״ט, רמב״ם ויכין)',
    items: [
      {
        authority: 'מוקף מדרבנן (ר״ת מול רש״י):',
        text: 'על פי גיטין (ל ע״ב) סובר ר״ת (וביכין) שתרומת מעשר טעונה מוקף מדרבנן, ואילו לרש״י (בר״ש) אין צורך בסמיכות פיזית כששני המצבורים קיימים ואינם אבודים.',
      },
      {
        authority: 'טומאה בביכורים (רמב״ם מול יכין):',
        text: 'לרמב״ם (תוי״ט וקהתי) דין מן הטהור על הטמא בביכורים הוא לאחר הלקיטה, ואילו יכין חולק וסובר ששייכת טומאה אף במחובר משנגמר הפרי.',
      },
    ],
  },
};

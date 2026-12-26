import canonical from '../canonical/p3-m5.json' with { type: 'json' };

export const MISHNAH_P3_M5 = {
  id: '3-5',
  tractate: 'מסכת ביכורים',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ה׳',
  title: 'הגוזלות התלויים מחוץ לסלים ודין ״מה שבידם״',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  singlePage: true,
  compactSheet1: true,
  overviewPlate: {
    badge: 'איור למשנה',
    stageSize: 'sm',
    layout: 'top-bottom',
    caption: 'תורים ובני יונה תלויים בעדינות מחוץ לדופן הסל מתחת לשפה (ולא מעל הפירות!), על פי הירושלמי וכל המפרשים',
    note: 'כל שבעת המפרשים פה אחד (רע״ב, רמב״ם, ר״ש, תוי״ט, יכין, קהתי ומשנת א״י) מדגישים שלא הונחו על הפירות ממש שלא יטנפום.',
    image: './illustrations/p3-m5-doves-outside-basket.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'mevi-kore',
        text: 'פירות הביכורים נקיים (בלא עופות מעליהם)',
        fontSize: 17,
        width: 390,
        height: 38,
        target: { x: 485, y: 215 },
        pos: { x: 500, y: 78 },
      },
      {
        category: 'mikdash',
        text: 'תורים תלויים מחוץ לדופן הסל: עולות',
        fontSize: 17,
        width: 345,
        height: 38,
        target: { x: 755, y: 555 },
        pos: { x: 755, y: 678 },
      },
      {
        category: 'mikdash',
        text: 'בני יונה מחוץ לסל (שלא יטנפום)',
        fontSize: 17,
        width: 335,
        height: 38,
        target: { x: 245, y: 555 },
        pos: { x: 245, y: 678 },
      },
    ],
  },
  gentleIntro:
    'לשון המשנה ״הגוזלות שעל גבי הסלים״ עלולה להטעות כאילו הניחו יונים על הפירות, אולם בירושלמי ובכל המפרשים מבואר שתלו תורים ובני יונה מחוץ לדופן הסל (מאחורי הסלים או בצדיהם) כדי שלא יטנפו את הפירות, והם קרבים עולות למזבח. בסוף המשנה נחלקו המפרשים מהו ״ומה שבידם נותנים לכהנים״.',
  bartenuraGroups: [
    {
      id: 'p3-m5-g1',
      category: 'mikdash',
      heading: 'פירוש הרע״ב: תליית הגוזלות מחוץ לסלים ומחלוקת ״ומה שבידם״',
      noFigure: true,
      entries: canonical.bartenuraEntries.slice(0, 2),
      visualBlock: {
        type: 'cards',
        source: 'bartenura',
        badge: 'השוואה לפירוש הרע״ב',
        title: 'שלוש שיטות בביאור ״ומה שבידם נותנים לכהנים״ (ד״ה 2)',
        cols: 3,
        compact: true,
        items: [
          {
            category: 'mevi-kore',
            title: 'רע״ב, ר״ש, ראב״ד ויכין',
            body: '״מה שבידם״ הוא סל פירות הביכורים עצמו (ולא הביאו גוזלות ביד, שאל״כ היו חולין בעזרה — יכין).',
          },
          {
            category: 'mevi-lo-kore',
            title: 'שיטת הרמב״ם (ברע״ב)',
            body: 'גוזלות נוספים שהביאו בידם ולא תלאום בצדי הסלים, ניתנים במתנה לכהנים.',
          },
          {
            category: 'lo-mevi',
            title: 'שיטה שלישית בירושלמי',
            body: '״אית תניי תני מחלף״ (פני משה וגר״א): התלויים לכהנים סמוך לביכורים, ושבידם עולות.',
          },
        ],
      },
    },
  ],
};

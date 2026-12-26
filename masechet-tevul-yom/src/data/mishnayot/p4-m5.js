import canonical from '../canonical/p4-m5.json' with { type: 'json' };

export const MISHNAH_P4_M5 = {
  id: '4-5',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ה׳',
  title: 'חילול מעשר שני על פירות ומעות עם הארץ, והיוצא בקולר והמסוכן בגט',
  plateCue: 'ch4-grain-baskets',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'סלי פירות שבעת המינים — חילול מעשר שני על פירות ומעות עם הארץ ותקנות היוצא בקולר והמסוכן',
    image: './illustrations/ch4-grain-baskets.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'חילול על פירות ומעות',
        target: { x: 400, y: 345 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'machloket',
        text: 'קולר, מפרש, שיירא ומסוכן',
        target: { x: 585, y: 390 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'משנה זו והבאה אחריה נסמכו לכאן אגב דברי רבי יהושע במשנה ו׳ (״דבר חדש חידשו הסופרים״, העולים גם על דיני טבול יום שלעיל). המשנה מונה שתי הלכות שבהן הרחיבו חכמים את ההיתר: בראשונה התירו לחלל מעשר שני על פירות עם הארץ, וחזרו והתירו אף על מעותיו (ואין חוששים שהם כבר מעשר שני); ובראשונה אמרו שיוצא בקולר (בשרשרת) שאמר כתבו גט לאשתי — יכתבו וייתנו (שמחמת פחדו לא סיים ״ותנו״), וחזרו והוסיפו אף את המפרש לים והיוצא בשיירא למדבר. רבי שמעון שזורי מוסיף אף את המסוכן הנוטה למות, וכמותו ההלכה.',
  categories: [
    {
      id: 'tahor',
      label: 'חילול מעשר שני אצל עם הארץ',
      meaning: 'בראשונה על פירותיו, וחזרו לומר אף על מעותיו',
      rule: 'מותר לחלל\u00A0✓ · אין חוששים שהן מעות מעשר שני',
    },
    {
      id: 'mashkeh',
      label: 'יוצא בקולר, מפרש ויוצא בשיירא',
      meaning: 'אמר ״כתבו גט לאשתי״ ולא הספיק לומר ״ותנו״',
      rule: 'יכתבו וייתנו\u00A0✓ · מתוך בהלתו השמיט את סוף דבריו',
    },
    {
      id: 'machloket',
      label: 'תוספת רבי שמעון שזורי (להלכה)',
      meaning: 'מרחיב את הדין גם לחולה מסוכן הנוטה למות',
      rule: 'הלכה כרבי שמעון שזורי\u00A0✓ · אף במסוכן יכתבו וייתנו',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm4-5-maaser',
      category: 'tahor',
      heading: 'א׳. חילול מעשר שני על פירות עם הארץ ועל מעותיו',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm4-5-get',
      category: 'machloket',
      heading: 'ב׳. היוצא בקולר, המפרש בים, היוצא בשיירא ושיטת רבי שמעון שזורי במסוכן',
      entries: canonical.bartenuraEntries.slice(2, 7),
      noFigure: true,
    },
  ],
};

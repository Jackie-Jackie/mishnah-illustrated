import canonical from '../canonical/p4-m1.json' with { type: 'json' };

export const MISHNAH_P4_M1 = {
  id: '4-1',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה א׳',
  title: 'השוחה לשתות והממלא מים בחבית מן הבור או מתחת הצינור',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch4-marzev-spout',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'פרק ד׳ עוסק במים הניתזים או הנדבקים אגב שתייה, מילוי מים והתגוננות מגשם. השוחה לשתות ישר מן המים — המים העולים בפיו ובשפמו בכי יותן כי אי אפשר לשתות בלא שייגעו בשפמו, ואילו המים שעולים בחוטמו, בראשו ובזקנו אינם בכי יותן. בדומה לכך, הממלא חבית בשיקועה במים — המים שעל אחורי החבית, על החבל הכרוך סביב צווארה, ועל קטע החבל הנצרך לאחיזתה (טפח, לדברי רבי שמעון בן אלעזר) בכי יותן; אולם אם הניח את החבית תחת צינור לקלוט קילוח, המים שעל אחוריה ועל החבל אינם בכי יותן מפני שרצונו רק במים שבתוכה.',
  categories: [
    {
      id: 'ki-yutan',
      label: 'פיו ושפמו, אחורי החבית והחבל',
      meaning: 'אי אפשר לשתות או לשאוב בלא שייגעו המים במקומות אלו',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
    {
      id: 'lo-ki-yutan',
      label: 'חוטמו, ראשו וזקנו',
      meaning: 'נרטבו אגב השחייה לשתות בלא שום צורך בשתייה',
      rule: 'אינן בכי יותן\u00A0✕',
    },
    {
      id: 'lo-ki-yutan',
      label: 'חבית תחת הצינור',
      meaning: 'הקילוח יורד ישר לפיה ואינו מצריך הרטבת הדופן או החבל',
      rule: 'המים שמבחוץ אינן בכי יותן\u00A0✕',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'מרזב וקילוח גשמים היורד אל שוקת האבן: חבית תחת הצינור אינה מכשירה את המים שבאחוריה',
    image: './illustrations/ch4-marzev-spout.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'מרזב וצינור הקילוח',
        target: { x: 470, y: 260 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'קילוח ישר אל תוך הכלי',
        target: { x: 540, y: 375 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'אחורי הכלי אינן בכי יותן',
        target: { x: 630, y: 550 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm4-1-shocheh',
      category: 'ki-yutan',
      heading: 'השוחה לשתות והממלא בחבית באמצעות חבל',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm4-1-tsinor',
      category: 'lo-ki-yutan',
      heading: 'החילוק בין שאיבה מן הבור להנחת חבית תחת הצינור',
      entries: canonical.bartenuraEntries.slice(3),
      noFigure: true,
    },
  ],
};

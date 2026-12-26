import canonical from '../canonical/p1-m1.json' with { type: 'json' };

export const MISHNAH_P1_M1 = {
  id: '1-1',
  compactSheet1: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה א׳',
  title: 'חלות, מקרצות ורתיחות — חיבור בטבול יום',
  plateCue: 'ch1-dough',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'שתי מקרצות בצק בעריבת עץ (למעלה) וחלה קלועה (למטה מימין) — גבולות החיבור בטבול יום',
    image: './illustrations/ch1-dough.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'מקרצות — לבית הלל טהור',
        target: { x: 445, y: 365 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'machloket',
        text: 'נדבקו ודעתו להפרידן',
        target: { x: 560, y: 315 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'pasul',
        text: 'חלות שכונסו ונשכו',
        target: { x: 630, y: 445 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה הפותחת מציגה את ציר המסכת: מתי מאכלים שנדבקו או קצף של תבשיל נחשבים כגוף אחד (חיבור) למגע טבול יום. בחלות שכונסו על דעת להפרידן ונשכו, במקרצות וכיכרות נושכות, בחמיטות שנדבקו קודם שקרמו בתנור, בקולית מים מחולחלת וברתיחת גריסין ראשונה ויין חדש (ולרבי יהודה אף אורז) נחלקו בית שמאי ובית הלל: בית שמאי מחמירים ורואים בכך חיבור, ובית הלל מקלים בטבול יום בלבד, אך מודים (חוץ מן החלות) שבשאר כל הטומאות, קלות כחמורות, הרי אלו חיבור.',
  categories: [
    {
      id: 'tahor',
      label: 'בית הלל בטבול יום (להלכה)',
      meaning: 'עתיד להפרידן או קצף שאינו דבוק היטב',
      rule: 'אינו חיבור · השאר טהור\u00A0✓',
    },
    {
      id: 'machloket',
      label: 'בית שמאי בטבול יום',
      meaning: 'הנשיכה והקצף מחברים הכול לגוף אחד',
      rule: 'חיבור לדבריהם · אין הלכה כבית שמאי\u00A0✕',
    },
    {
      id: 'pasul',
      label: 'שאר כל הטומאות (קלות וחמורות)',
      meaning: 'ראשון לטומאה או אב הטומאה (חוץ מחלות)',
      rule: 'חיבור לדברי הכול · הכול נטמא',
    },
  ],
  bartenuraPages: [
    [
      {
        id: 'm1-1-challot',
        category: 'tahor',
        heading: 'א׳. חלות שנדבקו ונשכו — מחלוקת בית שמאי ובית הלל',
        entries: canonical.bartenuraEntries.slice(0, 4),
        noFigure: true,
      },
      {
        id: 'm1-1-dough',
        category: 'mashkeh',
        heading: 'ב׳. מקרצות, כיכרות וחמיטות קודם שקרמו בתנור',
        entries: canonical.bartenuraEntries.slice(4, 7),
        noFigure: true,
      },
    ],
    [
      {
        id: 'm1-1-foam',
        category: 'mashkeh',
        heading: 'ג׳. קולית של מים, רתיחת גריסין ויין חדש ושיטת רבי יהודה באורז',
        entries: canonical.bartenuraEntries.slice(7, 11),
        noFigure: true,
      },
      {
        id: 'm1-1-other',
        category: 'pasul',
        heading: 'ד׳. מודים בית הלל בשאר כל הטומאות — קלות כחמורות',
        entries: canonical.bartenuraEntries.slice(11, 14),
        noFigure: true,
      },
    ],
  ],
};

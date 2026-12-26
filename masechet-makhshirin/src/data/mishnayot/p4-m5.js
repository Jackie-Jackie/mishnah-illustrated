import canonical from '../canonical/p4-m5.json' with { type: 'json' };

export const MISHNAH_P4_M5 = {
  id: '4-5',
  compactSheet1: true,
  tractate: 'מסכת מכשירין',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ה׳',
  title: 'עריבה שירד הדלף לתוכה והמטביל כלים ומכבס במערה',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  plateCue: 'ch4-washing-trough',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשנה מבחינה בין עריבה שירד הדלף לתוכה מאליו לבין עריבה שהונחה במכוון לקבלת הדלף. כשירד הדלף מאליו — הניתזים והצפים החוצה אינם בכי יותן, ואם נטלה לשפכה במקום אחר נחלקו בית שמאי (בכי יותן) ובית הלל (אינן בכי יותן). כשהניח את העריבה מראש כדי שירד הדלף לתוכה — בניתזים ובצפים נחלקו בית שמאי (בכי יותן) ובית הלל (אינן בכי יותן), אך אם נטלה לשפכה מודים כולם שהמים שבתוכה בכי יותן. בחלק השני של המשנה: המטביל כלים והמכבס במערה — המים העולים בידיו בכי יותן, וברגליו אינם בכי יותן; ורבי אלעזר מוסיף שאם אי אפשר לרדת בלא שיתלכלכו רגליו, אף העולים ברגליו בכי יותן.',
  categories: [
    {
      id: 'lo-ki-yutan',
      label: 'ירד מאליו, וניתזים וצפים (בית הלל)',
      meaning: 'שלא לרצון, וכן ניתזים וצפים גם כשהניח את העריבה',
      rule: 'אינן בכי יותן\u00A0✕',
    },
    {
      id: 'ki-yutan',
      label: 'הניח העריבה ונטלה, ומים שבידיו',
      meaning: 'חישב על המים בעריבה, או המים שבידיו בעת טבילה וכיבוס',
      rule: 'הרי זה בכי יותן\u00A0✓',
    },
    {
      id: 'safek',
      label: 'מחלוקת בית שמאי ובית הלל ורבי אלעזר',
      meaning: 'בית שמאי מחמירים בנטילת העריבה ובניתזים · רבי אלעזר מוסיף ברגליו במערה',
      rule: 'תלוי בהכרח המגע במים',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'עריבת כובסים ובגד רטוב מול דלף היורד לכלי: הבחנה בין עריבה שהונחה מראש לירד מאליו',
    image: './illustrations/ch4-washing-trough.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'ki-yutan',
        text: 'כיבוס כסות — מי ידיו',
        target: { x: 415, y: 345 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'lo-ki-yutan',
        text: 'הדלף היורד אל הכלי',
        target: { x: 572, y: 270 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'safek',
        text: 'עריבה — ניתזים וצפים',
        target: { x: 390, y: 465 },
        pos: { x: 500, y: 668 },
      },
    ],
  },
  bartenuraGroups: [
    {
      id: 'm4-5-areva',
      category: 'safek',
      heading: 'עריבה שירד הדלף לתוכה: מאליו לעומת מראש',
      entries: canonical.bartenuraEntries.slice(0, 6),
      noFigure: true,
    },
    {
      id: 'm4-5-meara',
      category: 'ki-yutan',
      heading: 'טבילת כלים וכיבוס במערה: ידיו, רגליו ודברי רבי אלעזר',
      entries: canonical.bartenuraEntries.slice(6),
      noFigure: true,
    },
  ],
};

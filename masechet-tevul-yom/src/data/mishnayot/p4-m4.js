import canonical from '../canonical/p4-m4.json' with { type: 'json' };

export const MISHNAH_P4_M4 = {
  id: '4-4',
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ד׳',
  title: 'לגין שהוא טבול יום — תרומת מעשר משתחשך, עירוב ושבירה',
  plateCue: 'ch4-sealed-lugin',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'לגין חתום בפקק (משמאל), קערת עץ (מימין) וענף זית (למטה משמאל) — תרומת מעשר משתחשך ודין עירוב ושבירה',
    image: './illustrations/ch4-sealed-lugin.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'לגין טבול יום — משתחשך',
        target: { x: 425, y: 325 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'machloket',
        text: 'נשברה החבית — נותר בטבלו',
        target: { x: 575, y: 415 },
        pos: { x: 755, y: 95 },
      },
      {
        category: 'pasul',
        text: 'לעירוב — לא אמר כלום',
        target: { x: 390, y: 475 },
        pos: { x: 245, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'לגין (כד עץ) שהוא טבול יום ומילאוהו מן החבית במעשר ראשון של טבל: אם אמר שתחול עליו קדושת תרומת מעשר משתחשך — דבריו קיימים והתרומה טהורה, כי בשעת חלותה כבר העריב שמשו של הלגין. אולם אם עירב בו עירובי תחומין — לא אמר כלום, כי עירוב טעון סעודה הראויה מבעוד יום. ואם נשברה החבית או הלגין מבעוד יום, לא חל שם תרומה משתחשך ונשארו הנותרים בטבלם.',
  categories: [
    {
      id: 'tahor',
      label: 'תרומת מעשר משתחשך',
      meaning: 'התנאי דוחה את חלות השם עד לאחר הערב שמש',
      rule: 'הרי זו תרומת מעשר\u00A0✓ · הלגין כבר טהור בערב',
    },
    {
      id: 'pasul',
      label: 'אמר עליו הרי זה עירוב',
      meaning: 'אינו ראוי לאכילה מבעוד יום בשעת קניית העירוב',
      rule: 'לא אמר כלום\u00A0✕ · אין עירוב בלי סעודה מבעוד יום',
    },
    {
      id: 'machloket',
      label: 'נשברה החבית או נשבר הלגין',
      meaning: 'אחד מן השניים אבד מבעוד יום קודם חלות השם',
      rule: 'לא חלה התרומה\u00A0✕ · הנותר נשאר בטבלו',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm4-4-nightfall',
      category: 'tahor',
      heading: 'א׳. מילוי לגין טבול יום מן החבית ותנאי חלות תרומת מעשר משתחשך',
      entries: canonical.bartenuraEntries.slice(0, 3),
      noFigure: true,
    },
    {
      id: 'm4-4-eruv',
      category: 'pasul',
      heading: 'ב׳. פסול העירוב משום שחסרה סעודה הראויה מבעוד יום',
      entries: canonical.bartenuraEntries.slice(3, 4),
      noFigure: true,
    },
    {
      id: 'm4-4-broken',
      category: 'machloket',
      heading: 'ג׳. נשברה החבית או נשבר הלגין מבעוד יום',
      entries: canonical.bartenuraEntries.slice(4, 8),
      noFigure: true,
    },
  ],
};

import canonical from '../canonical/p4-m4.json' with { type: 'json' };

export const MISHNAH_P4_M4 = {
  id: '4-4',
  tractate: 'מסכת ידיים',
  chapterNum: 'פרק ד׳',
  mishnahNum: 'משנה ד׳',
  title: 'בו ביום: יהודה גר עמוני והיתרו לבוא בקהל מחמת בלבול האומות',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'הכרעה רביעית ונודעת מאותו יום ביבנה: יהודה גר עמוני עמד בבית המדרש ושאל אם מותר לו לשאת בת ישראל. רבן גמליאל אסר על פי הפסוק ״לא יבוא עמוני ומואבי בקהל ה׳״, וטען מירמיהו שבני עמון כבר שבו למקומם. רבי יהושע התיר ונימק שכבר עלה סנחריב מלך אשור ובלבל את כל האומות בהגליות המוניות, וכשם שישראל עדיין לא שבו משבותם כנבואת עמוס כך עמון לא שבו. חכמים קיבלו את דברי רבי יהושע והתירוהו לבוא בקהל מיד (כל דפריש מרובא פריש).',
  categories: [
    {
      id: 'tamei',
      label: 'עמדת רבן גמליאל',
      meaning: 'איסור תורה על עמוני ומואבי עד עולם',
      rule: 'סבר שכבר שבו בני עמון · אסר לבוא בקהל',
    },
    {
      id: 'tahor',
      label: 'עמדת רבי יהושע וההלכה',
      meaning: 'סנחריב בלבל את האומות ועדיין לא שבו',
      rule: 'כל דפריש מרובא פריש\u00A0✓ · מותר לבוא בקהל\u00A0✓',
    },
    {
      id: 'reviit',
      label: 'משמעות הפסק לדורות',
      meaning: 'מאחר שארבע האומות האסורות אינן ידועות',
      rule: 'כל המתגייר מותר בקהל מיד\u00A0✓',
    },
  ],
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'פסיקת יבנה ״בו ביום״: התרת יהודה גר עמוני לבוא בקהל לצד דיני עמון ומואב',
    image: './illustrations/ch4-ammon-moab.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'tahor',
        text: 'רבי יהושע מתיר לבוא בקהל',
        target: { x: 555, y: 315 },
        pos: { x: 500, y: 95 },
      },
      {
        category: 'machloket',
        text: 'סנחריב בלבל את האומות',
        target: { x: 495, y: 455 },
        pos: { x: 245, y: 668 },
      },
      {
        category: 'reviit',
        text: 'כל דפריש מרובא פריש',
        target: { x: 610, y: 515 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  plateCue: 'ch4-ammon-moab',
  bartenuraGroups: [
    {
      id: 'm4-4-sennacherib',
      category: 'machloket',
      heading: 'בלבול האומות בימי סנחריב והראיה מנבואת עמוס',
      entries: canonical.bartenuraEntries.slice(0, 2),
      noFigure: true,
    },
    {
      id: 'm4-4-heter',
      category: 'tahor',
      heading: 'פסק ההיתר לבוא בקהל וכלל ״כל דפריש מרובא פריש״',
      entries: canonical.bartenuraEntries.slice(2, 3),
      noFigure: true,
    },
  ],
};

import canonical from '../canonical/p3-m5.json' with { type: 'json' };

export const MISHNAH_P3_M5 = {
  id: '3-5',
  singlePage: true,
  tractate: 'מסכת טבול יום',
  chapterNum: 'פרק ג׳',
  mishnahNum: 'משנה ה׳',
  title: 'ירק של חולין שבישלו בשמן של תרומה — האם השמן מחבר',
  plateCue: 'ch3-spiced-bread',
  overviewPlate: {
    layout: 'top-bottom',
    caption: 'פת משוחה בשמן (משמאל) וירק וזיתים מבושלים בשמן בכלי חרס (מימין) — האם השמן מחבר את הקלחים',
    image: './illustrations/ch3-spiced-bread.jpg',
    viewBox: '0 0 1000 750',
    labels: [
      {
        category: 'pasul',
        text: 'לרבי אלעזר — פסל כולו',
        target: { x: 430, y: 315 },
        pos: { x: 245, y: 95 },
      },
      {
        category: 'tahor',
        text: 'לרבי עקיבא — מקום מגעו',
        target: { x: 580, y: 425 },
        pos: { x: 755, y: 668 },
      },
    ],
  },
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'המשך מחלוקת תלמידי רבי יהושע מהמשנה הקודמת, הפעם בשמן שהוא משקה מכשיר: ירק של חולין שבישלו בשמן של תרומה ונגע בו טבול יום. רבי אלעזר בן יהודה איש ברתותא אומר משום רבי יהושע שהשמן מחבר את כל הירק ופסל כולו; רבי עקיבא אומר משמו שאין השמן מחבר את הקלחים זה לזה, וכל קלח עומד בפני עצמו ולא פסל אלא מקום מגעו.',
  disputeStrip: [
    {
      id: 'pasul',
      label: 'רבי אלעזר בן יהודה איש ברתותא (משום רבי יהושע)',
      text: 'השמן גם מכשיר וגם מחבר את כל קלחי הירק יחד, ולכן מגע טבול יום פסל את כולו.',
    },
    {
      id: 'tahor',
      label: 'רבי עקיבא (משום רבי יהושע)',
      text: 'השמן אינו מחבר בין הקלחים, וכל קלח עומד בפני עצמו — לא פסל אלא מקום מגעו בלבד.',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm3-5-bartenura',
      category: 'mashkeh',
      heading: 'פירוש רבי עובדיה מברטנורא — יסוד המחלוקת בשמן המכשיר והמחבר',
      entries: canonical.bartenuraEntries,
      noFigure: true,
    },
  ],
};

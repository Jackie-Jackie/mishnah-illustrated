import canonical from '../canonical/p1-m4.json' with { type: 'json' };

export const MISHNAH_P1_M4 = {
  id: '1-4',
  singlePage: true,
  compactSheet1: true,
  forceDense: 'dense',
  tractate: 'מסכת עוקצין',
  chapterNum: 'פרק א׳',
  mishnahNum: 'משנה ד׳',
  title: 'שורשים שאינם לא שומר ולא יד',
  sourcesColophon: 'נוסח המשנה: מהדורת קהתי (תשע״ו) · פירוש הרע״ב: תורת אמת (וילנא)',
  mishnahText: canonical.mishnahText,
  gentleIntro:
    'משנה ד׳ משלימה את שלוש המדרגות של משנה א׳ ומפרטת אילו שורשים אינם נחשבים חיבור כלל (״לֹא מִטַּמְּאִין, וְלֹא מְטַמְּאִין, וְלֹא מִצְטָרְפִין״): שורשים גסים שדרך המוכרים לכרות ולהשליך, או שורשים של ירקות שרגילים לגזוז מעל הקרקע.',
  disputeStrip: [
    {
      id: 'neither',
      label: 'שיטת תנא קמא (להלכה)',
      text: 'קולסי הכרוב, חולפות תרדים, הלפת וכל שדרכם להיגזז ונעקרו אינם לא שומר ולא יד, ולכן טהורים לגמרי.',
    },
    {
      id: 'yad',
      label: 'שיטת רבי יוסי (אין הלכה כמותו)',
      text: 'מטמא בחולפות התרדים ובירקות שדרכם להיגזז ונעקרו (לרע״ב משום יד, ובתוספתא מפני שנאכל עמהן), ומטהר בשורשי הכרוב והלפת.',
    },
  ],
  bartenuraGroups: [
    {
      id: 'm4-cabbage',
      category: 'neither',
      heading: 'א׳. שורשי קולסי הכרוב והלפת: הגידים המסובכים שמשליכים',
      entries: canonical.bartenuraEntries.slice(0, 2),
      illustration: {
        sourceBadge: 'איור למשנה ולפירוש הרע״ב',
        dhRef: 'ד״ה קולסי הכרוב',
        title: 'קולסי הכרוב (מימין) והלפת (משמאל) ושורשיהם המסובכים',
        note: 'גידים מסובכים שמוכרי הירקות כורתים ומשליכים, ואפילו רבי יוסי מטהר בהם.',
        image: './illustrations/p1-m4/cabbage-turnip-roots.jpg',
        viewBox: '0 0 1000 750',
        labels: [
          {
            category: 'neither',
            text: 'שורשי הלפת',
            target: { x: 252, y: 590 },
            pos: { x: 145, y: 678 },
          },
          {
            category: 'neither',
            text: 'שורשי הכרוב',
            target: { x: 650, y: 600 },
            pos: { x: 475, y: 678 },
          },
        ],
      },
    },
    {
      id: 'm4-chard',
      category: 'neither',
      heading: 'ב׳. חולפות תרדים, ירקות שדרכם להיגזז ומחלוקת רבי יוסי',
      entries: canonical.bartenuraEntries.slice(2, 5),
      illustration: {
        sourceBadge: 'איור למשנה ולפירוש הרע״ב',
        dhRef: 'ד״ה וחולפות תרדים',
        title: 'חולפות תרדים (סלק עלים): בסיס השורש לגידול מחדש',
        note: 'משאירים אותם בקרקע כדי שיצמיחו עלים חדשים. אם נעקרו, לתנא קמא אינם יד (ולרבי יוסי טמאים, ובתוספתא מפני שנאכלים עמהן).',
        image: './illustrations/p1-m4/chard-roots.jpg',
        viewBox: '0 0 1000 750',
        labels: [
          {
            category: 'ochel',
            text: 'עלי התרדים (אוכל)',
            target: { x: 350, y: 245 },
            pos: { x: 215, y: 135 },
          },
          {
            category: 'neither',
            text: 'חולפות השורש',
            target: { x: 500, y: 650 },
            pos: { x: 760, y: 635 },
          },
        ],
      },
    },
  ],
};

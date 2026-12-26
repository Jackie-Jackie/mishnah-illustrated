import introKehati from './canonical/intro-kehati.json' with { type: 'json' };
import { MISHNAH_P1_M1 } from './mishnayot/p1-m1.js';
import { MISHNAH_P1_M2 } from './mishnayot/p1-m2.js';
import { MISHNAH_P1_M3 } from './mishnayot/p1-m3.js';
import { MISHNAH_P1_M4 } from './mishnayot/p1-m4.js';
import { MISHNAH_P1_M5 } from './mishnayot/p1-m5.js';
import { MISHNAH_P2_M1 } from './mishnayot/p2-m1.js';
import { MISHNAH_P2_M2 } from './mishnayot/p2-m2.js';
import { MISHNAH_P2_M3 } from './mishnayot/p2-m3.js';
import { MISHNAH_P2_M4 } from './mishnayot/p2-m4.js';
import { MISHNAH_P3_M1 } from './mishnayot/p3-m1.js';
import { MISHNAH_P3_M2 } from './mishnayot/p3-m2.js';
import { MISHNAH_P3_M3 } from './mishnayot/p3-m3.js';
import { MISHNAH_P3_M4 } from './mishnayot/p3-m4.js';
import { MISHNAH_P3_M5 } from './mishnayot/p3-m5.js';
import { MISHNAH_P4_M1 } from './mishnayot/p4-m1.js';
import { MISHNAH_P4_M2 } from './mishnayot/p4-m2.js';
import { MISHNAH_P4_M3 } from './mishnayot/p4-m3.js';
import { MISHNAH_P4_M4 } from './mishnayot/p4-m4.js';
import { MISHNAH_P4_M5 } from './mishnayot/p4-m5.js';
import { MISHNAH_P4_M6 } from './mishnayot/p4-m6.js';
import { MISHNAH_P4_M7 } from './mishnayot/p4-m7.js';
import { MISHNAH_P4_M8 } from './mishnayot/p4-m8.js';

export const TRACTATE_META = {
  title: 'מסכת ידיים',
  monogram: 'יד',
  slug: 'Yadayim',
  order: 'סדר טהרות',
};

export const TRACTATE_INTRO = {
  tractate: 'מסכת ידיים',
  orderLabel: 'סדר טהרות · הקדמה כללית',
  subtitle: 'סדר טהרות · מהדורה מאוירת ומבוארת',
  heading: 'הקדמה למסכת ידיים',
  authorCredit: 'מתוך פירוש המשניות לרב פנחס קהתי (מהדורת תשע״ו)',
  emblemImage: './illustrations/ch3-song-of-songs.jpg',
  emblemAlt: 'עיטור שער למסכת ידיים: מגילת שיר השירים, שושני השרון ורימון',
  paragraphs: introKehati.paragraphs,
  splitAt: 4,
  highlightBox: {
    title: 'ארבעת צירי מסכת ידיים',
    summary:
      'מסכת ידיים מבררת בארבעה פרקים את גזירת טומאת הידיים, את כללי הנטילה לחולין ולתרומה, את טומאת כתבי הקודש ואת הכרעות חכמי יבנה ומחלוקות הפרושים והצדוקים.',
    pillsLabel: 'פרקי המסכת:',
    pills: [
      'פרק א׳: מי רביעית, כלי נטילה וכוח נותן',
      'פרק ב׳: שתי שפיכות, גבול הפרק וספקות',
      'פרק ג׳: טומאת ידיים וכתבי הקודש',
      'פרק ד׳: בו ביום ומחלוקות צדוקים ופרושים',
    ],
  },
  colophon: 'נוסח ההקדמה: פירוש הרב פנחס קהתי (ירושלים, תשע״ו)',
};

export const ALL_CHAPTERS = [
  {
    chapter: 1,
    hebrewNum: 'פרק א׳',
    title: 'מי רביעית',
    mishnayot: [
      MISHNAH_P1_M1,
      MISHNAH_P1_M2,
      MISHNAH_P1_M3,
      MISHNAH_P1_M4,
      MISHNAH_P1_M5,
    ],
  },
  {
    chapter: 2,
    hebrewNum: 'פרק ב׳',
    title: 'נטל לידו אחת',
    mishnayot: [
      MISHNAH_P2_M1,
      MISHNAH_P2_M2,
      MISHNAH_P2_M3,
      MISHNAH_P2_M4,
    ],
  },
  {
    chapter: 3,
    hebrewNum: 'פרק ג׳',
    title: 'המכניס ידיו',
    mishnayot: [
      MISHNAH_P3_M1,
      MISHNAH_P3_M2,
      MISHNAH_P3_M3,
      MISHNAH_P3_M4,
      MISHNAH_P3_M5,
    ],
  },
  {
    chapter: 4,
    hebrewNum: 'פרק ד׳',
    title: 'בו ביום',
    mishnayot: [
      MISHNAH_P4_M1,
      MISHNAH_P4_M2,
      MISHNAH_P4_M3,
      MISHNAH_P4_M4,
      MISHNAH_P4_M5,
      MISHNAH_P4_M6,
      MISHNAH_P4_M7,
      MISHNAH_P4_M8,
    ],
  },
];

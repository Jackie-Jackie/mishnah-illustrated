import introKehati from './canonical/intro-kehati.json' with { type: 'json' };

import { MISHNAH_P1_M1 } from './mishnayot/p1-m1.js';
import { MISHNAH_P1_M2 } from './mishnayot/p1-m2.js';
import { MISHNAH_P1_M3 } from './mishnayot/p1-m3.js';
import { MISHNAH_P1_M4 } from './mishnayot/p1-m4.js';
import { MISHNAH_P1_M5 } from './mishnayot/p1-m5.js';
import { MISHNAH_P1_M6 } from './mishnayot/p1-m6.js';
import { MISHNAH_P1_M7 } from './mishnayot/p1-m7.js';
import { MISHNAH_P1_M8 } from './mishnayot/p1-m8.js';
import { MISHNAH_P1_M9 } from './mishnayot/p1-m9.js';
import { MISHNAH_P1_M10 } from './mishnayot/p1-m10.js';
import { MISHNAH_P1_M11 } from './mishnayot/p1-m11.js';

import { MISHNAH_P2_M1 } from './mishnayot/p2-m1.js';
import { MISHNAH_P2_M2 } from './mishnayot/p2-m2.js';
import { MISHNAH_P2_M3 } from './mishnayot/p2-m3.js';
import { MISHNAH_P2_M4 } from './mishnayot/p2-m4.js';
import { MISHNAH_P2_M5 } from './mishnayot/p2-m5.js';
import { MISHNAH_P2_M6 } from './mishnayot/p2-m6.js';
import { MISHNAH_P2_M7 } from './mishnayot/p2-m7.js';
import { MISHNAH_P2_M8 } from './mishnayot/p2-m8.js';
import { MISHNAH_P2_M9 } from './mishnayot/p2-m9.js';
import { MISHNAH_P2_M10 } from './mishnayot/p2-m10.js';
import { MISHNAH_P2_M11 } from './mishnayot/p2-m11.js';

import { MISHNAH_P3_M1 } from './mishnayot/p3-m1.js';
import { MISHNAH_P3_M2 } from './mishnayot/p3-m2.js';
import { MISHNAH_P3_M3 } from './mishnayot/p3-m3.js';
import { MISHNAH_P3_M4 } from './mishnayot/p3-m4.js';
import { MISHNAH_P3_M5 } from './mishnayot/p3-m5.js';
import { MISHNAH_P3_M6 } from './mishnayot/p3-m6.js';
import { MISHNAH_P3_M7 } from './mishnayot/p3-m7.js';
import { MISHNAH_P3_M8 } from './mishnayot/p3-m8.js';
import { MISHNAH_P3_M9 } from './mishnayot/p3-m9.js';
import { MISHNAH_P3_M10 } from './mishnayot/p3-m10.js';
import { MISHNAH_P3_M11 } from './mishnayot/p3-m11.js';
import { MISHNAH_P3_M12 } from './mishnayot/p3-m12.js';

import { MISHNAH_P4_M1 } from './mishnayot/p4-m1.js';
import { MISHNAH_P4_M2 } from './mishnayot/p4-m2.js';
import { MISHNAH_P4_M3 } from './mishnayot/p4-m3.js';
import { MISHNAH_P4_M4 } from './mishnayot/p4-m4.js';
import { MISHNAH_P4_M5 } from './mishnayot/p4-m5.js';

export const TRACTATE_META = {
  title: 'מסכת ביכורים',
  monogram: 'בכ',
  slug: 'Bikkurim',
  order: 'סדר זרעים',
};

export const TRACTATE_INTRO = {
  tractate: 'מסכת ביכורים',
  orderLabel: 'סדר זרעים · הקדמה כללית',
  subtitle: 'סדר זרעים · מהדורה מאוירת ומבוארת',
  heading: 'מסכת ביכורים',
  authorCredit: 'הקדמת הרב פנחס קהתי זצ״ל (מהדורת תשע״ו)',
  emblemImage: './illustrations/p1-m3-seven-species-terrain.jpg',
  emblemAlt: 'שבעת המינים שנשתבחה בהם ארץ ישראל',
  splitAt: 6,
  paragraphs: introKehati.paragraphs,
  highlightBox: {
    title: 'שבעת המינים שנשתבחה בהם ארץ ישראל',
    summary:
      'מצוות הביכורים נוהגת אך ורק בשבעת המינים המנויים בתורה (דברים ח׳, ח׳), ואין מביאים אלא מן המובחר שבפירות הארץ.',
    pillsLabel: 'שבעת המינים:',
    pills: ['חיטה', 'שעורה', 'גפן', 'תאנה', 'רימון', 'זית שמן', 'תמר (דבש)'],
  },
  colophon: 'נוסח ההקדמה: פירוש קהתי למשנה (תשע״ו) · ללא שינוי',
};

export const ALL_CHAPTERS = [
  {
    chapter: 1,
    hebrewNum: 'פרק א׳',
    title: 'יש מביאין ביכורים וקורין',
    mishnayot: [
      MISHNAH_P1_M1,
      MISHNAH_P1_M2,
      MISHNAH_P1_M3,
      MISHNAH_P1_M4,
      MISHNAH_P1_M5,
      MISHNAH_P1_M6,
      MISHNAH_P1_M7,
      MISHNAH_P1_M8,
      MISHNAH_P1_M9,
      MISHNAH_P1_M10,
      MISHNAH_P1_M11,
    ],
  },
  {
    chapter: 2,
    hebrewNum: 'פרק ב׳',
    title: 'התרומה והביכורים',
    mishnayot: [
      MISHNAH_P2_M1,
      MISHNAH_P2_M2,
      MISHNAH_P2_M3,
      MISHNAH_P2_M4,
      MISHNAH_P2_M5,
      MISHNAH_P2_M6,
      MISHNAH_P2_M7,
      MISHNAH_P2_M8,
      MISHNAH_P2_M9,
      MISHNAH_P2_M10,
      MISHNAH_P2_M11,
    ],
  },
  {
    chapter: 3,
    hebrewNum: 'פרק ג׳',
    title: 'כיצד מפרישין את הביכורים',
    mishnayot: [
      MISHNAH_P3_M1,
      MISHNAH_P3_M2,
      MISHNAH_P3_M3,
      MISHNAH_P3_M4,
      MISHNAH_P3_M5,
      MISHNAH_P3_M6,
      MISHNAH_P3_M7,
      MISHNAH_P3_M8,
      MISHNAH_P3_M9,
      MISHNAH_P3_M10,
      MISHNAH_P3_M11,
      MISHNAH_P3_M12,
    ],
  },
  {
    chapter: 4,
    hebrewNum: 'פרק ד׳',
    title: 'אנדרוגינוס (תוספתא)',
    mishnayot: [
      MISHNAH_P4_M1,
      MISHNAH_P4_M2,
      MISHNAH_P4_M3,
      MISHNAH_P4_M4,
      MISHNAH_P4_M5,
    ],
  },
];

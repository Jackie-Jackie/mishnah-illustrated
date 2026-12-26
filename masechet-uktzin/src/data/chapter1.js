import introKehati from './canonical/intro-kehati.json' with { type: 'json' };
import { MISHNAH_P1_M1 } from './mishnayot/p1-m1.js';
import { MISHNAH_P1_M2 } from './mishnayot/p1-m2.js';
import { MISHNAH_P1_M3 } from './mishnayot/p1-m3.js';
import { MISHNAH_P1_M4 } from './mishnayot/p1-m4.js';
import { MISHNAH_P1_M5 } from './mishnayot/p1-m5.js';
import { MISHNAH_P1_M6 } from './mishnayot/p1-m6.js';

export const CHAPTER_1_INTRO = {
  id: 'intro',
  tractate: 'מסכת עוקצין',
  subtitle: 'סדר טהרות • מהדורה מאוירת ומבוארת',
  heading: 'הקדמה למסכת עוקצין',
  authorCredit: 'מתוך פירוש הרב פנחס קהתי ז״ל (ירושלים, תשע״ו)',
  colophon: 'נוסח ההקדמה: פירוש הרב פנחס קהתי (ירושלים, תשע״ו)',
  emblemImage: './illustrations/intro/uktzin-wreath.jpg',
  sevenLiquids: ['מים', 'טל', 'שמן', 'יין', 'חלב', 'דם', 'דבש דבורים'],
  paragraphs: introKehati.paragraphs,
};

export const CHAPTER_1_MISHNAYOT = [
  MISHNAH_P1_M1,
  MISHNAH_P1_M2,
  MISHNAH_P1_M3,
  MISHNAH_P1_M4,
  MISHNAH_P1_M5,
  MISHNAH_P1_M6,
];

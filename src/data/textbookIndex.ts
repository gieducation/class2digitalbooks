import type {TextbookLesson} from '../types/textbook';
import {lesson09Tb} from './telugu/lesson09.tb';
import {lesson10Tb} from './telugu/lesson10.tb';
import {lesson11Tb} from './telugu/lesson11.tb';
import {lesson12Tb} from './telugu/lesson12.tb';
import {lesson13Tb} from './telugu/lesson13.tb';
import {lesson14Tb} from './telugu/lesson14.tb';
import {lesson15Tb} from './telugu/lesson15.tb';
import {lesson16Tb} from './telugu/lesson16.tb';
import {lesson17Tb} from './telugu/lesson17.tb';
import {lesson18Tb} from './telugu/lesson18.tb';
import {enU3_1HealthyTb} from './english/u3_1_healthy.tb';
import {enU3_2NatureTb} from './english/u3_2_nature.tb';
import {enU4_1FestivalsTb} from './english/u4_1_festivals.tb';
import {enU4_2BirthdayTb} from './english/u4_2_birthday.tb';
import {enU5_1VillageTb} from './english/u5_1_village.tb';

/**
 * Central registry linking each Class 2 Workbook lesson ID to its interactive Textbook module.
 * Currently registered: Telugu లోగిలి – 2 (Lessons 9–18, 100%) + English Blossoms – 2 (Units 3.1–4.2 + 5.1 p. 108).
 */
export const TEXTBOOK_LESSONS: Record<string, TextbookLesson> = {
  [lesson09Tb.id]: lesson09Tb,
  [lesson10Tb.id]: lesson10Tb,
  [lesson11Tb.id]: lesson11Tb,
  [lesson12Tb.id]: lesson12Tb,
  [lesson13Tb.id]: lesson13Tb,
  [lesson14Tb.id]: lesson14Tb,
  [lesson15Tb.id]: lesson15Tb,
  [lesson16Tb.id]: lesson16Tb,
  [lesson17Tb.id]: lesson17Tb,
  [lesson18Tb.id]: lesson18Tb,
  [enU3_1HealthyTb.id]: enU3_1HealthyTb,
  [enU3_2NatureTb.id]: enU3_2NatureTb,
  [enU4_1FestivalsTb.id]: enU4_1FestivalsTb,
  [enU4_2BirthdayTb.id]: enU4_2BirthdayTb,
  [enU5_1VillageTb.id]: enU5_1VillageTb,
};

export function getTextbookLesson(lessonId: string): TextbookLesson | undefined {
  return TEXTBOOK_LESSONS[lessonId];
}

export function getTextbookStepCount(lessonId: string): number {
  const tb = TEXTBOOK_LESSONS[lessonId];
  if (!tb) return 0;
  return tb.steps.filter((s) => s.card.type !== 'continued').length;
}

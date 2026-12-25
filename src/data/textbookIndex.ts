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
import {enU5_2HelpersTb} from './english/u5_2_helpers.tb';
import {enU6_1FairTb} from './english/u6_1_fair.tb';
import {enU6_2WheelsTb} from './english/u6_2_wheels.tb';
import {maU4NumbersTb} from './maths/u4_numbers.tb';
import {maU5MultiplyTb} from './maths/u5_multiply.tb';
import {maU6ShareTb} from './maths/u6_share.tb';
import {maU7MeasureTb} from './maths/u7_measure.tb';
import {maU8TimeTb} from './maths/u8_time.tb';
import {maU9ShapesTb} from './maths/u9_shapes.tb';

/**
 * Central registry linking each Class 2 Workbook lesson ID to its interactive Textbook module.
 * Currently registered: Telugu లోగిలి – 2 (100%) + English Blossoms – 2 (100%) + Maths Units 4–8 (complete) + Unit 9 (pp. 302–318 partial).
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
  [enU5_2HelpersTb.id]: enU5_2HelpersTb,
  [enU6_1FairTb.id]: enU6_1FairTb,
  [enU6_2WheelsTb.id]: enU6_2WheelsTb,
  [maU4NumbersTb.id]: maU4NumbersTb,
  [maU5MultiplyTb.id]: maU5MultiplyTb,
  [maU6ShareTb.id]: maU6ShareTb,
  [maU7MeasureTb.id]: maU7MeasureTb,
  [maU8TimeTb.id]: maU8TimeTb,
  [maU9ShapesTb.id]: maU9ShapesTb,
};

export function getTextbookLesson(lessonId: string): TextbookLesson | undefined {
  return TEXTBOOK_LESSONS[lessonId];
}

export function getTextbookStepCount(lessonId: string): number {
  const tb = TEXTBOOK_LESSONS[lessonId];
  if (!tb) return 0;
  return tb.steps.filter((s) => s.card.type !== 'continued').length;
}

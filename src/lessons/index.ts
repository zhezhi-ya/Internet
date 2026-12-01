import { LessonDeck } from '../types';
import { day01Lesson } from './day-01';
import { day02Lesson } from './day-02';
import { day03Lesson } from './day-03';
import { day04Lesson } from './day-04';

export const PUBLISHED_LESSONS: LessonDeck[] = [
  day01Lesson,
  day02Lesson,
  day03Lesson,
  day04Lesson,
];

export function getLessonBySlug(slug: string): LessonDeck | undefined {
  return PUBLISHED_LESSONS.find((lesson) => lesson.slug === slug);
}

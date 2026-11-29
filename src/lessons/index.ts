import { LessonDeck } from '../types';
import { day01Lesson } from './day-01';
import { day02Lesson } from './day-02';

export const PUBLISHED_LESSONS: LessonDeck[] = [day01Lesson, day02Lesson];

export function getLessonBySlug(slug: string): LessonDeck | undefined {
  return PUBLISHED_LESSONS.find((lesson) => lesson.slug === slug);
}

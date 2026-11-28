import { LessonDeck } from '../types';
import { day01Lesson } from './day-01';

export const PUBLISHED_LESSONS: LessonDeck[] = [day01Lesson];

export function getLessonBySlug(slug: string): LessonDeck | undefined {
  return PUBLISHED_LESSONS.find((lesson) => lesson.slug === slug);
}

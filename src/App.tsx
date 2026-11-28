import React, { useEffect, useState } from 'react';
import { getLessonBySlug } from './lessons';
import { HomeShelf } from './components/HomeShelf';
import { SlidePlayer } from './components/SlidePlayer';

const STORAGE_KEY = 'internet-guide-read-days';

function readStoredDays(): number[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((n) => typeof n === 'number') : [];
  } catch {
    return [];
  }
}

function getSlugFromHash(): string | null {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  return hash || null;
}

export const App: React.FC = () => {
  const [activeSlug, setActiveSlug] = useState<string | null>(() => getSlugFromHash());
  const [readDays, setReadDays] = useState<number[]>(() => readStoredDays());

  useEffect(() => {
    const onHashChange = () => setActiveSlug(getSlugFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openLesson = (slug: string) => {
    window.location.hash = slug;
    setActiveSlug(slug);
  };

  const exitLesson = () => {
    window.location.hash = '';
    setActiveSlug(null);
  };

  const markRead = (day: number) => {
    setReadDays((prev) => {
      if (prev.includes(day)) return prev;
      const next = [...prev, day].sort((a, b) => a - b);
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors in restricted webviews.
      }
      return next;
    });
  };

  const activeLesson = activeSlug ? getLessonBySlug(activeSlug) : undefined;

  if (activeLesson) {
    return (
      <SlidePlayer
        lesson={activeLesson}
        isRead={readDays.includes(activeLesson.day)}
        onMarkRead={markRead}
        onExit={exitLesson}
      />
    );
  }

  return <HomeShelf readDays={readDays} onOpenLesson={openLesson} />;
};

import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PUBLISHED_LESSONS } from '../lessons';

interface Props {
  readDays: number[];
  onOpenLesson: (slug: string) => void;
}

export const HomeShelf: React.FC<Props> = ({ readDays, onOpenLesson }) => {
  const lessons = [...PUBLISHED_LESSONS].sort((a, b) => b.day - a.day);

  return (
    <div className="bg-slate-50 text-slate-900 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-5">
        <header>
          <h1 className="text-2xl font-bold text-slate-900">互联网指南</h1>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {lessons.map((lesson) => {
            const isRead = readDays.includes(lesson.day);
            return (
              <button
                key={lesson.slug}
                type="button"
                data-lesson-card={lesson.slug}
                onClick={() => onOpenLesson(lesson.slug)}
                className="text-left bg-white rounded-2xl border border-slate-200 p-4 hover:border-slate-400 transition-colors"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono text-slate-500">
                    第 {String(lesson.day).padStart(2, '0')} 期
                  </span>
                  {isRead && (
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>已读</span>
                    </span>
                  )}
                </div>
                <div className="text-xl font-semibold text-slate-900 leading-snug mt-1 line-clamp-2">
                  {lesson.title}
                </div>
              </button>
            );
          })}
        </section>
      </div>
    </div>
  );
};

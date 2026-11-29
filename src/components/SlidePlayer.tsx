import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { LessonDeck, SlideData } from '../types';
import { CoverSlide } from './slides/CoverSlide';
import { ComparisonSlide } from './slides/ComparisonSlide';
import { PhoneSpotlightSlide } from './slides/PhoneSpotlightSlide';
import { InteractiveTabsSlide } from './slides/InteractiveTabsSlide';
import { PipelineSlide } from './slides/PipelineSlide';
import { DataMeterSlide } from './slides/DataMeterSlide';
import { SummarySlide } from './slides/SummarySlide';

interface Props {
  lesson: LessonDeck;
  isRead: boolean;
  onMarkRead: (day: number) => void;
  onExit: () => void;
}

export const SlidePlayer: React.FC<Props> = ({ lesson, isRead, onMarkRead, onExit }) => {
  const [index, setIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const total = lesson.slides.length;
  const current: SlideData | undefined = lesson.slides[index];

  useEffect(() => {
    setIndex(0);
  }, [lesson.day]);

  useEffect(() => {
    if (stageRef.current) {
      stageRef.current.scrollTop = 0;
    }
  }, [index]);

  const goPrev = () => setIndex((prev) => Math.max(0, prev - 1));
  const goNext = () => setIndex((prev) => Math.min(total - 1, prev + 1));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'Escape') onExit();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [total]);

  if (!current) return null;

  const renderSlide = (slide: SlideData) => {
    switch (slide.kind) {
      case 'cover':
        return <CoverSlide slide={slide} />;
      case 'comparison':
        return <ComparisonSlide slide={slide} />;
      case 'phone-spotlight':
        return <PhoneSpotlightSlide slide={slide} />;
      case 'interactive-tabs':
        return <InteractiveTabsSlide slide={slide} />;
      case 'pipeline':
        return <PipelineSlide slide={slide} />;
      case 'data-meter':
        return <DataMeterSlide slide={slide} />;
      case 'summary':
        return (
          <SummarySlide
            slide={slide}
            isRead={isRead}
            onComplete={() => {
              onMarkRead(lesson.day);
              onExit();
            }}
            onRestart={() => setIndex(0)}
          />
        );
    }
  };

  return (
    <div className="fixed inset-0 flex flex-col bg-slate-50 text-slate-900">
      {/* Top progress header */}
      <header className="shrink-0 bg-white border-b border-slate-200 px-3 sm:px-6 py-2.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100 transition-colors shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回目录</span>
          </button>

          <div className="flex-1 max-w-xs sm:max-w-md flex items-center gap-1.5" aria-label="页码进度">
            {lesson.slides.map((s, idx) => (
              <div
                key={`${lesson.slug}-${idx}-${s.kind}`}
                className={`h-1.5 flex-1 rounded-full ${
                  idx <= index ? 'bg-slate-900' : 'bg-slate-200'
                }`}
              />
            ))}
          </div>

          <span className="text-xs font-mono font-semibold text-slate-600 shrink-0">
            {index + 1} / {total}
          </span>
        </div>
      </header>

      {/* Main responsive PPT stage */}
      <main
        ref={stageRef}
        data-slide-stage="true"
        className="flex-1 min-h-0 overflow-y-auto px-3 sm:px-6 py-2.5 sm:py-6 flex items-center justify-center"
      >
        <article
          className={
            current.kind === 'cover'
              ? 'w-full max-w-5xl bg-white rounded-2xl border border-slate-200 p-6 sm:p-10'
              : 'w-full max-w-5xl bg-white rounded-2xl border border-slate-200 p-3.5 sm:p-6'
          }
        >
          {renderSlide(current)}
        </article>
      </main>

      {/* Bottom fixed click-only navigation bar */}
      <footer className="shrink-0 bg-white border-t border-slate-200 px-3 sm:px-6 py-2.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={index === 0}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 bg-white text-base font-medium text-slate-800 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-50 transition-colors min-w-[112px]"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>上一页</span>
          </button>

          {index < total - 1 ? (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-lg bg-slate-900 text-white text-base font-medium hover:bg-slate-800 transition-colors min-w-[112px]"
            >
              <span>下一页</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                onMarkRead(lesson.day);
                onExit();
              }}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2 rounded-lg bg-slate-900 text-white text-base font-medium hover:bg-slate-800 transition-colors min-w-[112px]"
            >
              <span>完成</span>
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};

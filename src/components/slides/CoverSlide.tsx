import React from 'react';
import { CoverSlideData } from '../../types';
import { SlideImage } from './SlideImage';

interface Props {
  slide: CoverSlideData;
}

export const CoverSlide: React.FC<Props> = ({ slide }) => {
  return (
    <div className="min-h-[300px] sm:min-h-[360px] flex flex-col justify-between gap-6">
      <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
        <span>{slide.badge}</span>
        <span>·</span>
        <span>{slide.stageLabel}</span>
      </div>

      <div className="max-w-2xl py-2">
        <h1 className="text-2xl font-bold text-slate-900 leading-snug">{slide.title}</h1>
        <p className="text-base text-slate-600 mt-2 leading-relaxed">{slide.subtitle}</p>

        {slide.media && (
          <div className="pt-3">
            <SlideImage media={slide.media} />
          </div>
        )}
      </div>

      <div className="pt-5 border-t border-slate-200 space-y-2.5">
        <div className="text-xs font-medium text-slate-400">本期小节</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
          {slide.sections.map((sec, idx) => (
            <div key={sec} className="flex items-baseline gap-2.5 text-base text-slate-700">
              <span className="text-xs font-mono text-slate-400 shrink-0">
                0{idx + 1}
              </span>
              <span className="leading-snug">{sec}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

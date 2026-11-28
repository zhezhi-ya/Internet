import React from 'react';
import { ArrowRight } from 'lucide-react';
import { CoverSlideData } from '../../types';
import { IconToken } from './IconToken';
import { SlideImage } from './SlideImage';

interface Props {
  slide: CoverSlideData;
  onNext: () => void;
}

export const CoverSlide: React.FC<Props> = ({ slide, onNext }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center">
      <div className="md:col-span-6 bg-slate-100 rounded-2xl p-4 sm:p-6">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-lg bg-white text-slate-700 text-xs font-medium border border-slate-200">
            {slide.badge}
          </span>
          <span className="text-xs text-slate-500">图文互动卡</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-lg p-3 sm:p-4 border border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mb-2">
              <IconToken name={slide.visualPair.leftIcon} className="w-5 h-5" />
            </div>
            <div className="text-base font-semibold text-slate-900">
              {slide.visualPair.leftLabel}
            </div>
            <div className="text-xs text-slate-500 mt-1">{slide.visualPair.leftSub}</div>
          </div>

          <div className="bg-white rounded-lg p-3 sm:p-4 border border-slate-200">
            <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center mb-2">
              <IconToken name={slide.visualPair.rightIcon} className="w-5 h-5" />
            </div>
            <div className="text-base font-semibold text-slate-900">
              {slide.visualPair.rightLabel}
            </div>
            <div className="text-xs text-slate-500 mt-1">{slide.visualPair.rightSub}</div>
          </div>
        </div>

        {slide.media && (
          <div className="mt-3">
            <SlideImage media={slide.media} />
          </div>
        )}
      </div>

      <div className="md:col-span-6 flex flex-col justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 leading-snug">{slide.title}</h1>
          <p className="text-base text-slate-600 mt-2 leading-relaxed">{slide.subtitle}</p>
        </div>

        <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-200 space-y-2">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
            本期要点
          </div>
          {slide.questions.map((q, idx) => (
            <div key={q} className="flex items-start gap-2.5 text-base text-slate-800">
              <span className="shrink-0 w-6 h-6 rounded-lg bg-white border border-slate-200 text-xs font-mono font-semibold text-slate-700 flex items-center justify-center mt-0.5">
                {idx + 1}
              </span>
              <span className="leading-snug">{q}</span>
            </div>
          ))}
        </div>

        <div>
          <button
            type="button"
            onClick={onNext}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-base font-medium hover:bg-slate-800 transition-colors"
          >
            <span>开始阅读</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { SummarySlideData } from '../../types';

interface Props {
  slide: SummarySlideData;
  isRead: boolean;
  onComplete: () => void;
  onRestart: () => void;
}

export const SummarySlide: React.FC<Props> = ({ slide, isRead, onComplete, onRestart }) => {
  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 leading-snug">{slide.title}</h2>
        <p className="text-base text-slate-600 mt-1">{slide.lead}</p>
      </div>

      <div className="flex flex-col gap-2.5">
        {slide.points.map((pt, idx) => (
          <div
            key={pt.title}
            className="bg-slate-50 rounded-2xl p-3 sm:p-4 border border-slate-200 flex items-start gap-3"
          >
            <span className="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-mono font-semibold flex items-center justify-center shrink-0 mt-0.5">
              0{idx + 1}
            </span>
            <div>
              <div className="text-base font-semibold text-slate-900">{pt.title}</div>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{pt.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
        <button
          type="button"
          onClick={onComplete}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 text-white text-base font-medium hover:bg-slate-800 transition-colors"
        >
          <Check className="w-4 h-4" />
          <span>{isRead ? '已读 · 返回目录' : '标记已读'}</span>
        </button>

        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-white text-slate-700 border border-slate-200 text-base font-medium hover:bg-slate-50 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>重头再看</span>
        </button>
      </div>
    </div>
  );
};

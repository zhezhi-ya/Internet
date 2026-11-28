import React, { useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { QuizSlideData } from '../../types';

interface Props {
  slide: QuizSlideData;
}

export const QuizSlide: React.FC<Props> = ({ slide }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = slide.options.find((opt) => opt.id === selectedId) ?? null;

  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <div>
        <span className="inline-block px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium mb-1.5">
          场景自测
        </span>
        <h2 className="text-2xl font-bold text-slate-900 leading-snug">{slide.title}</h2>
      </div>

      <div className="bg-slate-50 rounded-2xl p-3 sm:p-4 border border-slate-200">
        <p className="text-base text-slate-800 leading-relaxed">{slide.scenario}</p>
      </div>

      <div className="flex flex-col gap-2">
        {slide.options.map((opt, idx) => {
          const isPicked = selectedId === opt.id;
          let style = 'bg-white border-slate-200 text-slate-900 hover:bg-slate-50';
          if (isPicked) {
            style = opt.isCorrect
              ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
              : 'bg-amber-100 border-amber-600 text-amber-950';
          }
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedId(opt.id)}
              className={`w-full text-left px-3.5 py-2.5 rounded-lg border flex items-center gap-3 ${style}`}
            >
              <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-700 text-xs font-mono font-semibold flex items-center justify-center shrink-0">
                {String.fromCharCode(65 + idx)}
              </span>
              <span className="text-base font-medium leading-snug">{opt.label}</span>
            </button>
          );
        })}
      </div>

      {selected ? (
        <div
          role="status"
          className={`rounded-lg p-3 border flex items-start gap-2.5 ${
            selected.isCorrect
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          {selected.isCorrect ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          )}
          <div className="text-xs leading-relaxed">{selected.feedback}</div>
        </div>
      ) : (
        <div className="text-xs text-slate-500 px-1">点击上方任意选项查看解析</div>
      )}
    </div>
  );
};

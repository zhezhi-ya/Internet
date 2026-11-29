import React from 'react';
import { DataMeterSlideData, MeterItem } from '../../types';
import { IconToken } from './IconToken';

interface Props {
  slide: DataMeterSlideData;
}

const BAR_TONE: Record<MeterItem['tone'], { bar: string; icon: string }> = {
  emerald: { bar: 'bg-emerald-500', icon: 'bg-emerald-50 text-emerald-700' },
  sky: { bar: 'bg-sky-500', icon: 'bg-sky-50 text-sky-700' },
  amber: { bar: 'bg-amber-500', icon: 'bg-amber-50 text-amber-700' },
  rose: { bar: 'bg-rose-500', icon: 'bg-rose-50 text-rose-700' },
};

export const DataMeterSlide: React.FC<Props> = ({ slide }) => {
  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 leading-snug">{slide.title}</h2>
        <p className="text-base text-slate-600 mt-1">{slide.lead}</p>
      </div>

      <div className="bg-slate-50 rounded-2xl p-3 sm:p-4 border border-slate-200 flex flex-col gap-2.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-0.5">
          <span className="text-base font-semibold text-slate-900">{slide.unitTitle}</span>
          {slide.unitHint && (
            <span className="text-xs text-slate-500 shrink-0">{slide.unitHint}</span>
          )}
        </div>

        <div className="space-y-2">
          {slide.items.map((item) => {
            const tone = BAR_TONE[item.tone];
            return (
              <div key={item.label} className="bg-white rounded-lg p-2.5 border border-slate-200">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${tone.icon}`}
                    >
                      <IconToken name={item.icon} className="w-4 h-4" />
                    </span>
                    <span className="text-base font-medium text-slate-900 leading-snug">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-semibold text-slate-700 shrink-0 whitespace-nowrap">
                    {item.usageText}
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${tone.bar}`}
                    style={{ width: `${Math.max(8, Math.min(100, item.percent))}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-xs text-slate-600 bg-slate-50 rounded-lg px-3 py-2 border border-slate-200 leading-relaxed">
        {slide.footnote}
      </p>
    </div>
  );
};

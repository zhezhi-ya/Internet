import React, { useState } from 'react';
import { InteractiveTabItem, InteractiveTabsSlideData } from '../../types';
import { IconToken } from './IconToken';

interface Props {
  slide: InteractiveTabsSlideData;
}

const TAB_TONE: Record<InteractiveTabItem['tone'], { icon: string; badge: string }> = {
  emerald: {
    icon: 'bg-emerald-50 text-emerald-700',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  sky: {
    icon: 'bg-sky-50 text-sky-700',
    badge: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  amber: {
    icon: 'bg-amber-50 text-amber-700',
    badge: 'bg-amber-50 text-amber-700 border-amber-200',
  },
};

export const InteractiveTabsSlide: React.FC<Props> = ({ slide }) => {
  const [selectedId, setSelectedId] = useState(slide.tabs[0]?.id ?? '');
  const active = slide.tabs.find((t) => t.id === selectedId) ?? slide.tabs[0];

  if (!active) return null;
  const tone = TAB_TONE[active.tone];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-2.5 sm:gap-5 items-start">
      <div className="md:col-span-5 flex flex-col gap-2.5 sm:gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 leading-snug">{slide.title}</h2>
          <p className="text-base text-slate-600 mt-1 leading-snug">{slide.lead}</p>
        </div>

        <div className="bg-slate-50 rounded-lg p-2.5 sm:p-3 border border-slate-200">
          <div className="text-xs font-semibold text-slate-500">实用经验</div>
          <p className="text-base text-slate-800 mt-0.5 leading-snug">{slide.takeaway}</p>
        </div>
      </div>

      <div className="md:col-span-7 bg-slate-100 rounded-2xl p-3 sm:p-4 space-y-2.5">
        <div className="flex flex-wrap gap-2">
          {slide.tabs.map((tab) => {
            const isSelected = tab.id === active.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedId(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-base font-medium border transition-colors ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {tab.buttonLabel}
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200 space-y-2">
          <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-slate-100">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${tone.icon}`}
              >
                <IconToken name={active.icon} className="w-4 h-4" />
              </span>
              <span className="text-base font-semibold text-slate-900 truncate">
                {active.headerTitle}
              </span>
            </div>
            <span
              className={`px-2 py-0.5 rounded-lg border text-xs font-medium shrink-0 whitespace-nowrap ${tone.badge}`}
            >
              {active.badgeText}
            </span>
          </div>

          <div className="space-y-1.5">
            {active.rows.map((row) => (
              <div
                key={row.label}
                className="bg-slate-50 rounded-lg px-3 py-1.5 border border-slate-200"
              >
                <div className="text-xs font-semibold text-slate-500">{row.label}</div>
                <div className="text-xs text-slate-800 mt-0.5 leading-snug">{row.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

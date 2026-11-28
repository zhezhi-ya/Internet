import React from 'react';
import { ComparisonSide, ComparisonSlideData } from '../../types';
import { IconToken } from './IconToken';
import { SlideImage } from './SlideImage';

interface Props {
  slide: ComparisonSlideData;
}

const TONE_MAP: Record<ComparisonSide['tone'], { iconBg: string; badge: string }> = {
  emerald: {
    iconBg: 'bg-emerald-50 text-emerald-700',
    badge: 'bg-emerald-50 text-emerald-700',
  },
  amber: {
    iconBg: 'bg-amber-50 text-amber-700',
    badge: 'bg-amber-50 text-amber-700',
  },
  sky: {
    iconBg: 'bg-sky-50 text-sky-700',
    badge: 'bg-sky-50 text-sky-700',
  },
  neutral: {
    iconBg: 'bg-slate-100 text-slate-700',
    badge: 'bg-slate-100 text-slate-700',
  },
};

const SideCard: React.FC<{ side: ComparisonSide }> = ({ side }) => {
  const tone = TONE_MAP[side.tone];
  return (
    <div className="bg-slate-50 rounded-2xl p-3 sm:p-4 border border-slate-200 flex flex-col gap-2 sm:gap-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center ${tone.iconBg}`}>
            <IconToken name={side.icon} className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900">{side.title}</h3>
        </div>
        <span className={`px-2 py-0.5 rounded-lg text-xs font-medium shrink-0 whitespace-nowrap ${tone.badge}`}>
          {side.tag}
        </span>
      </div>

      <div className="bg-white rounded-lg px-3 py-2 border border-slate-200">
        <div className="text-xs font-semibold text-slate-500">{side.metaphorTitle}</div>
        <div className="text-base font-medium text-slate-900 leading-snug">{side.metaphorDetail}</div>
      </div>

      <ul className="space-y-1">
        {side.points.map((pt) => (
          <li key={pt} className="flex items-start gap-2 text-base text-slate-700 leading-snug">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0 mt-2.5" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>

      {side.media && <SlideImage media={side.media} />}
    </div>
  );
};

export const ComparisonSlide: React.FC<Props> = ({ slide }) => {
  return (
    <div className="flex flex-col gap-2.5 sm:gap-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 leading-snug">{slide.title}</h2>
        <p className="text-base text-slate-600 mt-0.5 leading-snug">{slide.lead}</p>
      </div>

      {slide.media && <SlideImage media={slide.media} />}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 sm:gap-4">
        <SideCard side={slide.left} />
        <SideCard side={slide.right} />
      </div>
    </div>
  );
};

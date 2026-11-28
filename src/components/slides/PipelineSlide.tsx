import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PipelineNode, PipelineSlideData } from '../../types';
import { IconToken } from './IconToken';

interface Props {
  slide: PipelineSlideData;
}

const NODE_TONE: Record<PipelineNode['tone'], string> = {
  sky: 'bg-sky-50 text-sky-700',
  emerald: 'bg-emerald-50 text-emerald-700',
  neutral: 'bg-slate-100 text-slate-700',
};

export const PipelineSlide: React.FC<Props> = ({ slide }) => {
  return (
    <div className="flex flex-col gap-3 sm:gap-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-900 leading-snug">{slide.title}</h2>
        <p className="text-base text-slate-600 mt-1">{slide.lead}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-3">
        {slide.nodes.map((node, index) => (
          <React.Fragment key={node.title}>
            <div className="bg-slate-50 rounded-2xl p-3 sm:p-4 border border-slate-200 flex items-start gap-3 md:flex-col">
              <div className="flex items-center justify-between gap-2 md:w-full">
                <div
                  className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${NODE_TONE[node.tone]}`}
                >
                  <IconToken name={node.icon} className="w-5 h-5" />
                </div>
                <span className="hidden md:inline-flex text-xs font-mono text-slate-400">
                  0{index + 1}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <div className="text-base font-semibold text-slate-900">{node.title}</div>
                  {index < slide.nodes.length - 1 && (
                    <ArrowRight className="hidden md:block w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </div>
                <div className="text-xs text-slate-600 mt-0.5 leading-snug">{node.role}</div>
                <div className="text-xs text-slate-500 mt-1 bg-white px-2 py-1 rounded border border-slate-200">
                  {node.indicatorNote}
                </div>
              </div>
            </div>

            {index < slide.nodes.length - 1 && (
              <div className="flex md:hidden justify-center -my-1 text-slate-400">
                <ArrowDown className="w-4 h-4" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="bg-slate-50 rounded-2xl p-3 sm:p-4 border border-slate-200">
        <div className="text-base font-semibold text-slate-900 mb-1.5">
          {slide.troubleshootTitle}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5 sm:gap-2">
          {slide.troubleshootSteps.map((step, i) => (
            <div key={step} className="flex items-start gap-2 text-xs text-slate-700 leading-snug">
              <span className="font-mono font-semibold text-slate-500 shrink-0">{i + 1}.</span>
              <span>{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

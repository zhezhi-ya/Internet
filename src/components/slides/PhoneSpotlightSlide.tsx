import React, { useState } from 'react';
import { Signal, Smartphone, Wifi, WifiOff } from 'lucide-react';
import { PhoneSpotlightSlideData } from '../../types';

interface Props {
  slide: PhoneSpotlightSlideData;
}

export const PhoneSpotlightSlide: React.FC<Props> = ({ slide }) => {
  const [selectedId, setSelectedId] = useState(slide.scenarios[0]?.id ?? '');
  const active = slide.scenarios.find((s) => s.id === selectedId) ?? slide.scenarios[0];

  if (!active) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start">
      <div className="md:col-span-6 bg-slate-100 rounded-2xl p-4">
        <div className="text-xs font-medium text-slate-500 mb-2">
          手机屏幕顶部模拟（点击右侧场景切换状态）
        </div>

        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200">
          {/* Simulated phone top status bar */}
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-900 text-white">
            <span className="text-xs font-mono font-semibold">09:41</span>

            <div className="flex items-center gap-2">
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono transition-colors ${
                  active.activeChannel === 'cellular'
                    ? 'bg-amber-500 text-slate-950 font-semibold ring-2 ring-rose-400'
                    : 'text-slate-300'
                }`}
              >
                <Signal className="w-3.5 h-3.5" />
                <span>{active.networkLabel}</span>
              </span>

              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-semibold transition-colors ${
                  active.activeChannel === 'wifi'
                    ? 'bg-emerald-500 text-slate-950 ring-2 ring-rose-400'
                    : 'text-slate-500'
                }`}
              >
                {active.wifiConnected ? (
                  <Wifi className="w-3.5 h-3.5" />
                ) : (
                  <WifiOff className="w-3.5 h-3.5" />
                )}
                <span>{active.wifiConnected ? 'Wi-Fi' : '无Wi-Fi'}</span>
              </span>
            </div>
          </div>

          {/* Active channel indicator card */}
          <div className="mt-3 rounded-lg p-3 border border-slate-200 bg-slate-50 flex items-start gap-3">
            <div
              className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                active.activeChannel === 'wifi'
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-amber-100 text-amber-700'
              }`}
            >
              {active.activeChannel === 'wifi' ? (
                <Wifi className="w-5 h-5" />
              ) : (
                <Smartphone className="w-5 h-5" />
              )}
            </div>
            <div>
              <div className="text-base font-semibold text-slate-900">{active.statusTitle}</div>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{active.statusNote}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="md:col-span-6 flex flex-col gap-3">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 leading-snug">{slide.title}</h2>
          <p className="text-base text-slate-600 mt-1">{slide.lead}</p>
        </div>

        <div className="flex flex-wrap gap-2">
          {slide.scenarios.map((sc) => {
            const isActive = sc.id === active.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSelectedId(sc.id)}
                className={`px-3 py-2 rounded-lg text-base font-medium border transition-colors ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {sc.buttonLabel}
              </button>
            );
          })}
        </div>

        <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-200">
          <div className="text-xs font-semibold text-slate-500">核心规律</div>
          <p className="text-base text-slate-800 mt-1 leading-snug">{slide.takeaway}</p>
        </div>
      </div>
    </div>
  );
};

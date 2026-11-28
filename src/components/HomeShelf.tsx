import React, { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Clock, Layers } from 'lucide-react';
import { STAGES, SYLLABUS } from '../content/syllabus';
import { PUBLISHED_LESSONS } from '../lessons';
import { StageId } from '../types';

interface Props {
  readDays: number[];
  onOpenLesson: (slug: string) => void;
}

export const HomeShelf: React.FC<Props> = ({ readDays, onOpenLesson }) => {
  const [activeStage, setActiveStage] = useState<'all' | StageId>('all');

  const publishedMap = new Map(PUBLISHED_LESSONS.map((item) => [item.day, item]));
  const latestLesson =
    PUBLISHED_LESSONS[PUBLISHED_LESSONS.length - 1] ?? PUBLISHED_LESSONS[0];

  const visibleEntries =
    activeStage === 'all'
      ? SYLLABUS
      : SYLLABUS.filter((item) => item.stage === activeStage);

  const publishedEntries = visibleEntries.filter((e) => publishedMap.has(e.day));
  const upcomingEntries = visibleEntries.filter((e) => !publishedMap.has(e.day));

  return (
    <div className="bg-slate-50 text-slate-900 pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 space-y-6">
        {/* Site header */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 px-2.5 py-1 rounded-lg mb-2">
              <Layers className="w-3.5 h-3.5" />
              <span>互联网通识图鉴 · 30 期图文交互 PPT</span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900">给全家人的现代互联网入门指南</h1>
            <p className="text-base text-slate-600 mt-1">
              每天一篇 2 分钟互动图文卡，从连网流量、网页原理讲到隐私边界与 AI 工具。
            </p>
          </div>
          <div className="text-xs font-mono text-slate-600 bg-white border border-slate-200 px-3 py-2 rounded-lg shrink-0">
            已更新 {PUBLISHED_LESSONS.length} / {SYLLABUS.length} 期 · 已读 {readDays.length} 期
          </div>
        </header>

        {/* Latest lesson hero card */}
        {latestLesson && (
          <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg bg-slate-900 text-white text-xs font-medium">
                  最新一期 · 第 {String(latestLesson.day).padStart(2, '0')} 期
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="w-3.5 h-3.5" />
                  <span>约 {latestLesson.readingMinutes} 分钟</span>
                </span>
                {readDays.includes(latestLesson.day) && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>已读</span>
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold text-slate-900">{latestLesson.title}</h2>
              <p className="text-base text-slate-600">{latestLesson.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={() => onOpenLesson(latestLesson.slug)}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-slate-900 text-white text-base font-medium hover:bg-slate-800 transition-colors shrink-0"
            >
              <span>开始阅读</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </section>
        )}

        {/* Stage filter bar */}
        <section className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveStage('all')}
              className={`px-3 py-1.5 rounded-lg text-base font-medium border transition-colors ${
                activeStage === 'all'
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              全部专题（{SYLLABUS.length}）
            </button>
            {STAGES.map((stage) => {
              const isActive = activeStage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveStage(stage.id)}
                  className={`px-3 py-1.5 rounded-lg text-base font-medium border transition-colors ${
                    isActive
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {stage.label}
                </button>
              );
            })}
          </div>

          {/* Published decks */}
          {publishedEntries.length > 0 && (
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-slate-500">已上线课程（点击进入幻灯片）</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {publishedEntries.map((entry) => {
                  const deck = publishedMap.get(entry.day);
                  const isRead = readDays.includes(entry.day);
                  const stageMeta = STAGES.find((s) => s.id === entry.stage);
                  return (
                    <button
                      key={entry.slug}
                      type="button"
                      onClick={() => onOpenLesson(entry.slug)}
                      className="text-left bg-white rounded-2xl border border-slate-200 p-4 hover:border-slate-400 transition-colors flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono font-semibold text-slate-600">
                            DAY {String(entry.day).padStart(2, '0')} · {stageMeta?.label}
                          </span>
                          {isRead ? (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>已读</span>
                            </span>
                          ) : (
                            <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-lg">
                              {deck ? `${deck.slides.length} 页图文` : '可阅读'}
                            </span>
                          )}
                        </div>
                        <div className="text-xl font-semibold text-slate-900 leading-snug">
                          {entry.title}
                        </div>
                        <p className="text-base text-slate-600 leading-snug">{entry.summary}</p>
                      </div>

                      <div className="flex items-center gap-1.5 text-base font-medium text-slate-900">
                        <BookOpen className="w-4 h-4" />
                        <span>开始阅读</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Upcoming syllabus roadmap */}
          {upcomingEntries.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <div className="text-xs font-semibold text-slate-500">
                后续每日递进课纲（共 {upcomingEntries.length} 期待更新）
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {upcomingEntries.map((entry) => {
                  const stageMeta = STAGES.find((s) => s.id === entry.stage);
                  return (
                    <div
                      key={entry.slug}
                      className="bg-white rounded-2xl border border-slate-200 p-4 flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-mono text-slate-500">
                          DAY {String(entry.day).padStart(2, '0')} · {stageMeta?.label}
                        </div>
                        <div className="text-base font-semibold text-slate-800 mt-0.5">
                          {entry.title}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">{entry.subtitle}</div>
                      </div>
                      <span className="shrink-0 text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-lg">
                        待更新
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

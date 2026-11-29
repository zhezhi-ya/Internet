export type StageId = 'basics' | 'how-it-works' | 'daily-safety' | 'ai-tools';

export interface StageMeta {
  id: StageId;
  label: string;
  description: string;
}

export interface SyllabusEntry {
  day: number;
  slug: string;
  stage: StageId;
  title: string;
  subtitle: string;
  summary: string;
}

export type SlideIconKey =
  | 'wifi'
  | 'signal'
  | 'smartphone'
  | 'router'
  | 'cable'
  | 'globe'
  | 'shield'
  | 'message'
  | 'music'
  | 'play'
  | 'film'
  | 'home'
  | 'map-pin'
  | 'check'
  | 'alert'
  | 'cpu';

export interface SlideMedia {
  src: string;
  alt: string;
  caption?: string;
}

export interface CoverSlideData {
  kind: 'cover';
  badge: string;
  stageLabel: string;
  title: string;
  subtitle: string;
  sections: string[];
  media?: SlideMedia;
}

export interface ComparisonSide {
  title: string;
  tag: string;
  icon: SlideIconKey;
  tone: 'emerald' | 'amber' | 'sky' | 'neutral';
  coreLabel: string;
  coreValue: string;
  points: string[];
  media?: SlideMedia;
}

export interface ComparisonSlideData {
  kind: 'comparison';
  title: string;
  lead: string;
  media?: SlideMedia;
  left: ComparisonSide;
  right: ComparisonSide;
}

export interface SpotlightScenario {
  id: string;
  buttonLabel: string;
  wifiConnected: boolean;
  signalBars: 1 | 2 | 3 | 4;
  networkLabel: '5G' | '4G' | '关闭';
  activeChannel: 'wifi' | 'cellular';
  statusTitle: string;
  statusNote: string;
}

export interface PhoneSpotlightSlideData {
  kind: 'phone-spotlight';
  title: string;
  lead: string;
  scenarios: SpotlightScenario[];
  takeaway: string;
}

export interface PipelineNode {
  title: string;
  role: string;
  icon: SlideIconKey;
  tone: 'sky' | 'emerald' | 'neutral';
  indicatorNote: string;
}

export interface PipelineSlideData {
  kind: 'pipeline';
  title: string;
  lead: string;
  nodes: PipelineNode[];
  troubleshootTitle: string;
  troubleshootSteps: string[];
}

export interface MeterItem {
  label: string;
  usageText: string;
  percent: number;
  icon: SlideIconKey;
  tone: 'emerald' | 'sky' | 'amber' | 'rose';
}

export interface DataMeterSlideData {
  kind: 'data-meter';
  title: string;
  lead: string;
  unitTitle: string;
  unitHint?: string;
  items: MeterItem[];
  footnote: string;
}

export interface InteractiveTabItem {
  id: string;
  buttonLabel: string;
  headerTitle: string;
  badgeText: string;
  icon: SlideIconKey;
  tone: 'emerald' | 'sky' | 'amber';
  rows: {
    label: string;
    value: string;
  }[];
}

export interface InteractiveTabsSlideData {
  kind: 'interactive-tabs';
  title: string;
  lead: string;
  tabs: InteractiveTabItem[];
  takeaway: string;
}

export interface SummaryPoint {
  title: string;
  detail: string;
}

export interface SummarySlideData {
  kind: 'summary';
  title: string;
  lead: string;
  points: SummaryPoint[];
}

export type SlideData =
  | CoverSlideData
  | ComparisonSlideData
  | PhoneSpotlightSlideData
  | InteractiveTabsSlideData
  | PipelineSlideData
  | DataMeterSlideData
  | SummarySlideData;

export interface LessonDeck {
  day: number;
  slug: string;
  stage: StageId;
  title: string;
  subtitle: string;
  readingMinutes: number;
  slides: SlideData[];
}

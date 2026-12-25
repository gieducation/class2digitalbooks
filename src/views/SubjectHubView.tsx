import {BookOpen, PencilLine} from 'lucide-react';
import React, {useState} from 'react';
import {getTextbookLesson, getTextbookStepCount} from '../data/textbookIndex';
import {SUBJECT_THEME} from '../lib/subjectTheme';
import type {SelfCheckLevel, SubjectId, UnitLesson} from '../types/curriculum';

interface SubjectHubViewProps {
  subject: SubjectId;
  lessons: UnitLesson[];
  completedMap: Record<string, boolean>;
  levels: Record<string, SelfCheckLevel>;
  onSelectLesson: (lesson: UnitLesson, mode: 'tb' | 'wb') => void;
  onOpenFrontMatter?: (sectionId: string) => void;
  onOpenMisconceptions: (subject: SubjectId) => void;
}

const META: Record<
  SubjectId,
  {
    title: string;
    subtitle: string;
    emoji: string;
    heroClass: string;
    iconBg: string;
    subtextColor: string;
    trackBg: string;
    fillBg: string;
    starPill: string;
    posterCount: number;
    badgeBg: string;
    quickBtn: string;
  }
> = {
  telugu: {
    title: 'తెలుగు లోగిలి – 2',
    subtitle: 'పాఠాలు 9–18 · TB & WB సమీకృతం',
    emoji: '📖',
    heroClass:
      'border-2 border-[#efc58c] bg-gradient-to-r from-[#fff0db] to-[#ffe3bc] text-[#794411] shadow-[0_5px_0_#e6ba7e]',
    iconBg: 'bg-[#fff7eb]',
    subtextColor: 'text-[#794411]/90',
    trackBg: 'bg-[#e9cda8]',
    fillBg: 'bg-[#ffc83d]',
    starPill: 'bg-[#ffc83d] text-[#3c2a00]',
    posterCount: 2,
    badgeBg: 'bg-[#fff3dc] text-[#794411]',
    quickBtn: 'border-[#efc58c] text-[#794411] hover:bg-[#fff0db]',
  },
  english: {
    title: 'English – Blossoms – 2',
    subtitle: 'Units 3–6 · Pages 65–148',
    emoji: '🔤',
    heroClass:
      'border-2 border-[#cbd9e9] bg-gradient-to-r from-white to-[#f0f5fc] text-[#244b83] shadow-[0_4px_0_#c4d3e6]',
    iconBg: 'bg-[#e2ebf8]',
    subtextColor: 'text-[#244b83]/90',
    trackBg: 'bg-[#d8e4f3]',
    fillBg: 'bg-[#244b83]',
    starPill: 'bg-[#e2ebf8] text-[#244b83]',
    posterCount: 3,
    badgeBg: 'bg-[#e7f2fc] text-[#244b83]',
    quickBtn: 'border-[#cbd9e9] text-[#244b83] hover:bg-[#eef4fc]',
  },
  maths: {
    title: 'Maths Magic – 2 (గణితంతో గమ్మత్తు)',
    subtitle: 'Units 4–9 · Pages 149–326',
    emoji: '🔢',
    heroClass:
      'border-2 border-[#b8d9bf] bg-gradient-to-r from-[#e2f3e4] to-[#d4ebd9] text-[#205d37] shadow-[0_4px_0_#acd0b5]',
    iconBg: 'bg-[#f0f9f1]',
    subtextColor: 'text-[#205d37]/90',
    trackBg: 'bg-[#c5dfcb]',
    fillBg: 'bg-[#205d37]',
    starPill: 'bg-[#f0f9f1] text-[#205d37]',
    posterCount: 5,
    badgeBg: 'bg-[#e6f4ea] text-[#205d37]',
    quickBtn: 'border-[#b8d9bf] text-[#205d37] hover:bg-[#e6f4ea]',
  },
};

const LEVEL_EMOJI: Record<SelfCheckLevel, string> = {
  stream: '🌊',
  mountain: '⛰️',
  sky: '☁️',
};

export const SubjectHubView: React.FC<SubjectHubViewProps> = ({
  subject,
  lessons,
  completedMap,
  levels,
  onSelectLesson,
  onOpenFrontMatter,
  onOpenMisconceptions,
}) => {
  const [hubMode, setHubMode] = useState<'tb' | 'wb'>('wb');
  const m = META[subject];
  const t = SUBJECT_THEME[subject];
  const tbReadyCount = lessons.filter((l) => !!getTextbookLesson(l.id)).length;
  const totalSteps = lessons.reduce((acc, l) => acc + l.steps.length, 0);
  const doneSteps = lessons.reduce(
    (acc, l) => acc + l.steps.filter((s) => completedMap[`${l.id}:${s.id}`]).length,
    0,
  );
  const pct = totalSteps > 0 ? Math.round((doneSteps / totalSteps) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Subject Hero Header */}
      <section className={`rounded-[24px] p-5 ${m.heroClass}`}>
        <div className="flex items-center gap-3.5">
          <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl ${m.iconBg}`}>
            {m.emoji}
          </span>
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-extrabold leading-tight">{m.title}</h2>
            <p className={`text-xs font-medium mt-0.5 ${m.subtextColor}`}>{m.subtitle}</p>
            <div className="mt-2.5 flex items-center gap-2">
              <div className={`h-2 flex-1 overflow-hidden rounded-full ${m.trackBg}`}>
                <div
                  className={`h-full rounded-full transition-all ${m.fillBg}`}
                  style={{width: `${pct}%`}}
                />
              </div>
              <span className={`rounded-xl px-2.5 py-0.5 text-xs font-extrabold whitespace-nowrap tabular-nums ${m.starPill}`}>
                {doneSteps}/{totalSteps} ⭐
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Textbook / Workbook Mode Switcher */}
      <div
        role="tablist"
        aria-label="పుస్తక విభాగం"
        className={`grid grid-cols-2 gap-1.5 rounded-2xl border p-1.5 ${t.switcherTray}`}
      >
        <button
          type="button"
          role="tab"
          aria-selected={hubMode === 'tb'}
          onClick={() => setHubMode('tb')}
          className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
            hubMode === 'tb' ? t.tabActive : t.tabInactive
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0" />
          <span>పాఠ్యపుస్తకం (TB{tbReadyCount > 0 ? ` · ${tbReadyCount}` : ''})</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={hubMode === 'wb'}
          onClick={() => setHubMode('wb')}
          className={`flex items-center justify-center gap-2 rounded-xl py-2.5 px-3 text-xs sm:text-sm font-extrabold transition cursor-pointer whitespace-nowrap ${
            hubMode === 'wb' ? t.tabActive : t.tabInactive
          }`}
        >
          <PencilLine className="h-4 w-4 shrink-0" />
          <span>వర్క్‌బుక్ (WB · {lessons.length})</span>
        </button>
      </div>

      {/* Telugu Front & Back Matter quick buttons */}
      {subject === 'telugu' && onOpenFrontMatter && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            {id: 'cover', emoji: '📘', label: 'ముఖచిత్రం'},
            {id: 'index', emoji: '🗂️', label: 'విషయసూచిక'},
            {id: 'telugu-talli', emoji: '🪔', label: 'మా తెలుగు తల్లి'},
            {id: 'songs', emoji: '🇮🇳', label: 'గీతాలు, ప్రతిజ్ఞ'},
            {id: 'padyalu', emoji: '🎶', label: 'పద్యరత్నాలు'},
            {id: 'sookthulu', emoji: '🌟', label: 'సూక్తులు & అంకెలు'},
            {id: 'gunintalu', emoji: '🔤', label: 'గుణింతాల పట్టిక'},
            {id: 'mindmap-te', emoji: '🧠', label: 'భావనాపటం'},
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenFrontMatter(item.id)}
              className={`flex flex-col items-center justify-center gap-1 rounded-2xl border bg-white px-2 py-2.5 text-center text-xs font-extrabold transition cursor-pointer ${m.quickBtn}`}
            >
              <span className="text-lg">{item.emoji}</span>
              <span className="leading-tight whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* English Blossoms Front & Back Matter quick buttons */}
      {subject === 'english' && onOpenFrontMatter && (
        <div className="grid grid-cols-3 gap-2">
          {[
            {id: 'en-index', emoji: '📑', label: 'Contents'},
            {id: 'en-nipun', emoji: '🎯', label: 'NIPUN & NEP'},
            {id: 'en-mindmap', emoji: '🧠', label: 'Mind Map'},
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenFrontMatter(item.id)}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-1.5 rounded-2xl border bg-white px-2 py-2.5 text-[11px] sm:text-xs font-extrabold transition cursor-pointer ${m.quickBtn}`}
            >
              <span className="text-base">{item.emoji}</span>
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Maths Magic Front/Back Matter quick buttons */}
      {subject === 'maths' && onOpenFrontMatter && (
        <div className="grid grid-cols-3 gap-2">
          {[
            {id: 'ma-index', emoji: '📑', label: 'Contents'},
            {id: 'ma-nipun', emoji: '🎯', label: 'NIPUN & NEP'},
            {id: 'ma-mindmap', emoji: '🧠', label: 'Mind Map'},
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onOpenFrontMatter(item.id)}
              className={`flex items-center justify-center gap-2 rounded-2xl border bg-white px-3 py-2.5 text-xs font-extrabold transition cursor-pointer ${m.quickBtn}`}
            >
              <span className="text-base">{item.emoji}</span>
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Misconceptions Button */}
      <button
        type="button"
        onClick={() => onOpenMisconceptions(subject)}
        className="w-full flex items-center justify-between gap-3 rounded-2xl border-2 border-[#f2c6d5] bg-[#fff5f8] px-4 py-3 text-left text-sm font-extrabold text-[#c42a60] hover:bg-[#ffe8f0] transition cursor-pointer"
      >
        <span>💡 అపోహల పోస్టర్లు ({m.posterCount} Misconception Posters)</span>
        <span className="rounded-lg bg-white px-2 py-0.5 text-xs border border-[#f2c6d5] whitespace-nowrap shrink-0">
          తెరవండి →
        </span>
      </button>

      {/* 2-Column Lesson Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {lessons.map((lesson) => {
          const tbLesson = getTextbookLesson(lesson.id);
          const tbTotal = tbLesson ? getTextbookStepCount(lesson.id) : 0;
          const tbDone = tbLesson
            ? tbLesson.steps.filter((s) => s.card.type !== 'continued' && completedMap[`tb:${lesson.id}:${s.id}`]).length
            : 0;
          const lDone = lesson.steps.filter((s) => completedMap[`${lesson.id}:${s.id}`]).length;
          const lTotal = lesson.steps.length;
          const isComplete = hubMode === 'tb' ? tbTotal > 0 && tbDone >= tbTotal : lDone >= lTotal && lTotal > 0;
          const level = levels[lesson.id];
          const openMode: 'tb' | 'wb' = hubMode === 'tb' && tbLesson ? 'tb' : 'wb';

          return (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onSelectLesson(lesson, openMode)}
              className={`group text-left flex flex-col justify-between rounded-[22px] border-2 p-4 hover:-translate-y-0.5 transition cursor-pointer ${t.cardClass}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] font-bold">
                  <span className={t.cardMetaText}>
                    {lesson.number} · {lesson.focusBadge}
                  </span>
                  <span className="text-[#5a7568] whitespace-nowrap">{lesson.month}</span>
                </div>
                <h3 className={`mt-1.5 text-lg font-extrabold text-[#17302b] leading-snug ${t.cardTitleHover}`}>
                  {lesson.title}
                </h3>
                <p className="mt-0.5 text-xs text-[#4f6a5c] line-clamp-2">
                  {hubMode === 'tb' && tbLesson ? tbLesson.subtitle : lesson.subtitle}
                </p>
              </div>

              <div className={`mt-3 flex items-center justify-between gap-2 pt-2.5 border-t text-[11px] font-extrabold ${t.cardDivider}`}>
                <span className={t.cardFootText}>
                  {tbLesson
                    ? tbLesson.partStatus === 'partial'
                      ? 'TB పార్ట్ 1 · WB సిద్ధం'
                      : 'TB & WB సిద్ధం'
                    : 'WB సిద్ధం · TB త్వరలో'}
                </span>
                <div className="flex items-center gap-1.5 text-xs tabular-nums whitespace-nowrap">
                  {level && <span title={level}>{LEVEL_EMOJI[level]}</span>}
                  {hubMode === 'tb' && tbLesson ? (
                    <span className={isComplete ? 'text-[#1b7a45]' : t.cardMetaText}>
                      {tbDone}/{tbTotal} 📘
                    </span>
                  ) : (
                    <span className={isComplete ? 'text-[#1b7a45]' : 'text-[#876200]'}>
                      {lDone}/{lTotal} {isComplete ? '✅' : '⭐'}
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
};


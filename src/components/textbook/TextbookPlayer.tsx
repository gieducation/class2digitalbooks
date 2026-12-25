import {ChevronRight, PencilLine} from 'lucide-react';
import React, {useEffect, useState} from 'react';
import {playChime, stopSpeech} from '../../lib/audio';
import {SUBJECT_THEME} from '../../lib/subjectTheme';
import type {TextbookLesson} from '../../types/textbook';
import {LetterGridCard, PictureWordsCard, WordBankCard, WriteCreateCard} from './TbPracticeCards';
import {ListenStoryCard, ReadCircleCard, RhymeCard} from './TbReadingCards';
import {ContinuedCard, DomainMapCard, TbCheckCard} from './TbReviewCards';

interface TextbookPlayerProps {
  lesson: TextbookLesson;
  completedMap: Record<string, boolean>;
  onMarkStepDone: (stepKey: string) => void;
  onSwitchToWorkbook: () => void;
  onToast: (msg: string) => void;
}

export const TextbookPlayer: React.FC<TextbookPlayerProps> = ({
  lesson,
  completedMap,
  onMarkStepDone,
  onSwitchToWorkbook,
  onToast,
}) => {
  const [stepIdx, setStepIdx] = useState(0);
  const t = SUBJECT_THEME[lesson.subject];

  useEffect(() => {
    stopSpeech();
  }, [stepIdx, lesson.id]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  const step = lesson.steps[stepIdx] ?? lesson.steps[0];
  const stepKey = `tb:${lesson.id}:${step.id}`;
  const isDone = !!completedMap[stepKey];

  const completeCurrent = () => {
    onMarkStepDone(stepKey);
    playChime('star');
    onToast(lesson.lang === 'te-IN' ? 'శభాష్! ⭐ నక్షత్రం గెలిచావు!' : 'Great job! ⭐ Star earned!');
  };

  const goNext = () => {
    if (stepIdx < lesson.steps.length - 1) {
      setStepIdx((i) => i + 1);
      window.scrollTo({top: 0, behavior: 'smooth'});
      playChime('tap');
    } else {
      onSwitchToWorkbook();
    }
  };

  const renderCard = () => {
    const c = step.card;
    switch (c.type) {
      case 'rhyme':
        return (
          <RhymeCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'listen-story':
        return (
          <ListenStoryCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'read-circle':
        return (
          <ReadCircleCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'letter-grid':
        return (
          <LetterGridCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'picture-words':
        return (
          <PictureWordsCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'word-bank':
        return (
          <WordBankCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'write-create':
        return (
          <WriteCreateCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'tb-check':
        return (
          <TbCheckCard
            card={c}
            lang={lesson.lang}
            isDone={isDone}
            onComplete={completeCurrent}
            onToast={onToast}
          />
        );
      case 'domain-map':
        return <DomainMapCard card={c} isDone={isDone} onComplete={completeCurrent} />;
      case 'continued':
        return <ContinuedCard card={c} onGoWorkbook={onSwitchToWorkbook} />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {/* Horizontal TB Section Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {lesson.steps.map((s, i) => {
          const active = i === stepIdx;
          const done = !!completedMap[`tb:${lesson.id}:${s.id}`];
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => {
                setStepIdx(i);
                playChime('tap');
              }}
              className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-extrabold transition whitespace-nowrap cursor-pointer ${
                active ? t.pillActive : done ? t.pillDone : t.pillIdle
              }`}
            >
              <span>{done ? '⭐' : s.emoji}</span>
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* Storybook Card Frame */}
      <section className={`rounded-[24px] border-2 p-4 sm:p-5 ${t.frameClass}`}>
        {renderCard()}

        <div className={`mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 ${t.frameDivider}`}>
          <span className="text-xs font-bold text-[#4f6a5c] tabular-nums">
            {stepIdx + 1} / {lesson.steps.length} {lesson.partStatus === 'partial' ? `· ${lesson.pages}` : ''}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSwitchToWorkbook}
              className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-extrabold cursor-pointer whitespace-nowrap ${t.softBtn} ${t.softBtnHover}`}
            >
              <PencilLine className="h-3.5 w-3.5" />
              <span>వర్క్‌బుక్</span>
            </button>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1 rounded-xl bg-[#ffc83d] px-4 py-2 text-sm font-extrabold text-[#3c2a00] shadow-[0_3px_0_#d19a11] active:translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              <span>
                {stepIdx < lesson.steps.length - 1 ? 'తర్వాతి పుట' : 'వర్క్‌బుక్ ఆడదాం'}
              </span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

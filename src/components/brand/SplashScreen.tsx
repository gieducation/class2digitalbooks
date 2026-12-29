import React from 'react';
import {useDailyPerson, PersonalityPortrait} from '../../features/personality/PersonalityFeature';
import {BRAND} from '../../lib/brand';

interface SplashScreenProps {
  onDismiss: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({onDismiss}) => {
  const {person} = useDailyPerson();
  return (
    <div
      onClick={onDismiss}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onDismiss();
      }}
      className="fixed inset-0 z-50 h-[100dvh] w-full overflow-y-auto overflow-x-hidden bg-gradient-to-b from-white via-[#eef8f1] to-[#d6eddd] cursor-pointer select-none transition-opacity duration-500"
    >
      <div className="mx-auto flex min-h-full w-full max-w-[440px] flex-col items-center justify-center px-5 py-6 text-center md:max-w-[820px] md:flex-row md:gap-8 lg:max-w-[900px] lg:gap-12">
        {/* LEFT portion: Daily Inspiring Personality */}
        <div className="order-2 mt-3 flex w-full flex-col items-center justify-center text-center md:order-1 md:mt-0 md:w-[44%] md:shrink-0">
          <PersonalityPortrait
            filename={person.filename}
            name={person.nameEn}
            className="mx-auto h-auto w-auto max-h-[32dvh] max-w-full rounded-3xl bg-white/60 object-contain p-2 drop-shadow-md sm:max-h-[36dvh] md:max-h-[min(54dvh,360px)]"
          />
          <div className="mt-2.5 max-w-[340px] shrink-0 text-center">
            <p className="text-xs font-bold text-[#1b7a45]">🌟 నేటి మహనీయులు</p>
            <p className="text-lg font-extrabold leading-snug text-[#17302b] sm:text-xl md:text-2xl">
              {person.nameTe}
            </p>
            <p className="text-xs font-semibold text-[#4a6658] md:text-sm">{person.nameEn}</p>
            <p className="mt-1 text-xs font-medium text-[#2d5a43] sm:text-sm">
              {person.lessonTe}
            </p>
          </div>
        </div>

        {/* RIGHT portion: School badge, Title + Suri & Subbu mascots, CTA & Credit */}
        <div className="order-1 flex w-full flex-col items-center justify-center text-center md:order-2 md:flex-1">
          <div className="mb-3 flex max-w-full shrink-0 items-center gap-2.5 rounded-full border border-[#b9dbc4] bg-white/95 px-4 py-1.5 shadow-sm">
            <img
              src={BRAND.logoImg}
              alt="Digital Mana Badi"
              className="h-7 w-7 shrink-0 rounded-lg object-contain sm:h-8 sm:w-8"
            />
            <span className="text-xs font-bold leading-snug text-[#1b7a45] sm:text-sm">
              {BRAND.schoolName}
            </span>
          </div>

          <div className="flex w-full max-w-[440px] shrink-0 items-center justify-center gap-2 sm:gap-3">
            <img
              src={BRAND.suriImg}
              alt="సూరి"
              className="h-14 w-[20%] max-w-[78px] object-contain mix-blend-multiply sm:h-16 md:h-20"
            />
            <h1 className="min-w-0 flex-1 text-2xl font-extrabold leading-tight tracking-tight text-[#1b7a45] sm:text-3xl lg:text-4xl">
              {BRAND.appNameEn}
            </h1>
            <img
              src={BRAND.subbuImg}
              alt="సుబ్బు"
              className="h-14 w-[20%] max-w-[78px] object-contain mix-blend-multiply sm:h-16 md:h-20"
            />
          </div>

          <p className="mt-1.5 shrink-0 text-sm font-semibold text-[#2d5a43] sm:text-base">
            2nd Class · Learn • Play • Grow
          </p>
          <p className="mt-1.5 shrink-0 text-base font-bold text-[#17302b] sm:text-xl">
            {BRAND.tagline}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDismiss();
            }}
            className="mt-5 shrink-0 rounded-2xl bg-[#1b7a45] px-8 py-3 text-base font-bold text-white shadow-[0_4px_0_#135832] transition hover:brightness-105 active:translate-y-0.5 active:shadow-none cursor-pointer sm:px-10 sm:py-3.5 sm:text-lg"
          >
            ప్రారంభించండి →
          </button>

          <div className="mt-5 shrink-0 space-y-0.5 text-center">
            <p className="text-xs font-bold text-[#1b7a45] sm:text-sm">
              A work by Godavari Creative Space
            </p>
            <p className="text-[10px] font-medium leading-[1.35] text-[#3b6a4f] sm:text-[11px]">
              Created solely for student learning support,
              <br />
              no ownership claimed over AP SCERT content.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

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
      className="fixed inset-0 z-50 overflow-y-auto bg-gradient-to-b from-white via-[#eef8f1] to-[#d6eddd] cursor-pointer select-none transition-opacity duration-500"
    >
      <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col items-center justify-center px-4 sm:px-8 lg:px-12 py-4 sm:py-6 lg:py-8 text-center">
        <div className="grid w-full grid-cols-1 lg:grid-cols-2 items-center gap-3 lg:gap-12">
          {/* Left column on PC: Daily Inspiring Personality */}
          <div className="order-2 lg:order-1 flex flex-col items-center justify-center text-center">
            <div className="relative my-1.5 lg:my-2 shrink-0 max-w-[260px] sm:max-w-[300px] lg:max-w-[420px]">
              <PersonalityPortrait
                filename={person.filename}
                name={person.nameEn}
                className="mx-auto h-auto w-auto max-h-[30vh] sm:max-h-[34vh] lg:max-h-[60vh] max-w-full object-contain drop-shadow-lg rounded-3xl bg-white/70 p-2 lg:p-3 border border-[#cde6d5]"
              />
            </div>
            <div className="mt-1 lg:mt-3 max-w-[360px] lg:max-w-[440px] shrink-0 text-center">
              <p className="text-xs lg:text-sm font-bold text-[#1b7a45]">🌟 నేటి మహనీయులు</p>
              <p className="text-lg sm:text-xl lg:text-3xl font-extrabold text-[#17302b] leading-snug">{person.nameTe}</p>
              <p className="text-xs lg:text-sm font-semibold text-[#4a6658]">{person.nameEn}</p>
              <p className="mt-0.5 lg:mt-1.5 text-xs sm:text-sm lg:text-base font-medium text-[#2d5a43]">{person.lessonTe}</p>
            </div>
          </div>

          {/* Right column on PC: School badge, Digital Mana Badi, Mascots, CTA & Credit */}
          <div className="order-1 lg:order-2 flex flex-col items-center justify-center text-center">
            <div className="mb-2 lg:mb-5 flex max-w-full shrink-0 items-center gap-2.5 rounded-full border border-[#b9dbc4] bg-white/95 px-4 py-1.5 lg:px-5 lg:py-2 shadow-sm">
              <img
                src={BRAND.logoImg}
                alt="Digital Mana Badi"
                className="h-7 w-7 sm:h-8 sm:w-8 lg:h-10 lg:w-10 shrink-0 rounded-lg object-contain"
              />
              <span className="text-xs sm:text-sm lg:text-base font-bold text-[#1b7a45] leading-snug">
                {BRAND.schoolName}
              </span>
            </div>

            <div className="hidden lg:flex lg:flex-col lg:items-center">
              <div className="flex w-full max-w-[480px] shrink-0 items-center justify-center gap-4">
                <img src={BRAND.suriImg} alt="సూరి" className="h-24 w-24 object-contain mix-blend-multiply" />
                <h1 className="min-w-0 flex-1 text-4xl font-extrabold tracking-tight text-[#1b7a45] leading-tight">
                  {BRAND.appNameEn}
                </h1>
                <img src={BRAND.subbuImg} alt="సుబ్బు" className="h-24 w-24 object-contain mix-blend-multiply" />
              </div>
              <p className="mt-2 shrink-0 text-lg font-semibold text-[#2d5a43]">
                2nd Class · Learn • Play • Grow
              </p>
              <p className="mt-2 shrink-0 text-2xl font-bold text-[#17302b]">{BRAND.tagline}</p>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onDismiss();
                }}
                className="mt-7 shrink-0 rounded-2xl bg-[#1b7a45] px-10 py-3.5 text-lg font-bold text-white shadow-[0_5px_0_#135832] hover:brightness-105 active:translate-y-0.5 active:shadow-none transition cursor-pointer"
              >
                ప్రారంభించండి →
              </button>
              <div className="mt-6 shrink-0 text-center space-y-1">
                <p className="text-sm font-bold text-[#1b7a45]">
                  A work by Godavari Creative Space
                </p>
                <p className="text-xs font-medium leading-[1.4] text-[#3b6a4f]">
                  Created solely for student learning support,
                  <br />
                  no ownership claimed over AP SCERT content.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile-only bottom branding block (preserves exact mobile order) */}
        <div className="flex flex-col items-center lg:hidden">
          <div className="mt-2 flex w-full max-w-[420px] shrink-0 items-center justify-center gap-2 sm:gap-3">
            <img src={BRAND.suriImg} alt="సూరి" className="h-14 sm:h-16 w-[20%] max-w-[76px] object-contain mix-blend-multiply" />
            <h1 className="min-w-0 flex-1 text-xl sm:text-3xl font-extrabold tracking-tight text-[#1b7a45]">
              {BRAND.appNameEn}
            </h1>
            <img src={BRAND.subbuImg} alt="సుబ్బు" className="h-14 sm:h-16 w-[20%] max-w-[76px] object-contain mix-blend-multiply" />
          </div>
          <p className="mt-0.5 shrink-0 text-sm sm:text-base font-semibold text-[#2d5a43]">
            2nd Class · Learn • Play • Grow
          </p>
          <p className="mt-1 shrink-0 text-base sm:text-lg font-bold text-[#17302b]">{BRAND.tagline}</p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDismiss();
            }}
            className="mt-3.5 sm:mt-4 shrink-0 rounded-2xl bg-[#1b7a45] px-8 py-2.5 sm:py-3 text-base font-bold text-white shadow-[0_4px_0_#135832] active:translate-y-0.5 active:shadow-none transition cursor-pointer"
          >
            ప్రారంభించండి →
          </button>
          <div className="mt-3 shrink-0 text-center space-y-0.5">
            <p className="text-xs font-bold text-[#1b7a45]">
              A work by Godavari Creative Space
            </p>
            <p className="text-[10px] sm:text-[11px] font-medium leading-[1.35] text-[#3b6a4f]">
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

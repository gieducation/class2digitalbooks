import type {SubjectId} from '../types/curriculum';

export interface SubjectTheme {
  heroClass: string;
  iconBg: string;
  subtextColor: string;
  trackBg: string;
  fillBg: string;
  starPill: string;
  badgeBg: string;
  quickBtn: string;
  switcherTray: string;
  tabActive: string;
  tabInactive: string;
  cardClass: string;
  cardTitleHover: string;
  cardDivider: string;
  cardMetaText: string;
  cardFootText: string;
  accentText: string;
  backBtn: string;
  pillActive: string;
  pillDone: string;
  pillIdle: string;
  frameClass: string;
  frameDivider: string;
  softBtn: string;
  softBtnHover: string;
  actionBtn: string;
  chipClass: string;
  tileClass: string;
}

export const SUBJECT_THEME: Record<SubjectId, SubjectTheme> = {
  telugu: {
    heroClass:
      'border-2 border-[#efc58c] bg-gradient-to-r from-[#fff0db] to-[#ffe3bc] text-[#794411] shadow-[0_5px_0_#e6ba7e]',
    iconBg: 'bg-[#fff7eb]',
    subtextColor: 'text-[#794411]/90',
    trackBg: 'bg-[#e9cda8]',
    fillBg: 'bg-[#ffc83d]',
    starPill: 'bg-[#ffc83d] text-[#3c2a00]',
    badgeBg: 'bg-[#fff3dc] text-[#794411]',
    quickBtn: 'border-[#efc58c] text-[#794411] hover:bg-[#fff3e0]',
    switcherTray: 'border-[#f0d5b0] bg-[#fff8ee]',
    tabActive: 'bg-[#ffe3bc] border-2 border-[#e0aa64] text-[#6d3b0b] shadow-sm',
    tabInactive: 'text-[#8a5520] hover:bg-white/80',
    cardClass:
      'border-[#f0d0a3] bg-[#fffaf2] shadow-[0_3px_10px_rgba(202,138,48,0.08)] hover:border-[#dfaa66]',
    cardTitleHover: 'group-hover:text-[#794411]',
    cardDivider: 'border-[#f5e1c6]',
    cardMetaText: 'text-[#8f5516]',
    cardFootText: 'text-[#794411]',
    accentText: 'text-[#8f5516]',
    backBtn: 'border-[#efc58c] bg-white text-[#794411] hover:bg-[#fff3e0]',
    pillActive: 'border-2 border-[#e0aa64] bg-[#ffe3bc] text-[#6d3b0b] shadow-sm',
    pillDone: 'border-2 border-[#f0c787] bg-[#fff4e0] text-[#794411]',
    pillIdle: 'border border-[#f0d5b0] bg-white text-[#794411] hover:bg-[#fff6ea]',
    frameClass: 'border-[#efc58c] bg-[#fffdf9] shadow-[0_3px_14px_rgba(202,138,48,0.08)]',
    frameDivider: 'border-[#f5e1c6]',
    softBtn: 'border-[#efc58c] bg-[#fff3e0] text-[#794411]',
    softBtnHover: 'hover:bg-[#ffe8c5]',
    actionBtn: 'bg-[#ffe3bc] border-2 border-[#e0aa64] text-[#6d3b0b] shadow-[0_4px_0_#d8a15c]',
    chipClass: 'border-[#efc58c] bg-[#fff3e0] text-[#794411]',
    tileClass: 'border-[#f0d5b0] bg-[#fffaf2] hover:border-[#dfaa66] hover:bg-[#fff2de]',
  },
  english: {
    heroClass:
      'border-2 border-[#cbd9e9] bg-gradient-to-r from-white to-[#f0f5fc] text-[#244b83] shadow-[0_4px_0_#c4d3e6]',
    iconBg: 'bg-[#e2ebf8]',
    subtextColor: 'text-[#244b83]/90',
    trackBg: 'bg-[#d8e4f3]',
    fillBg: 'bg-[#4f7fc4]',
    starPill: 'bg-[#e2ebf8] text-[#244b83]',
    badgeBg: 'bg-[#e7f2fc] text-[#244b83]',
    quickBtn: 'border-[#cbd9e9] text-[#244b83] hover:bg-[#eef4fc]',
    switcherTray: 'border-[#cbd9e9] bg-[#f4f8fd]',
    tabActive: 'bg-[#dce9fb] border-2 border-[#a8c4e8] text-[#1e4378] shadow-sm',
    tabInactive: 'text-[#395d8f] hover:bg-white/80',
    cardClass:
      'border-[#cbd9e9] bg-[#f8fbff] shadow-[0_3px_10px_rgba(36,75,131,0.07)] hover:border-[#9eb9dc]',
    cardTitleHover: 'group-hover:text-[#1e4378]',
    cardDivider: 'border-[#e4edf7]',
    cardMetaText: 'text-[#2d5a96]',
    cardFootText: 'text-[#244b83]',
    accentText: 'text-[#244b83]',
    backBtn: 'border-[#cbd9e9] bg-white text-[#244b83] hover:bg-[#eef4fc]',
    pillActive: 'border-2 border-[#a8c4e8] bg-[#dce9fb] text-[#1e4378] shadow-sm',
    pillDone: 'border-2 border-[#b5cde9] bg-[#eef5fe] text-[#244b83]',
    pillIdle: 'border border-[#cbd9e9] bg-white text-[#244b83] hover:bg-[#f0f6fe]',
    frameClass: 'border-[#cbd9e9] bg-[#fcfdff] shadow-[0_3px_14px_rgba(36,75,131,0.08)]',
    frameDivider: 'border-[#e4edf7]',
    softBtn: 'border-[#cbd9e9] bg-[#eef4fc] text-[#244b83]',
    softBtnHover: 'hover:bg-[#dfebfa]',
    actionBtn: 'bg-[#dce9fb] border-2 border-[#9ebde6] text-[#1e4378] shadow-[0_4px_0_#9cb9df]',
    chipClass: 'border-[#cbd9e9] bg-[#eef4fc] text-[#244b83]',
    tileClass: 'border-[#cbd9e9] bg-[#f8fbff] hover:border-[#9eb9dc] hover:bg-[#ebf3fc]',
  },
  maths: {
    heroClass:
      'border-2 border-[#b8d9bf] bg-gradient-to-r from-[#e2f3e4] to-[#d4ebd9] text-[#205d37] shadow-[0_4px_0_#acd0b5]',
    iconBg: 'bg-[#f0f9f1]',
    subtextColor: 'text-[#205d37]/90',
    trackBg: 'bg-[#c5dfcb]',
    fillBg: 'bg-[#2f8550]',
    starPill: 'bg-[#f0f9f1] text-[#205d37]',
    badgeBg: 'bg-[#e6f4ea] text-[#205d37]',
    quickBtn: 'border-[#b8d9bf] text-[#205d37] hover:bg-[#e8f5eb]',
    switcherTray: 'border-[#c3dfc9] bg-[#f0f8f2]',
    tabActive: 'bg-[#d4ebd9] border-2 border-[#94c6a0] text-[#1a4f2e] shadow-sm',
    tabInactive: 'text-[#2f6644] hover:bg-white/80',
    cardClass:
      'border-[#c3dfc9] bg-[#f4fbf5] shadow-[0_3px_10px_rgba(32,93,55,0.07)] hover:border-[#8fc09b]',
    cardTitleHover: 'group-hover:text-[#1a4f2e]',
    cardDivider: 'border-[#ddefe1]',
    cardMetaText: 'text-[#205d37]',
    cardFootText: 'text-[#205d37]',
    accentText: 'text-[#205d37]',
    backBtn: 'border-[#b8d9bf] bg-white text-[#205d37] hover:bg-[#e8f5eb]',
    pillActive: 'border-2 border-[#94c6a0] bg-[#d4ebd9] text-[#1a4f2e] shadow-sm',
    pillDone: 'border-2 border-[#a5d1af] bg-[#eaf6ed] text-[#205d37]',
    pillIdle: 'border border-[#c3dfc9] bg-white text-[#205d37] hover:bg-[#edf7ef]',
    frameClass: 'border-[#b8d9bf] bg-[#fbfefb] shadow-[0_3px_14px_rgba(32,93,55,0.08)]',
    frameDivider: 'border-[#ddefe1]',
    softBtn: 'border-[#b8d9bf] bg-[#e8f5eb] text-[#205d37]',
    softBtnHover: 'hover:bg-[#d7edd9]',
    actionBtn: 'bg-[#d4ebd9] border-2 border-[#8ec39b] text-[#1a4f2e] shadow-[0_4px_0_#92c29d]',
    chipClass: 'border-[#b8d9bf] bg-[#e8f5eb] text-[#205d37]',
    tileClass: 'border-[#c3dfc9] bg-[#f4fbf5] hover:border-[#8fc09b] hover:bg-[#e7f4ea]',
  },
};

import {UnitLesson} from '../../types/curriculum';

export const enU5_2Helpers: UnitLesson = {
  id: 'en-u5-2',
  subject: 'english',
  number: 'Unit 5.2',
  title: 'Our Helpers',
  subtitle: 'Professions, he/she, -er/-man words & gl/sl phonics',
  month: 'January',
  pages: 'pp. 119–127',
  focusBadge: 'he / she · gl, sl',
  lang: 'en-IN',
  steps: [
    {
      id: 'match',
      label: 'Match',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'Match Each Helper With Their Work',
        instruction: 'Match each profession with what they do.',
        pairs: [
          {id: 'p1', left: 'Potter', right: 'Makes pots', leftEmoji: '🏺'},
          {id: 'p2', left: 'Barber', right: 'Trims hair', leftEmoji: '✂️'},
          {id: 'p3', left: 'Cobbler', right: 'Mends shoes', leftEmoji: '👞'},
          {id: 'p4', left: 'Carpenter', right: 'Makes furniture', leftEmoji: '🪑'},
          {id: 'p5', left: 'Tailor', right: 'Stitches clothes', leftEmoji: '🧵'},
          {id: 'p6', left: 'Fisherwoman', right: 'Catches fish', leftEmoji: '🐟'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Our Helpers — Quiz',
        questions: [
          {id: 'q1', prompt: 'Akbar makes pots. _____ is a potter.', emoji: '🏺', options: ['She', 'He', 'They'], correctIndex: 1},
          {id: 'q2', prompt: 'Raju trims hair in a shop. Who is he?', emoji: '✂️', options: ['Potter', 'Barber', 'Carpenter'], correctIndex: 1},
          {id: 'q3', prompt: 'Who mends shoes in the rhyme “Bang and a bang!”?', emoji: '👞', options: ['Cobbler', 'Tailor', 'Washerman'], correctIndex: 0},
          {id: 'q4', prompt: 'Which word starts with the “gl” blend?', emoji: '🌍', options: ['sleep', 'globe', 'slate'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'trace',
      label: 'Trace',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'Trace Helper & Blend Words',
        instruction: 'Trace each word carefully.',
        words: [
          {text: 'cobbler', hint: 'c_bbl_r'},
          {text: 'farmer', hint: 'farm + er'},
          {text: 'glass', hint: 'gl'},
          {text: 'slide', hint: 'sl'},
        ],
      },
    },
  ],
};

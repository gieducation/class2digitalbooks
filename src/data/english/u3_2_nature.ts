import {UnitLesson} from '../../types/curriculum';

export const enU3_2Nature: UnitLesson = {
  id: 'en-u3-2',
  subject: 'english',
  number: 'Unit 3.2',
  title: 'Our Friends in Nature',
  subtitle: "Rani's plant, flowers, colours, plurals & ownership words",
  month: 'November',
  pages: 'pp. 79–89',
  focusBadge: 'These / Those · l, g',
  lang: 'en-IN',
  steps: [
    {
      id: 'color',
      label: 'Colour Rose',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: 'Colour the Rose',
        instruction: 'Colour the rose and say its colour aloud.',
        image: '/images/textbook/english/u3_2/color_outline_rose.jpg',
        dotWords: ['rose', 'plant', 'leaf'],
      },
    },
    {
      id: 'match',
      label: 'Match',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'Ownership & Plural Match',
        instruction: 'Match each pronoun or singular noun with its correct form.',
        pairs: [
          {id: 'p1', left: 'I', right: 'my', leftEmoji: '🙋'},
          {id: 'p2', left: 'He', right: 'his', leftEmoji: '👦'},
          {id: 'p3', left: 'She', right: 'her', leftEmoji: '👧'},
          {id: 'p4', left: 'They', right: 'their', leftEmoji: '👫'},
          {id: 'p5', left: 'pen', right: 'pens', leftEmoji: '🖊️'},
          {id: 'p6', left: 'class', right: 'classes', leftEmoji: '🏫'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Our Friends in Nature — Quiz',
        questions: [
          {id: 'q1', prompt: '“This/That” is used for:', emoji: '👉', options: ['One thing', 'Many things', 'Two persons'], correctIndex: 0},
          {id: 'q2', prompt: 'Which flower is yellow?', emoji: '🌻', options: ['Rose', 'Lily', 'Sunflower'], correctIndex: 2},
          {id: 'q3', prompt: 'You are holding two apples in your hands. What will you say?', emoji: '🍎', options: ['This is an apple.', 'These are apples.', 'Those are apples.'], correctIndex: 1},
          {id: 'q4', prompt: 'Who gave Rani the seed?', emoji: '👴', options: ['Her brother', 'Her grandfather', 'Her friend'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'trace',
      label: 'Trace',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'Trace Nature & Phonics Words',
        instruction: 'Trace each word carefully.',
        words: [
          {text: 'plant', hint: 'p_ _nt'},
          {text: 'leaf', hint: 'l_ _f'},
          {text: 'lion', hint: 'l'},
          {text: 'gate', hint: 'g'},
        ],
      },
    },
  ],
};

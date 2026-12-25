import {UnitLesson} from '../../types/curriculum';

export const enU4_1Festivals: UnitLesson = {
  id: 'en-u4-1',
  subject: 'english',
  number: 'Unit 4.1',
  title: 'Our Festivals',
  subtitle: 'Festivals, 12 months, action words & oo/oi/ou phonics',
  month: 'December',
  pages: 'pp. 90–99',
  focusBadge: 'Months · oo, oi, ou',
  lang: 'en-IN',
  steps: [
    {
      id: 'color',
      label: 'Colour Art',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: 'Colour the Rangoli',
        instruction: 'Colour the Sankranthi rangoli and say the festival name!',
        image: '/images/textbook/english/u4_1/color_rangoli.jpg',
        dotWords: ['Diwali', 'Ramzan', 'Sankranthi'],
      },
    },
    {
      id: 'match',
      label: 'Match',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'Festival & Action Match',
        instruction: 'Match each festival or cue with its best match.',
        pairs: [
          {id: 'p1', left: 'Diwali', right: 'Festival of lights', leftEmoji: '🪔'},
          {id: 'p2', left: 'Christmas', right: '25th December', leftEmoji: '🎄'},
          {id: 'p3', left: 'Sankranthi', right: 'Harvest & kites', leftEmoji: '🪁'},
          {id: 'p4', left: 'Ramzan', right: 'Namaz & kindness', leftEmoji: '🌙'},
          {id: 'p5', left: 'Dussehra', right: 'Vijayadasami', leftEmoji: '✨'},
          {id: 'p6', left: 'Rangoli', right: 'draw', leftEmoji: '🎨'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Our Festivals — Quiz',
        questions: [
          {id: 'q1', prompt: 'Which festival comes on 25th December?', emoji: '🎄', options: ['Diwali', 'Christmas', 'Ramzan'], correctIndex: 1},
          {id: 'q2', prompt: "Which festival is known as the 'Festival of colours'?", emoji: '🎨', options: ['Holi', 'Diwali', 'Christmas'], correctIndex: 0},
          {id: 'q3', prompt: 'Children traditionally fly kites during which festival?', emoji: '🪁', options: ['Diwali', 'Sankranthi', 'Christmas'], correctIndex: 1},
          {id: 'q4', prompt: 'We ______ rangoli on Sankranti.', emoji: '✨', options: ['pray', 'draw', 'sing'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'trace',
      label: 'Trace',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'Trace Festival & Phonic Words',
        instruction: 'Trace each word carefully.',
        words: [
          {text: 'moon', hint: 'oo'},
          {text: 'coin', hint: 'oi'},
          {text: 'group', hint: 'ou'},
          {text: 'January', hint: '1st month'},
        ],
      },
    },
  ],
};

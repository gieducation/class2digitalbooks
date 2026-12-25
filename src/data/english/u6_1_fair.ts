import {UnitLesson} from '../../types/curriculum';

export const enU6_1Fair: UnitLesson = {
  id: 'en-u6-1',
  subject: 'english',
  number: 'Unit 6.1',
  title: 'Our Fair',
  subtitle: 'Fair rides, was/were, alphabetical order & ll/tt/ss phonics',
  month: 'February',
  pages: 'pp. 128–136',
  focusBadge: 'was / were · ll, tt, ss',
  lang: 'en-IN',
  steps: [
    {
      id: 'match',
      label: 'Match',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'Match was/were & Double-Letter Words',
        instruction: 'Match each clue with its best answer.',
        pairs: [
          {id: 'p1', left: 'There ___ a fair', right: 'was', leftEmoji: '🎪'},
          {id: 'p2', left: 'Children ___ buying toys', right: 'were', leftEmoji: '🧒'},
          {id: 'p3', left: 'Ends with -ll', right: 'ball', leftEmoji: '🏐'},
          {id: 'p4', left: 'Has -tt-', right: 'kettle', leftEmoji: '🫖'},
          {id: 'p5', left: 'Ends with -ss', right: 'chess', leftEmoji: '♟️'},
          {id: 'p6', left: 'Animal ride', right: 'camel', leftEmoji: '🐪'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Our Fair — Quiz',
        questions: [
          {id: 'q1', prompt: 'Which animal rides can you choose at the fair?', emoji: '🐪', options: ['Dog and Cat', 'Snake and Rat', 'Camel and Horse'], correctIndex: 2},
          {id: 'q2', prompt: 'What do we say when there are many trees?', emoji: '🌳', options: ['These are tree.', 'These are trees.', 'This are trees.'], correctIndex: 1},
          {id: 'q3', prompt: "Which word ends with the 'ss' sound?", emoji: '♟️', options: ['chess', 'call', 'bitter'], correctIndex: 0},
          {id: 'q4', prompt: 'Alphabetical order of: people, good, children', emoji: '🔤', options: ['good, people, children', 'children, good, people', 'people, good, children'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'trace',
      label: 'Trace',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'Trace Fair & Double-Letter Words',
        instruction: 'Trace each word carefully.',
        words: [
          {text: 'fair', hint: 'Rangapuram'},
          {text: 'bell', hint: 'll'},
          {text: 'letter', hint: 'tt'},
          {text: 'chess', hint: 'ss'},
        ],
      },
    },
  ],
};

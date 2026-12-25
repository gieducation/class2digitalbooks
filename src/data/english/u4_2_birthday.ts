import {UnitLesson} from '../../types/curriculum';

export const enU4_2Birthday: UnitLesson = {
  id: 'en-u4-2',
  subject: 'english',
  number: 'Unit 4.2',
  title: "Ravi's Birthday",
  subtitle: 'Greetings, party objects, joining with “and” & wh/th phonics',
  month: 'December',
  pages: 'pp. 100–107',
  focusBadge: 'and · wh, th',
  lang: 'en-IN',
  steps: [
    {
      id: 'match',
      label: 'Match',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'Birthday & Phonics Match',
        instruction: 'Match each clue with its correct word.',
        pairs: [
          {id: 'p1', left: 'Birthday wish', right: 'Happy birthday!', leftEmoji: '🎂'},
          {id: 'p2', left: 'Joining word', right: 'and', leftEmoji: '🔗'},
          {id: 'p3', left: 'wh sound', right: 'wheel', leftEmoji: '🛞'},
          {id: 'p4', left: 'th sound', right: 'thumb', leftEmoji: '👍'},
          {id: 'p5', left: '3 syllables', right: 'chocolate', leftEmoji: '🍫'},
          {id: 'p6', left: 'Reply to wish', right: 'Thank you!', leftEmoji: '🙏'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: "Ravi's Birthday — Quiz",
        questions: [
          {id: 'q1', prompt: 'Select the correctly spelt word:', emoji: '🕯️', options: ['candel', 'canlde', 'candle'], correctIndex: 2},
          {id: 'q2', prompt: 'David bought a new dress for his birthday. He felt very _______.', emoji: '😊', options: ['sad', 'heavy', 'happy'], correctIndex: 2},
          {id: 'q3', prompt: "Combine: 'He plays cricket. He plays chess.'", emoji: '🏏', options: ['He plays cricket he chess.', 'He plays cricket and chess.', 'He plays cricket or chess.'], correctIndex: 1},
          {id: 'q4', prompt: "Which word starts with the 'th' sound?", emoji: '3️⃣', options: ['three', 'wheel', 'whale'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'trace',
      label: 'Trace',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'Trace Birthday & Phonics Words',
        instruction: 'Trace each word carefully.',
        words: [
          {text: 'candle', hint: 'can + dle'},
          {text: 'whale', hint: 'wh'},
          {text: 'thumb', hint: 'th'},
          {text: 'gift', hint: 'party'},
        ],
      },
    },
  ],
};

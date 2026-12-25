import {UnitLesson} from '../../types/curriculum';

export const enU5_1Village: UnitLesson = {
  id: 'en-u5-1',
  subject: 'english',
  number: 'Unit 5.1',
  title: "My Grandpa's Village",
  subtitle: 'Village places, describing words, opposites & bl/cl/fl phonics',
  month: 'December',
  pages: 'pp. 108–118',
  focusBadge: 'Adjectives · bl, cl, fl',
  lang: 'en-IN',
  steps: [
    {
      id: 'places-match',
      label: 'Opposites',
      emoji: '↔️',
      block: {
        type: 'match',
        title: 'Match Opposite Describing Words',
        instruction: 'Match each adjective with its opposite.',
        pairs: [
          {id: 'p1', left: 'tall', right: 'short', leftEmoji: '🌴'},
          {id: 'p2', left: 'fat', right: 'thin', leftEmoji: '🐈'},
          {id: 'p3', left: 'big', right: 'small', leftEmoji: '🐘'},
          {id: 'p4', left: 'clean', right: 'dirty', leftEmoji: '🧹'},
          {id: 'p5', left: 'happy', right: 'sad', leftEmoji: '😊'},
          {id: 'p6', left: 'hot', right: 'cold', leftEmoji: '☀️'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: "My Grandpa's Village — Quiz",
        questions: [
          {id: 'q1', prompt: 'Keeping our surroundings clean makes them look more _______.', emoji: '✨', options: ['dirty', 'ugly', 'beautiful'], correctIndex: 2},
          {id: 'q2', prompt: 'Your friend has stomach pain. Where should you take him/her?', emoji: '🏥', options: ['Post office', 'Hospital', 'Bank'], correctIndex: 1},
          {id: 'q3', prompt: 'An elephant is a _______ animal.', emoji: '🐘', options: ['small', 'thin', 'big'], correctIndex: 2},
          {id: 'q4', prompt: 'Which word begins with the “fl” blend?', emoji: '🌸', options: ['black', 'clap', 'flower'], correctIndex: 2},
        ],
      },
    },
    {
      id: 'trace',
      label: 'Trace',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'Trace Village & Blend Words',
        instruction: 'Trace each word carefully.',
        words: [
          {text: 'school', hint: 'Sc_ _ol'},
          {text: 'park', hint: 'P_ _k'},
          {text: 'blue', hint: 'bl'},
          {text: 'flag', hint: 'fl'},
        ],
      },
    },
  ],
};

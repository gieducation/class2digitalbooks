import {UnitLesson} from '../../types/curriculum';

export const enU3_1Healthy: UnitLesson = {
  id: 'en-u3-1',
  subject: 'english',
  number: 'Unit 3.1',
  title: 'Healthy Foods & Healthy Habits',
  subtitle: 'Fruits, vegetables, healthy habits, action words & This/That',
  month: 'November',
  pages: 'pp. 67–78',
  focusBadge: 'This / That · v, m, r',
  lang: 'en-IN',
  steps: [
    {
      id: 'sort',
      label: 'Sort',
      emoji: '🥗',
      block: {
        type: 'sort',
        title: 'Fruits & Vegetables Basket',
        instruction: 'Sort each healthy food into Fruits or Vegetables.',
        buckets: [
          {id: 'fruit', label: 'Fruits', hint: '🍎 Sweet & juicy', color: '#e65100'},
          {id: 'veg', label: 'Vegetables', hint: '🥦 Fresh & green', color: '#2e7d32'},
        ],
        items: [
          {id: 'i1', label: 'Mango', emoji: '🥭', bucketId: 'fruit'},
          {id: 'i2', label: 'Tomato', emoji: '🍅', bucketId: 'veg'},
          {id: 'i3', label: 'Guava', emoji: '🍐', bucketId: 'fruit'},
          {id: 'i4', label: 'Carrot', emoji: '🥕', bucketId: 'veg'},
          {id: 'i5', label: 'Orange', emoji: '🍊', bucketId: 'fruit'},
          {id: 'i6', label: 'Brinjal', emoji: '🍆', bucketId: 'veg'},
          {id: 'i7', label: 'Pineapple', emoji: '🍍', bucketId: 'fruit'},
          {id: 'i8', label: 'Peas', emoji: '🫛', bucketId: 'veg'},
        ],
      },
    },
    {
      id: 'match',
      label: 'Match',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'Healthy Habits & This/That',
        instruction: 'Match each habit or prompt with the right action.',
        pairs: [
          {id: 'p1', left: 'Teeth', right: 'Brushing', leftEmoji: '🪥'},
          {id: 'p2', left: 'Face', right: 'Washing', leftEmoji: '🧼'},
          {id: 'p3', left: 'Hair', right: 'Combing', leftEmoji: '🪮'},
          {id: 'p4', left: 'Books', right: 'Reading', leftEmoji: '📖'},
          {id: 'p5', left: 'Near object', right: 'This is...', leftEmoji: '👉'},
          {id: 'p6', left: 'Far object', right: 'That is...', leftEmoji: '🔭'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'Quiz',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'Healthy Foods — Quick Quiz',
        questions: [
          {id: 'q1', prompt: 'Which is a healthy habit?', emoji: '🪥', options: ['Eating junk food', 'Sleeping late', 'Brushing teeth'], correctIndex: 2},
          {id: 'q2', prompt: 'Which of these is a green vegetable?', emoji: '🫛', options: ['Tomato', 'Carrot', 'Peas'], correctIndex: 2},
          {id: 'q3', prompt: 'Choose the healthy lunch box:', emoji: '🍱', options: ['Chips and cool drink', 'Rice, pulses, and vegetables', 'Sweets and chocolates'], correctIndex: 1},
          {id: 'q4', prompt: 'The kite is far away in the sky. ___ is a kite.', emoji: '🪁', options: ['This', 'That', 'These'], correctIndex: 1},
        ],
      },
    },
    {
      id: 'trace',
      label: 'Trace',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'Trace Healthy Words & Phonic Sounds',
        instruction: 'Trace each word neatly with your finger.',
        words: [
          {text: 'mango', hint: 'm'},
          {text: 'van', hint: 'v'},
          {text: 'red', hint: 'r'},
          {text: 'milk', hint: 'm'},
        ],
      },
    },
  ],
};

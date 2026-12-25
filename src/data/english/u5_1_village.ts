import {UnitLesson} from '../../types/curriculum';

export const enU5_1Village: UnitLesson = {
  id: 'en-u5-1',
  subject: 'english',
  number: 'Unit 5.1',
  title: "My Grandpa's Village",
  subtitle: 'Village places intro (continued in TB Part 5)',
  month: 'December',
  pages: 'pp. 108–118',
  focusBadge: 'I like · Opposites',
  lang: 'en-IN',
  steps: [
    {
      id: 'places-match',
      label: 'Village Places',
      emoji: '🏘️',
      block: {
        type: 'match',
        title: 'Places in the Village Picture (p. 108)',
        instruction: 'Match each village place from page 108 with what you find there.',
        pairs: [
          {id: 'p1', left: 'Bus Station', right: 'Buses', leftEmoji: '🚌'},
          {id: 'p2', left: 'Post Office', right: 'Letters', leftEmoji: '📮'},
          {id: 'p3', left: 'Bank', right: 'Money', leftEmoji: '🏦'},
          {id: 'p4', left: 'Market', right: 'Fruits & shops', leftEmoji: '🛍️'},
          {id: 'p5', left: 'School', right: 'Students', leftEmoji: '🏫'},
          {id: 'p6', left: 'Police Station', right: 'Safety', leftEmoji: '👮'},
        ],
      },
    },
  ],
};

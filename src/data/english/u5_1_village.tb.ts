import type {TextbookLesson} from '../../types/textbook';

export const enU5_1VillageTb: TextbookLesson = {
  id: 'en-u5-1',
  subject: 'english',
  number: 'Unit 5.1',
  title: "My Grandpa's Village",
  subtitle: 'Blossoms-2 · Our Community and People (p. 108 — continued in TB Part 5)',
  pages: 'p. 108 (cont.)',
  focusBadge: 'I like · Opposites',
  lang: 'en-IN',
  partStatus: 'partial',
  continuedInPart: 'TB Part 5',
  steps: [
    {
      id: 'interact',
      label: 'Interact',
      emoji: '🗣️',
      card: {
        type: 'listen-story',
        title: "Let us Interact — My Grandpa's Village (p. 108)",
        prompts: [
          '1. What do you see in the picture?',
          '2. Name the places you see here (Bus Station, Post Office, Bank, Market, Grama Sachivalayam, School, Police Station).',
          '3. Have you ever visited a railway station?',
        ],
        image: '/images/textbook/english/u5_1/interact_village.jpg',
        imageAlt: 'Children pointing out village places including Bus Station, Post Office, Bank, Market, Grama Sachivalayam, School, and Police Station',
        story: [
          'Learning Outcomes:',
          '• Identify key words and places from the picture. (C.G.-11)',
          '• Read the story, identify characters, events and places. (C.G.-9)',
          '• Answer questions about their village and places. (C.G.-9)',
          '• Express preferences using “I like...” (C.G.-9)',
          '• Understand opposite words. (C.G.-11)',
          '• Read and practise words by dividing them into syllables. (C.G.-11)',
          '• Practise words that begin with the same sound/phoneme. (C.G.-11)',
        ],
      },
    },
    {
      id: 'continued',
      label: 'Continued',
      emoji: '⏭️',
      card: {
        type: 'continued',
        nextPartLabel: 'TB Part 5',
        pendingPages: 'pp. 109–118',
        note: "The rest of Unit 5.1 (My Grandpa's Village story, opposites, syllable drill, phonics, practice check, and domain map) continues in TB Part 5.",
      },
    },
  ],
};

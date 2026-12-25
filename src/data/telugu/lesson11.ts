import {UnitLesson} from '../../types/curriculum';

export const lesson11: UnitLesson = {
  id: 'te-l11',
  subject: 'telugu',
  number: 'పాఠం 11',
  title: 'అద్దాల బస్సు',
  subtitle: '‘ద, స’ ఒత్తు పదాలతో ఆటలు మరియు అభ్యాసం',
  month: 'నవంబరు',
  pages: 'పుటలు 13–18',
  focusBadge: 'ద, స (ద్ద, స్స)',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: 'బస్సుకు రంగులు వేయండి',
        instruction: 'చుక్కలను కలుపుతూ బస్సుకు రంగులు వేయండి. “అద్దాల బస్సు” పదాన్ని గట్టిగా పలకండి.',
        image: '/images/textbook/telugu/l11/color_outline_bus.jpg',
        dotWords: ['ద్ద', 'స్స', 'బస్సు'],
      },
    },
    {
      id: 'sort',
      label: 'వేరు చేద్దాం',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: '‘ద’ ఒత్తు, ‘స’ ఒత్తు పదాలను వేరు చేయండి',
        instruction: 'ప్రతి పదాన్ని సరైన బుట్టలో (ద్ద లేదా స్స) ఉంచండి.',
        buckets: [
          {id: 'dda', label: 'ద ఒత్తు (ద్ద)', hint: 'ద్ద, ద్ది, ద్దు ఉన్నవి'},
          {id: 'ssa', label: 'స ఒత్తు (స్స)', hint: 'స్స, స్సి, స్సు ఉన్నవి'},
        ],
        items: [
          {id: '1', label: 'అద్దం', bucketId: 'dda', emoji: '🪞'},
          {id: '2', label: 'బస్సు', bucketId: 'ssa', emoji: '🚌'},
          {id: '3', label: 'ఎద్దు', bucketId: 'dda', emoji: '🐂'},
          {id: '4', label: 'సరస్సు', bucketId: 'ssa', emoji: '🏞️'},
          {id: '5', label: 'గద్ద', bucketId: 'dda', emoji: '🦅'},
          {id: '6', label: 'లస్సీ', bucketId: 'ssa', emoji: '🥤'},
        ],
      },
    },
    {
      id: 'match',
      label: 'జతపరుద్దాం',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'సరైన జతలను ఎంచుకోండి',
        instruction: 'ఎడమ వైపు పదాన్ని కుడి వైపు సరైన పదంతో జతచేయండి.',
        pairs: [
          {id: 'p1', left: 'ముని ...', right: 'తపస్సు', leftEmoji: '🧘'},
          {id: 'p2', left: 'శివ ...', right: 'ధనుస్సు', leftEmoji: '🏹'},
          {id: 'p3', left: 'గోరు ...', right: 'ముద్ద', leftEmoji: '🍚'},
          {id: 'p4', left: 'చల్లని ...', right: 'లస్సీ', leftEmoji: '🥤'},
          {id: 'p5', left: 'పొందూరు ...', right: 'ఖద్దరు', leftEmoji: '🧵'},
          {id: 'p6', left: 'అద్దాల ...', right: 'బస్సు', leftEmoji: '🚌'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'అద్దాల బస్సు — ‘ద, స’ ఒత్తు క్విజ్',
        questions: [
          {
            id: 'q1',
            prompt: 'అ__ల బ__ — ఖాళీలలో సరైన అక్షరాలు ఏవి?',
            emoji: '🚌',
            options: ['స్సు, ద్ద', 'ద్ద, స్సు', 'ద్దా, స్సు'],
            correctIndex: 2,
          },
          {
            id: 'q2',
            prompt: 'పొలం దున్నటానికి ఉపయోగించే జంతువు ఏది?',
            emoji: '🐂',
            options: ['జింక', 'ఎద్దు', 'పులి'],
            correctIndex: 1,
          },
          {
            id: 'q3',
            prompt: 'పాప దేనిలో ముఖం చూసుకుంది?',
            emoji: '🪞',
            options: ['అద్దం', 'బస్సు', 'సరస్సు'],
            correctIndex: 0,
          },
          {
            id: 'q4',
            prompt: 'విస్సు బస్సులో ఏమి తాగాడు?',
            emoji: '🥤',
            options: ['లస్సీ', 'నీరు', 'పాలు'],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'trace',
      label: 'దిద్దాం రాద్దాం',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'ఒత్తు పదాలను అందంగా దిద్దండి',
        instruction: 'చుక్కలపై వేలితో దిద్ది సాధన చేయండి.',
        words: [
          {text: 'అద్దం', hint: 'ద ఒత్తు'},
          {text: 'బస్సు', hint: 'స ఒత్తు'},
          {text: 'ఎద్దు', hint: 'ద్దు'},
          {text: 'లస్సీ', hint: 'స్సీ'},
        ],
      },
    },
  ],
};

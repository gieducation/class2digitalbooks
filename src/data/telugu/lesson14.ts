import {UnitLesson} from '../../types/curriculum';

export const lesson14: UnitLesson = {
  id: 'te-l14',
  subject: 'telugu',
  number: 'పాఠం 14',
  title: 'అమ్మమ్మగారిల్లు',
  subtitle: '‘మ, త’ ఒత్తు పదాలతో ఆటలు మరియు అభ్యాసం',
  month: 'జనవరి',
  pages: 'పుటలు 31–36',
  focusBadge: 'మ, త (మ్మ, త్త)',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: 'బత్తాయికి రంగులు వేయండి',
        instruction: 'చిత్రంలోని బత్తాయికి రంగులు నింపండి. “అమ్మమ్మ”, “బత్తాయి” పదాలను గట్టిగా పలకండి.',
        image: '/images/textbook/telugu/l14/color_outline_mosambi.jpg',
        dotWords: ['మ్మ', 'త్త', 'బొమ్మ'],
      },
    },
    {
      id: 'sort',
      label: 'వేరు చేద్దాం',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: '‘మ’ ఒత్తు, ‘త’ ఒత్తు పదాలను వేరు చేయండి',
        instruction: 'ప్రతి పదాన్ని సరైన బుట్టలో (మ్మ లేదా త్త) ఉంచండి.',
        buckets: [
          {id: 'mma', label: 'మ ఒత్తు (మ్మ)', hint: 'మ్మ, మ్మి, మ్ము ఉన్నవి'},
          {id: 'ttha', label: 'త ఒత్తు (త్త)', hint: 'త్త, త్తి, త్తు ఉన్నవి'},
        ],
        items: [
          {id: '1', label: 'దానిమ్మ', bucketId: 'mma', emoji: '🍎'},
          {id: '2', label: 'నత్త', bucketId: 'ttha', emoji: '🐌'},
          {id: '3', label: 'నిమ్మకాయ', bucketId: 'mma', emoji: '🍋'},
          {id: '4', label: 'సుత్తి', bucketId: 'ttha', emoji: '🔨'},
          {id: '5', label: 'బొమ్మ', bucketId: 'mma', emoji: '🧸'},
          {id: '6', label: 'కత్తెర', bucketId: 'ttha', emoji: '✂️'},
        ],
      },
    },
    {
      id: 'match',
      label: 'జతపరుద్దాం',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'బంధుత్వాలను జతపరుద్దాం',
        instruction: 'ఎడమ వైపు బంధుత్వాన్ని కుడి వైపు సరైన పిలుపుతో జతచేయండి.',
        pairs: [
          {id: 'p1', left: 'అమ్మకు అమ్మ', right: 'అమ్మమ్మ', leftEmoji: '👵'},
          {id: 'p2', left: 'నాన్నకు అమ్మ', right: 'నాన్నమ్మ', leftEmoji: '🧓'},
          {id: 'p3', left: 'అమ్మకు తమ్ముడు', right: 'మామయ్య', leftEmoji: '👨'},
          {id: 'p4', left: 'నాన్నకు అక్క', right: 'మేనత్త', leftEmoji: '👩'},
          {id: 'p5', left: 'నాన్నకు నాన్న', right: 'తాతయ్య', leftEmoji: '👴'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'అమ్మమ్మగారిల్లు — ‘మ, త’ ఒత్తు క్విజ్',
        questions: [
          {id: 'q1', prompt: '‘త’ ఒత్తు, ‘మ’ ఒత్తు రెండూ ఉన్న పదం?', emoji: '🧸', options: ['తుమ్మెద', 'కత్తెర', 'పుత్తడి బొమ్మ'], correctIndex: 2},
          {id: 'q2', prompt: 'అమ్ము, చిన్నూలకు కథలు ఎవరు చెప్పారు?', emoji: '👵', options: ['అమ్మ', 'అమ్మమ్మ', 'నానమ్మ'], correctIndex: 1},
          {id: 'q3', prompt: 'అమ్మ పిల్లల కోసం ఏమి చేసింది?', emoji: '🍲', options: ['అప్పడాలు', 'బజ్జీలు', 'పకోడీలు'], correctIndex: 2},
          {id: 'q4', prompt: '‘ది మ్మి తొ’ అక్షరాలు సరిచేస్తే?', emoji: '9️⃣', options: ['తొమ్మిది', 'నెమ్మది', 'బత్తాయి'], correctIndex: 0},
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
          {text: 'అమ్మ', hint: 'మ ఒత్తు'},
          {text: 'అత్త', hint: 'త ఒత్తు'},
          {text: 'బొమ్మ', hint: 'మ్మ'},
          {text: 'కత్తెర', hint: 'త్తె'},
        ],
      },
    },
  ],
};

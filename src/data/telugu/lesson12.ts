import {UnitLesson} from '../../types/curriculum';

export const lesson12: UnitLesson = {
  id: 'te-l12',
  subject: 'telugu',
  number: 'పాఠం 12',
  title: 'కొయ్యగుర్రం',
  subtitle: '‘య, ర’ ఒత్తు పదాలతో ఆటలు మరియు అభ్యాసం',
  month: 'డిసెంబరు',
  pages: 'పుటలు 19–24',
  focusBadge: 'య, ర (య్య, ర్ర)',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: 'కొయ్యగుర్రానికి రంగులు వేయండి',
        instruction: 'చిత్రంలోని కొయ్యగుర్రానికి రంగులు నింపండి. “కొయ్యగుర్రం” పదాన్ని గట్టిగా పలకండి.',
        image: '/images/textbook/telugu/l12/color_outline_horse.jpg',
        dotWords: ['య్య', 'ర్ర', 'గుర్రం'],
      },
    },
    {
      id: 'sort',
      label: 'వేరు చేద్దాం',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: '‘య’ ఒత్తు, ‘ర’ ఒత్తు పదాలను వేరు చేయండి',
        instruction: 'ప్రతి పదాన్ని సరైన బుట్టలో (య్య లేదా ర్ర) ఉంచండి.',
        buckets: [
          {id: 'yya', label: 'య ఒత్తు (య్య)', hint: 'య్య, య్యి, య్యా ఉన్నవి'},
          {id: 'rra', label: 'ర ఒత్తు (ర్ర)', hint: 'ర్ర, ర్రి, ర్రె ఉన్నవి'},
        ],
        items: [
          {id: '1', label: 'రొయ్య', bucketId: 'yya', emoji: '🦐'},
          {id: '2', label: 'గొర్రె', bucketId: 'rra', emoji: '🐑'},
          {id: '3', label: 'ఉయ్యాల', bucketId: 'yya', emoji: '🪀'},
          {id: '4', label: 'జెర్రి', bucketId: 'rra', emoji: '🐛'},
          {id: '5', label: 'చెయ్యి', bucketId: 'yya', emoji: '✋'},
          {id: '6', label: 'బర్రె', bucketId: 'rra', emoji: '🐃'},
        ],
      },
    },
    {
      id: 'match',
      label: 'జతపరుద్దాం',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'ఏకవచనం – బహువచనం జతపరుద్దాం',
        instruction: 'ఎడమ వైపు ఏకవచనాన్ని కుడి వైపు బహువచనంతో జతచేయండి.',
        pairs: [
          {id: 'p1', left: 'రొయ్య', right: 'రొయ్యలు', leftEmoji: '🦐'},
          {id: 'p2', left: 'బర్రె', right: 'బర్రెలు', leftEmoji: '🐃'},
          {id: 'p3', left: 'గుర్రం', right: 'గుర్రాలు', leftEmoji: '🐎'},
          {id: 'p4', left: 'గొర్రె', right: 'గొర్రెలు', leftEmoji: '🐑'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'కొయ్యగుర్రం — ‘య, ర’ ఒత్తు క్విజ్',
        questions: [
          {id: 'q1', prompt: 'చెర్రీ వాళ్ళ గ్రామం పేరు ఏమిటి?', emoji: '🏡', options: ['బయ్యారం', 'ఉయ్యూరు', 'కొయ్యూరు'], correctIndex: 1},
          {id: 'q2', prompt: 'బొమ్మల దుకాణంలో గుర్రంబొమ్మ దేనితో చేశారు?', emoji: '🐴', options: ['కొయ్య', 'ప్లాస్టిక్', 'మట్టి'], correctIndex: 0},
          {id: 'q3', prompt: '‘య్య’ ఒత్తు ఉన్న పదం ఏది?', emoji: '🦐', options: ['రాయ మీసం', 'రొయ్య మీసం', 'కర్ర'], correctIndex: 1},
          {id: 'q4', prompt: '‘ట్ట పి ర్రు బు’ అక్షరాలు సరిచేస్తే?', emoji: '🐦', options: ['బుర్రపిట్ట', 'పెయ్యదూడ', 'చిర్రుబుర్రు'], correctIndex: 0},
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
          {text: 'చెయ్యి', hint: 'య ఒత్తు'},
          {text: 'గుర్రం', hint: 'ర ఒత్తు'},
          {text: 'రొయ్య', hint: 'య్య'},
          {text: 'గొర్రె', hint: 'ర్రె'},
        ],
      },
    },
  ],
};

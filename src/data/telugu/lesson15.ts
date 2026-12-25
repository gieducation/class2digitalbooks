import {UnitLesson} from '../../types/curriculum';

export const lesson15: UnitLesson = {
  id: 'te-l15',
  subject: 'telugu',
  number: 'పాఠం 15',
  title: 'పాపనవ్వు',
  subtitle: '‘ల, వ’ ఒత్తు పదాలతో ఆటలు మరియు అభ్యాసం',
  month: 'జనవరి',
  pages: 'పుటలు 37–42',
  focusBadge: 'ల, వ (ల్ల, వ్వ)',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: 'పాప చిత్రానికి రంగులు వేయండి',
        instruction: 'చిత్రంలోని నవ్వుతున్న పాపకు రంగులు నింపండి. “పాపనవ్వు”, “పిల్లి” పదాలను గట్టిగా పలకండి.',
        image: '/images/textbook/telugu/l15/color_outline_baby.jpg',
        dotWords: ['ల్ల', 'వ్వ', 'పిల్లి'],
      },
    },
    {
      id: 'sort',
      label: 'వేరు చేద్దాం',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: '‘ల’ ఒత్తు, ‘వ’ ఒత్తు పదాలను వేరు చేయండి',
        instruction: 'ప్రతి పదాన్ని సరైన బుట్టలో (ల్ల లేదా వ్వ) ఉంచండి.',
        buckets: [
          {id: 'lla', label: 'ల ఒత్తు (ల్ల)', hint: 'ల్ల, ల్లి, ల్లు ఉన్నవి'},
          {id: 'vva', label: 'వ ఒత్తు (వ్వ)', hint: 'వ్వ, వ్వి, వ్వు ఉన్నవి'},
        ],
        items: [
          {id: '1', label: 'పిల్లి', bucketId: 'lla', emoji: '🐱'},
          {id: '2', label: 'గవ్వలు', bucketId: 'vva', emoji: '🐚'},
          {id: '3', label: 'బల్లి', bucketId: 'lla', emoji: '🦎'},
          {id: '4', label: 'కొవ్వొత్తి', bucketId: 'vva', emoji: '🕯️'},
          {id: '5', label: 'ఇల్లు', bucketId: 'lla', emoji: '🏠'},
          {id: '6', label: 'మువ్వలు', bucketId: 'vva', emoji: '🔔'},
        ],
      },
    },
    {
      id: 'match',
      label: 'జతపరుద్దాం',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'పొడుపు ప్రశ్నలు జతపరుద్దాం',
        instruction: 'ఎడమ వైపు అర్థాన్ని కుడి వైపు సరైన పదంతో జతచేయండి.',
        pairs: [
          {id: 'p1', left: 'జడలో పెట్టుకునేది', right: 'మల్లెపువ్వు', leftEmoji: '🌼'},
          {id: 'p2', left: 'గోడ మీద పాకేది', right: 'బల్లి', leftEmoji: '🦎'},
          {id: 'p3', left: 'కూర వండటానికి వాడేది', right: 'ఉల్లి', leftEmoji: '🧅'},
          {id: 'p4', left: 'వెలుగునిచ్చేది', right: 'కొవ్వొత్తి', leftEmoji: '🕯️'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'పాపనవ్వు — ‘ల, వ’ ఒత్తు క్విజ్',
        questions: [
          {id: 'q1', prompt: '‘వ’ ఒత్తు, ‘ల’ ఒత్తు రెండూ ఉన్న పదం?', emoji: '🌼', options: ['రవ్వలడ్డు', 'చల్లని గాలి', 'మల్లెపువ్వు'], correctIndex: 2},
          {id: 'q2', prompt: 'ఉట్టిపైకి ఎవరు ఎగిరారు?', emoji: '🐱', options: ['కుక్క', 'పిల్లి', 'నక్క'], correctIndex: 1},
          {id: 'q3', prompt: 'పాలకుండ పగిలినందుకు ఎవరు ఏడ్చారు?', emoji: '👵', options: ['అవ్వ', 'పిల్లి', 'పాప'], correctIndex: 0},
          {id: 'q4', prompt: 'వెలుగునిచ్చే వస్తువు ఏది?', emoji: '🕯️', options: ['గులాబీ', 'కొవ్వొత్తి', 'ఉల్లిపాయ'], correctIndex: 1},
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
          {text: 'పిల్లి', hint: 'ల ఒత్తు'},
          {text: 'అవ్వ', hint: 'వ ఒత్తు'},
          {text: 'బల్ల', hint: 'ల్ల'},
          {text: 'నవ్వు', hint: 'వ్వు'},
        ],
      },
    },
  ],
};

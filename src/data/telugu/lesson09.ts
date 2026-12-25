import {UnitLesson} from '../../types/curriculum';

export const lesson09: UnitLesson = {
  id: 'te-l09',
  subject: 'telugu',
  number: 'పాఠం 9',
  title: 'చిచ్చుబుడ్డి',
  subtitle: '‘చ, డ’ ఒత్తు పదాలతో ఆటలు మరియు అభ్యాసం',
  month: 'నవంబరు',
  pages: 'పుటలు 1–6',
  focusBadge: 'చ, డ (చ్చ, డ్డ)',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: 'పుచ్చకాయకు రంగులు వేయండి',
        instruction: 'చిత్రంలోని పుచ్చకాయను చూసి రంగులు నింపండి. “చిచ్చుబుడ్డి”, “పుచ్చకాయ” పదాలను గట్టిగా పలకండి.',
        image: '/images/textbook/telugu/l09/color_outline_watermelon.jpg',
        dotWords: ['చ్చ', 'డ్డ', 'లడ్డు'],
      },
    },
    {
      id: 'sort',
      label: 'వేరు చేద్దాం',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: '‘చ’ ఒత్తు, ‘డ’ ఒత్తు పదాలను వేరు చేయండి',
        instruction: 'ప్రతి పదాన్ని సరైన బుట్టలో (చ్చ లేదా డ్డ) ఉంచండి.',
        buckets: [
          {id: 'chha', label: 'చ ఒత్తు (చ్చ)', hint: 'చ్చ, చ్చు, చ్చె ఉన్నవి'},
          {id: 'dda', label: 'డ ఒత్తు (డ్డ)', hint: 'డ్డ, డ్డి, డ్డు ఉన్నవి'},
        ],
        items: [
          {id: '1', label: 'పిచ్చుక', bucketId: 'chha', emoji: '🐦'},
          {id: '2', label: 'లడ్డు', bucketId: 'dda', emoji: '🍬'},
          {id: '3', label: 'నిచ్చెన', bucketId: 'chha', emoji: '🪜'},
          {id: '4', label: 'గొడ్డలి', bucketId: 'dda', emoji: '🪓'},
          {id: '5', label: 'పుచ్చకాయ', bucketId: 'chha', emoji: '🍉'},
          {id: '6', label: 'కోడిగుడ్డు', bucketId: 'dda', emoji: '🥚'},
        ],
      },
    },
    {
      id: 'match',
      label: 'జతపరుద్దాం',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'అర్థం – ఒత్తు పదం జతపరుద్దాం',
        instruction: 'ఎడమ వైపు అర్థాన్ని కుడి వైపు సరైన తెలుగు పదంతో జతచేయండి.',
        pairs: [
          {id: 'p1', left: 'మచ్చల ...', right: 'ఆవు', leftEmoji: '🐄'},
          {id: 'p2', left: 'కోడి ...', right: 'గుడ్డు', leftEmoji: '🥚'},
          {id: 'p3', left: 'బందరు ...', right: 'లడ్డు', leftEmoji: '🍬'},
          {id: 'p4', left: 'ఎక్కే ...', right: 'నిచ్చెన', leftEmoji: '🪜'},
          {id: 'p5', left: 'దీపావళి ...', right: 'చిచ్చుబుడ్డి', leftEmoji: '🎇'},
          {id: 'p6', left: 'పచ్చని ...', right: 'గడ్డి', leftEmoji: '🌿'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'చిచ్చుబుడ్డి — ‘చ, డ’ ఒత్తు క్విజ్',
        questions: [
          {
            id: 'q1',
            prompt: 'ఆకాశపు తారకలను అందుకునే టపాకాయ ఏది?',
            emoji: '🎇',
            options: ['చిచ్చుబుడ్డి', 'పుచ్చకాయ', 'గొడ్డలి'],
            correctIndex: 0,
          },
          {
            id: 'q2',
            prompt: '‘డ’ ఒత్తు కలిగి ఉన్న పదం ఏది?',
            emoji: '🍬',
            options: ['గచ్చు', 'పచ్చ', 'లడ్డు'],
            correctIndex: 2,
          },
          {
            id: 'q3',
            prompt: 'నిచ్చెనపై ఏముంది?',
            emoji: '🐦',
            options: ['పిచ్చుక', 'కోడి', 'గుడ్డు'],
            correctIndex: 0,
          },
          {
            id: 'q4',
            prompt: 'ఆరోగ్యానికి మంచి పోషక విలువలు ఉన్నది ఏది?',
            emoji: '🥚',
            options: ['లడ్డు', 'కోడిగుడ్డు', 'సమోసా'],
            correctIndex: 1,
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
          {text: 'పచ్చ', hint: 'చ ఒత్తు'},
          {text: 'లడ్డు', hint: 'డ ఒత్తు'},
          {text: 'నిచ్చెన', hint: 'చ్చె'},
          {text: 'గొడ్డలి', hint: 'డ్డ'},
        ],
      },
    },
  ],
};

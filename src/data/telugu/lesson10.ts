import {UnitLesson} from '../../types/curriculum';

export const lesson10: UnitLesson = {
  id: 'te-l10',
  subject: 'telugu',
  number: 'పాఠం 10',
  title: 'అరటిచెట్టు',
  subtitle: '‘గ, ట’ ఒత్తు పదాలతో ఆటలు మరియు అభ్యాసం',
  month: 'నవంబరు',
  pages: 'పుటలు 7–12',
  focusBadge: 'గ, ట (గ్గ, ట్ట)',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: 'అరటిచెట్టుకు రంగులు వేయండి',
        instruction: 'చిత్రంలోని అరటిచెట్టును చూసి రంగులు నింపండి. “అరటిచెట్టు”, “ముగ్గు” పదాలను గట్టిగా పలకండి.',
        image: '/images/textbook/telugu/l10/color_outline_banana.jpg',
        dotWords: ['గ్గ', 'ట్ట', 'ముగ్గు'],
      },
    },
    {
      id: 'sort',
      label: 'వేరు చేద్దాం',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: '‘గ’ ఒత్తు, ‘ట’ ఒత్తు పదాలను వేరు చేయండి',
        instruction: 'ప్రతి పదాన్ని సరైన బుట్టలో (గ్గ లేదా ట్ట) ఉంచండి.',
        buckets: [
          {id: 'gga', label: 'గ ఒత్తు (గ్గ)', hint: 'గ్గ, గ్గి, గ్గు ఉన్నవి'},
          {id: 'tta', label: 'ట ఒత్తు (ట్ట)', hint: 'ట్ట, ట్టి, ట్టు ఉన్నవి'},
        ],
        items: [
          {id: '1', label: 'ముగ్గు', bucketId: 'gga', emoji: '🌸'},
          {id: '2', label: 'చెట్టు', bucketId: 'tta', emoji: '🌳'},
          {id: '3', label: 'మొగ్గ', bucketId: 'gga', emoji: '🌹'},
          {id: '4', label: 'పూలబుట్ట', bucketId: 'tta', emoji: '🧺'},
          {id: '5', label: 'బొగ్గు', bucketId: 'gga', emoji: '⬛'},
          {id: '6', label: 'పుట్టగొడుగు', bucketId: 'tta', emoji: '🍄'},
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
          {id: 'p1', left: 'పూల ...', right: 'బుట్ట', leftEmoji: '🧺'},
          {id: 'p2', left: 'పాప ...', right: 'బుగ్గ', leftEmoji: '😊'},
          {id: 'p3', left: 'పుట్ట ...', right: 'గొడుగు', leftEmoji: '🍄'},
          {id: 'p4', left: 'చిట్టి పొట్టి ...', right: 'అరటిచెట్టు', leftEmoji: '🍌'},
          {id: 'p5', left: 'గులాబీ ...', right: 'మొగ్గ', leftEmoji: '🌹'},
          {id: 'p6', left: 'పాము ...', right: 'పుట్ట', leftEmoji: '🏜️'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'అరటిచెట్టు — ‘గ, ట’ ఒత్తు క్విజ్',
        questions: [
          {
            id: 'q1',
            prompt: '‘గ’ ఒత్తు మరియు ‘ట’ ఒత్తు రెండూ ఉన్న పదం ఏది?',
            emoji: '🔥',
            options: ['పాపబుగ్గ', 'అగ్గిపెట్టె', 'పూలబుట్ట'],
            correctIndex: 1,
          },
          {
            id: 'q2',
            prompt: 'మెట్టూరులో ఆదర్శ మహిళా రైతు ఎవరు?',
            emoji: '👩‍🌾',
            options: ['చిట్టెమ్మ', 'కన్నమ్మ', 'రాధమ్మ'],
            correctIndex: 0,
          },
          {
            id: 'q3',
            prompt: 'కిట్టు వాళ్ళ పెరటిలో ఏ చెట్టు ఉంది?',
            emoji: '🍌',
            options: ['రావిచెట్టు', 'అరటిచెట్టు', 'తాటిచెట్టు'],
            correctIndex: 1,
          },
          {
            id: 'q4',
            prompt: '‘లంగుగ్గి’ అక్షరాలను సరిచేస్తే వచ్చే పదం?',
            emoji: '🧩',
            options: ['గుగ్గిలం', 'చుట్టాలు', 'నెగ్గడం'],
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
          {text: 'ముగ్గు', hint: 'గ ఒత్తు'},
          {text: 'చెట్టు', hint: 'ట ఒత్తు'},
          {text: 'మొగ్గ', hint: 'గ్గ'},
          {text: 'పుట్ట', hint: 'ట్ట'},
        ],
      },
    },
  ],
};

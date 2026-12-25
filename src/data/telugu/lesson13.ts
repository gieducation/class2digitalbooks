import {UnitLesson} from '../../types/curriculum';

export const lesson13: UnitLesson = {
  id: 'te-l13',
  subject: 'telugu',
  number: 'పాఠం 13',
  title: 'మొక్కజొన్న',
  subtitle: '‘క, న’ ఒత్తు పదాలతో ఆటలు మరియు అభ్యాసం',
  month: 'డిసెంబరు',
  pages: 'పుటలు 25–30',
  focusBadge: 'క, న (క్క, న్న)',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: 'మొక్కజొన్నకు రంగులు వేయండి',
        instruction: 'చుక్కలను కలుపుతూ మొక్కజొన్నకు రంగులు వేయండి. “మొక్కజొన్న” పదాన్ని గట్టిగా పలకండి.',
        image: '/images/textbook/telugu/l13/color_outline_corn.jpg',
        dotWords: ['క్క', 'న్న', 'జొన్న'],
      },
    },
    {
      id: 'sort',
      label: 'వేరు చేద్దాం',
      emoji: '🧺',
      block: {
        type: 'sort',
        title: '‘క’ ఒత్తు, ‘న’ ఒత్తు పదాలను వేరు చేయండి',
        instruction: 'ప్రతి పదాన్ని సరైన బుట్టలో (క్క లేదా న్న) ఉంచండి.',
        buckets: [
          {id: 'kka', label: 'క ఒత్తు (క్క)', hint: 'క్క, క్కి, క్కు ఉన్నవి'},
          {id: 'nna', label: 'న ఒత్తు (న్న)', hint: 'న్న, న్ని, న్ను ఉన్నవి'},
        ],
        items: [
          {id: '1', label: 'నక్క', bucketId: 'kka', emoji: '🦊'},
          {id: '2', label: 'కన్ను', bucketId: 'nna', emoji: '👁️'},
          {id: '3', label: 'కుక్క', bucketId: 'kka', emoji: '🐶'},
          {id: '4', label: 'గిన్నె', bucketId: 'nna', emoji: '🥣'},
          {id: '5', label: 'ముక్కు', bucketId: 'kka', emoji: '👃'},
          {id: '6', label: 'వెన్నెల', bucketId: 'nna', emoji: '🌙'},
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
          {id: 'p1', left: 'చుక్కల', right: 'గౌను', leftEmoji: '👗'},
          {id: 'p2', left: 'జొన్న', right: 'కంకి', leftEmoji: '🌽'},
          {id: 'p3', left: 'గులాబి', right: 'మొక్క', leftEmoji: '🌹'},
          {id: 'p4', left: 'జున్ను', right: 'ముక్క', leftEmoji: '🧀'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'మొక్కజొన్న — ‘క, న’ ఒత్తు క్విజ్',
        questions: [
          {id: 'q1', prompt: '‘క’ ఒత్తు మరియు ‘న’ ఒత్తు రెండూ ఉన్న పదం?', emoji: '🌽', options: ['నక్క', 'మొక్కజొన్న', 'మున్ని'], correctIndex: 1},
          {id: 'q2', prompt: 'దేనితో మనం వాసన చూస్తాము?', emoji: '👃', options: ['చెవి', 'ముక్కు', 'కన్ను'], correctIndex: 1},
          {id: 'q3', prompt: 'చిన్నక్క ఏ మొక్క నాటింది?', emoji: '🌹', options: ['గులాబీ మొక్క', 'మల్లె మొక్క', 'అరటి మొక్క'], correctIndex: 0},
          {id: 'q4', prompt: 'కిన్నెర ఎక్కడ ఆడింది?', emoji: '🌙', options: ['వెన్నెలలో', 'ఎండలో', 'వానలో'], correctIndex: 0},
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
          {text: 'అక్క', hint: 'క ఒత్తు'},
          {text: 'కన్ను', hint: 'న ఒత్తు'},
          {text: 'నక్క', hint: 'క్క'},
          {text: 'వెన్న', hint: 'న్న'},
        ],
      },
    },
  ],
};

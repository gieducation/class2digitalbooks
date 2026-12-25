import {UnitLesson} from '../../types/curriculum';

export const lesson16: UnitLesson = {
  id: 'te-l16',
  subject: 'telugu',
  number: 'పాఠం 16',
  title: 'ఒత్తులబుట్ట',
  subtitle: 'అన్ని ఒత్తుల పునశ్చరణ ఆటలు మరియు అభ్యాసం',
  month: 'ఫిబ్రవరి',
  pages: 'పుటలు 43–48',
  focusBadge: 'ఒత్తుల పునశ్చరణ',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: 'ఇల్లు చిత్రానికి రంగులు వేయండి',
        instruction: 'చిత్రంలోని ఇంటికి రంగులు నింపండి. “ఒత్తులబుట్ట”, “ఇల్లు” పదాలను గట్టిగా పలకండి.',
        image: '/images/textbook/telugu/l16/color_outline_house.jpg',
        dotWords: ['అక్క', 'అమ్మ', 'ఇల్లు'],
      },
    },
    {
      id: 'match',
      label: 'జతపరుద్దాం',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'పదం – సరైన ఒత్తు జతపరుద్దాం',
        instruction: 'ఎడమ వైపు పదాల జంటను కుడి వైపు సరైన ఒత్తుతో జతచేయండి.',
        pairs: [
          {id: 'p1', left: 'అక్క, చుక్క', right: 'క ఒత్తు (క్క)', leftEmoji: '⭐'},
          {id: 'p2', left: 'మొగ్గ, సిగ్గు', right: 'గ ఒత్తు (గ్గ)', leftEmoji: '🌹'},
          {id: 'p3', left: 'లడ్డు, గుడ్డు', right: 'డ ఒత్తు (డ్డ)', leftEmoji: '🥚'},
          {id: 'p4', left: 'అన్న, వెన్న', right: 'న ఒత్తు (న్న)', leftEmoji: '🧈'},
          {id: 'p5', left: 'చెల్లి, పిల్లి', right: 'ల ఒత్తు (ల్ల)', leftEmoji: '🐱'},
          {id: 'p6', left: 'అవ్వ, బువ్వ', right: 'వ ఒత్తు (వ్వ)', leftEmoji: '👵'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'ఒత్తులబుట్ట — పునశ్చరణ క్విజ్',
        questions: [
          {id: 'q1', prompt: 'అప్పాపురంలో ఎటువంటి ఇళ్ళు ఉన్నాయి?', emoji: '🏠', options: ['డాబా ఇళ్ళు', 'పూరిళ్ళు', 'పెంకుటిళ్ళు'], correctIndex: 2},
          {id: 'q2', prompt: 'బెక బెకమని అరిచేవి ఏవి?', emoji: '🐸', options: ['కప్పలు', 'పిల్లులు', 'కుక్కలు'], correctIndex: 0},
          {id: 'q3', prompt: 'హల్లుకు అదే హల్లు ఒత్తుగా వస్తే వాటిని ఏమంటారు?', emoji: '📚', options: ['గుణింతాలు', 'ద్విత్వాక్షరాలు', 'అచ్చులు'], correctIndex: 1},
          {id: 'q4', prompt: '‘అగ్గిపె___’ లో లోపించిన ఒత్తు అక్షరం?', emoji: '🔥', options: ['ట్టె', 'న్నె', 'ల్లె'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'trace',
      label: 'దిద్దాం రాద్దాం',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'ద్విత్వాక్షర పదాలను అందంగా దిద్దండి',
        instruction: 'చుక్కలపై వేలితో దిద్ది సాధన చేయండి.',
        words: [
          {text: 'అక్క', hint: 'క్క'},
          {text: 'అమ్మ', hint: 'మ్మ'},
          {text: 'లడ్డు', hint: 'డ్డు'},
          {text: 'పిచ్చుక', hint: 'చ్చు'},
        ],
      },
    },
  ],
};

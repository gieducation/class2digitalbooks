import {UnitLesson} from '../../types/curriculum';

export const lesson17: UnitLesson = {
  id: 'te-l17',
  subject: 'telugu',
  number: 'పాఠం 17',
  title: 'మ్యావ్ మ్యావ్',
  subtitle: 'పొల్లు (్‌), సంయుక్తాక్షరాలు మరియు జంతువుల అరుపులు',
  month: 'ఫిబ్రవరి',
  pages: 'పుటలు 49–54',
  focusBadge: '్‌, సంయుక్తాక్షరాలు',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: 'పిల్లి చిత్రానికి రంగులు వేయండి',
        instruction: 'ఇంటి ముందు బంతితో ఆడుకుంటున్న పిల్లి చిత్రానికి రంగులు వేయండి. “పిల్లి”, “మ్యావ్” పదాలను పలకండి.',
        image: '/images/textbook/telugu/l17/color_outline_cat.jpg',
        dotWords: ['పిల్లి', 'పుస్తకం', 'సూర్యుడు'],
      },
    },
    {
      id: 'match',
      label: 'జతపరుద్దాం',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'జంతువు / పక్షి – అరుపు జతపరుద్దాం',
        instruction: 'ఎడమ వైపు జంతువు లేదా పక్షి పేరును కుడి వైపు దాని అరుపుతో జతచేయండి.',
        pairs: [
          {id: 'p1', left: 'పిల్లి', right: 'మ్యావ్! మ్యావ్!', leftEmoji: '🐱'},
          {id: 'p2', left: 'కుక్క', right: 'భౌ! భౌ!', leftEmoji: '🐶'},
          {id: 'p3', left: 'కప్ప', right: 'బెక బెక!', leftEmoji: '🐸'},
          {id: 'p4', left: 'పాము', right: 'బుస్! బుస్!', leftEmoji: '🐍'},
          {id: 'p5', left: 'కాకి', right: 'కావ్! కావ్!', leftEmoji: '🐦‍⬛'},
          {id: 'p6', left: 'కోడిపుంజు', right: 'కొక్కొరొకో!', leftEmoji: '🐓'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'మ్యావ్ మ్యావ్ — అభ్యాస క్విజ్',
        questions: [
          {id: 'q1', prompt: 'ఒక హల్లుకు మరొక హల్లు ఒత్తుగా వస్తే వాటిని ఏమంటారు?', emoji: '📚', options: ['అచ్చులు', 'సంయుక్తాక్షరాలు', 'గుణింతాలు'], correctIndex: 1},
          {id: 'q2', prompt: 'మేక ఎలా అరుస్తుంది?', emoji: '🐐', options: ['మే! మే!', 'బే! బే!', 'అంబా!'], correctIndex: 0},
          {id: 'q3', prompt: '‘పగలు’కు వ్యతిరేక పదం ఏమిటి?', emoji: '🌙', options: ['ఉదయం', 'మధ్యాహ్నం', 'రాత్రి'], correctIndex: 2},
          {id: 'q4', prompt: 'కింది వాటిలో సంయుక్తాక్షర పదం ఏది?', emoji: '☀️', options: ['సూర్యుడు', 'అమ్మ', 'కమలం'], correctIndex: 0},
        ],
      },
    },
    {
      id: 'trace',
      label: 'దిద్దాం రాద్దాం',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'పొల్లు & సంయుక్తాక్షర పదాలను దిద్దండి',
        instruction: 'చుక్కలపై వేలితో దిద్ది స్పష్టంగా రాయడం నేర్చుకోండి.',
        words: [
          {text: 'బకెట్', hint: 'ట్'},
          {text: 'పుస్తకం', hint: 'స్త'},
          {text: 'సూర్యుడు', hint: 'ర్యు'},
          {text: 'అద్భుతం', hint: 'ద్భు'},
        ],
      },
    },
  ],
};

import {UnitLesson} from '../../types/curriculum';

export const lesson18: UnitLesson = {
  id: 'te-l18',
  subject: 'telugu',
  number: 'పాఠం 18',
  title: 'కాలచక్రం',
  subtitle: 'తెలుగు నెలలు, ఇంగ్లీషు నెలలు, తిథులు మరియు ఋతువులు',
  month: 'మార్చి',
  pages: 'పుటలు 55–60',
  focusBadge: 'వారాలు, నెలలు, తిథులు',
  lang: 'te-IN',
  steps: [
    {
      id: 'color',
      label: 'రంగు వేద్దాం',
      emoji: '🎨',
      block: {
        type: 'color-trace',
        title: 'వానలో రైతు చిత్రానికి రంగులు వేయండి',
        instruction: 'వర్షంలో పొలం దున్నుతున్న రైతు, గొడుగు పట్టిన మహిళ చిత్రానికి రంగులు వేయండి.',
        image: '/images/textbook/telugu/l18/color_outline_farmer.jpg',
        dotWords: ['చైత్రం', 'శ్రావణం', 'ఉగాది'],
      },
    },
    {
      id: 'match',
      label: 'జతపరుద్దాం',
      emoji: '🧩',
      block: {
        type: 'match',
        title: 'తెలుగు మాసం – ప్రత్యేకత జతపరుద్దాం',
        instruction: 'ఎడమ వైపు తెలుగు మాసాన్ని కుడి వైపు దానికి సరిపడే అంశంతో జతచేయండి.',
        pairs: [
          {id: 'p1', left: 'చైత్రమాసం', right: 'ఉగాది పండుగ', leftEmoji: '🌸'},
          {id: 'p2', left: 'వైశాఖమాసం', right: 'మెండుగా ఎండలు', leftEmoji: '☀️'},
          {id: 'p3', left: 'ఆషాఢమాసం', right: 'వానలెన్నో', leftEmoji: '🌧️'},
          {id: 'p4', left: 'ఆశ్వయుజమాసం', right: 'దసరా పండుగ', leftEmoji: '🪔'},
          {id: 'p5', left: 'పుష్యమాసం', right: 'భోగి మంటలు', leftEmoji: '🔥'},
          {id: 'p6', left: 'ఫాల్గుణమాసం', right: 'చెట్లు పచ్చగా', leftEmoji: '🌿'},
        ],
      },
    },
    {
      id: 'quiz',
      label: 'చిన్న పరీక్ష',
      emoji: '❓',
      block: {
        type: 'quiz',
        title: 'కాలచక్రం — అభ్యాస క్విజ్',
        questions: [
          {id: 'q1', prompt: 'ఒక సంవత్సరానికి ఎన్ని తెలుగు నెలలు ఉంటాయి?', emoji: '📅', options: ['10', '11', '12'], correctIndex: 2},
          {id: 'q2', prompt: 'ఆషాఢమాసం తర్వాత వచ్చే తెలుగు మాసం ఏది?', emoji: '🎉', options: ['శ్రావణం', 'చైత్రం', 'మాఘం'], correctIndex: 0},
          {id: 'q3', prompt: 'చంద్రుడు నిండుగా కనిపించే రోజును ఏమంటారు?', emoji: '🌕', options: ['అమావాస్య', 'పౌర్ణమి', 'పాడ్యమి'], correctIndex: 1},
          {id: 'q4', prompt: 'కింది వాటిలో తెలుగు నెల పేరును గుర్తించండి.', emoji: '🗓️', options: ['జనవరి', 'మార్చి', 'చైత్రం'], correctIndex: 2},
        ],
      },
    },
    {
      id: 'trace',
      label: 'దిద్దాం రాద్దాం',
      emoji: '✍️',
      block: {
        type: 'trace',
        title: 'తెలుగు నెలలు & తిథుల పదాలను దిద్దండి',
        instruction: 'చుక్కలపై వేలితో దిద్ది సాధన చేయండి.',
        words: [
          {text: 'చైత్రం', hint: 'ఉగాది'},
          {text: 'శ్రావణం', hint: 'పండుగలు'},
          {text: 'పౌర్ణమి', hint: 'నిండు చంద్రుడు'},
          {text: 'అమావాస్య', hint: 'చీకటి రాత్రి'},
        ],
      },
    },
  ],
};

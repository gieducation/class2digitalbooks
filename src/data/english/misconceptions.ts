import {MisconceptionPoster} from '../../types/curriculum';

export const ENGLISH_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'en-misc-1',
    subject: 'english',
    subjectLabel: 'Blossoms – 2 (WB p. 117)',
    question: 'Which word completes the sentence correctly? "She likes to play with ______ dog."',
    visualHint: '👧🐕 Possessive pronoun: his / her',
    options: [
      {label: 'A', text: 'her', pct: 70.52, isCorrect: true},
      {label: 'B', text: 'she', pct: 15.63},
      {label: 'C', text: "she's", pct: 9},
    ],
    mistakeSummary:
      "15.63% chose 'she' and 9% chose \"she's\", confusing personal and possessive pronouns. (Printed bar labels sum to 95.15%.)",
    explanation:
      "'her' shows ownership — the dog belongs to her. 'She' is a subject pronoun, and \"she's\" means 'she is'.",
    correctionTips: [
      'Explain ownership using home-language examples: అతని (his) and ఆమె (her).',
      "Hold up a student's book and model: 'He is Sachin. This is HIS book.'",
      "Ask 'Whose pencil is this?' and guide students to reply with 'Her pencil' or 'His pencil'.",
    ],
  },
  {
    id: 'en-misc-2',
    subject: 'english',
    subjectLabel: 'Blossoms – 2 (WB p. 118)',
    question: 'Select the correct word that completes the sentence: "He is Raghu. These are ______ pencils."',
    visualHint: '👦✏️ He → his · She → her',
    options: [
      {label: 'A', text: 'her', pct: 16},
      {label: 'B', text: 'his', pct: 58.3, isCorrect: true},
      {label: 'C', text: 'she', pct: 12},
      {label: 'D', text: 'he', pct: 14},
    ],
    mistakeSummary:
      "58.3% chose the correct answer 'his'. Students picking A/C mixed up masculine and feminine pronouns, while D used 'he' instead of 'his'. (A/C/D percentages are estimated from the printed bar graph.)",
    explanation:
      "Because the first sentence says 'He is Raghu', the matching possessive pronoun showing ownership is 'his'.",
    correctionTips: [
      "Practice pairing 'he → his' for boys/men and 'she → her' for girls/women.",
      "Play the 'Is This Yours?' classroom game: 'Suma, is this your pencil? — No, it is HIS pencil.'",
      "Also practice plural ownership: 'No, these are THEIR books.'",
    ],
  },
  {
    id: 'en-misc-3',
    subject: 'english',
    subjectLabel: 'Blossoms – 2 (WB p. 119)',
    question: "'will' and 'fill' have the same end sound. Select the word that has the SAME end sound as 'pot'.",
    visualHint: '🔊 Rhyming ending sound: -ot (pot / cot)',
    options: [
      {label: 'A', text: 'cot', pct: 65, isCorrect: true},
      {label: 'B', text: 'pat', pct: 15},
      {label: 'C', text: 'top', pct: 12},
    ],
    mistakeSummary:
      "65% picked 'cot'. Students who chose 'pat' or 'top' focused on the starting sound or spelling similarity instead of the ending sound '-ot'. (B/C percentages are estimated from the printed bar graph.)",
    explanation:
      "Rhyming words share the same ending sound: 'pot' and 'cot' both end in '-ot', just like 'hat/cat' and 'bob/cob'.",
    correctionTips: [
      'Use sound blending, segmenting, and word families (-ot, -at, -ob) out loud.',
      "Compare rhyming pairs ('bob / cob') with non-rhyming pairs ('bib / bob').",
      'Sing short rhyming songs together so children hear matching word endings naturally.',
    ],
  },
];

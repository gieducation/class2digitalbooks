import {MisconceptionPoster} from '../../types/curriculum';

export const MATHS_MISCONCEPTIONS: MisconceptionPoster[] = [
  {
    id: 'ma-misc-1',
    subject: 'maths',
    subjectLabel: 'Maths Magic – 2 (WB p. 180)',
    question: 'What is the nearest hundred to 255?',
    visualHint: '200 ←—— 250 — 255 ——→ 300',
    options: [
      {label: 'A', text: '200', pct: 12},
      {label: 'B', text: '260', pct: 29},
      {label: 'C', text: '300', pct: 56, isCorrect: true},
    ],
    mistakeSummary:
      '29% picked 260 (confusing nearest hundred with nearest ten) and 12% rounded down to 200. (Printed percentages sum to 97%.)',
    explanation:
      '255 lies between 200 and 300. Because the tens digit is 5 (at or past the midpoint 250), it rounds up to 300.',
    correctionTips: [
      'Draw a number line from 200 to 300 on chart paper and clearly mark the midpoint 250.',
      'Practice placing index cards like 145, 150, 155, and 255 to see which hundred each number is closer to.',
      'Emphasize the rule: last two digits 50 or more → round up to the next hundred.',
    ],
  },
  {
    id: 'ma-misc-2',
    subject: 'maths',
    subjectLabel: 'Maths Magic – 2 (WB p. 181)',
    question: 'Write the addition form for 4 × 3.',
    visualHint: '4 groups of 3 = 3 + 3 + 3 + 3',
    options: [
      {label: 'A', text: '7', pct: 12.4},
      {label: 'B', text: '12', pct: 15.4},
      {label: 'C', text: '3 + 3 + 3 + 3', pct: 77.9, isCorrect: true},
    ],
    mistakeSummary:
      "15.4% answered the product '12' instead of the addition form, and 12.4% confused × with + (4 + 3 = 7). (Printed percentages sum to 105.7%.)",
    explanation:
      'Multiplication means repeated addition. 4 × 3 means adding 3 four times: 3 + 3 + 3 + 3.',
    correctionTips: [
      'Use counters or blocks in equal rows (e.g., 3 rows of 4 circles = 4 + 4 + 4 = 12).',
      'Compare the symbols × (groups of) and + (add together) clearly before practicing word questions.',
    ],
  },
  {
    id: 'ma-misc-3',
    subject: 'maths',
    subjectLabel: 'Maths Magic – 2 (WB p. 182)',
    question: '10 → 8 → 6 → 4 → 2 → 0 (−2 five times). Which operation does the above picture represent?',
    visualHint: '5 jumps of −2 from 10 to 0',
    options: [
      {label: 'A', text: '10 ÷ 2 = 0', pct: 27.5},
      {label: 'B', text: '5 × 2 = 10', pct: 18},
      {label: 'C', text: '10 ÷ 2 = 5', pct: 49.3, isCorrect: true},
    ],
    mistakeSummary:
      "27.5% wrote '10 ÷ 2 = 0' (ending at zero instead of counting the 5 jumps) and 18% confused repeated subtraction with multiplication. (Note: WB p. 182 text misprints 'option C' when explaining 18% — that refers to option B. Sum: 94.8%.)",
    explanation:
      'Subtracting 2 five times from 10 to reach 0 is written as the division fact 10 ÷ 2 = 5.',
    correctionTips: [
      'Act it out: "12 cookies, eat 3 each day — how many days?" Count how many times 3 is subtracted.',
      'Draw backward jumps on a number line and count the number of jumps as the quotient.',
    ],
  },
  {
    id: 'ma-misc-4',
    subject: 'maths',
    subjectLabel: 'Maths Magic – 2 (WB p. 183)',
    question: 'Multiply the numbers given and select the correct answer: 14 × 5 = ?',
    visualHint: '(10 × 5) + (4 × 5) = 50 + 20 = 70',
    options: [
      {label: 'A', text: '520', pct: 6.4},
      {label: 'B', text: '145', pct: 10.5},
      {label: 'C', text: '70', pct: 79.4, isCorrect: true},
    ],
    mistakeSummary:
      '6.4% wrote the two partial products side by side (5×1=5, 5×4=20 → 520) and 10.5% joined 14 and 5 as 145. (Printed sum: 96.3%.)',
    explanation:
      '14 is 10 + 4. Multiply each part by 5 and add: (10 × 5) + (4 × 5) = 50 + 20 = 70.',
    correctionTips: [
      'Break 2-digit numbers into tens and ones before multiplying (14 = 10 + 4).',
      'Also show 14 × 5 as repeated addition: 14 + 14 + 14 + 14 + 14 = 70.',
    ],
  },
  {
    id: 'ma-misc-5',
    subject: 'maths',
    subjectLabel: 'Maths Magic – 2 (WB p. 184)',
    question: 'Which of the following images shows that Ball 1 is LIGHTER than Ball 2?',
    visualHint: '⚖️ Heavier pan goes DOWN · Lighter pan goes UP',
    options: [
      {label: 'A', text: 'Left pan (Ball 1) DOWN, right pan (Ball 2) UP', pct: 25},
      {label: 'B', text: 'Both pans LEVEL (equal weight)', pct: 11},
      {label: 'C', text: 'Left pan (Ball 1) UP, right pan (Ball 2) DOWN', pct: 59, isCorrect: true},
    ],
    mistakeSummary:
      '25% assumed the higher pan is heavier and picked A, while 11% chose the level balance B. (Printed sum: 95%.)',
    explanation:
      'On a balance scale, the heavier object pulls its pan DOWN and the lighter object rises UP. So Ball 1 UP / Ball 2 DOWN (C) shows Ball 1 is lighter.',
    correctionTips: [
      'Compare classroom items like books, rulers, and lunch boxes and ask which feels heavier.',
      'Sort everyday objects into Heavy and Light baskets.',
      'Use a real or homemade balance scale so students see the heavier pan sink down.',
    ],
  },
];

import type {TextbookLesson} from '../../types/textbook';

export const maU8TimeTb: TextbookLesson = {
  id: 'ma-u8',
  subject: 'maths',
  number: 'Unit 8',
  title: 'Time · కాలం',
  subtitle: 'Maths Magic-2 · Seasons, calendar, clocks & directions (pp. 272–301)',
  pages: 'pp. 272–301',
  focusBadge: '🕒 · Time',
  lang: 'en-IN',
  partStatus: 'complete',
  steps: [
    {
      id: 'spring-season',
      label: 'Spring',
      emoji: '🌸',
      card: {
        type: 'listen-story',
        title: 'Seasons — Spring (Vasantha · వసంత ఋతువు) (pp. 272–273)',
        prompts: [
          'Spring comes here with leaves of green, the loveliest earth that I have seen.',
          'Learning Outcomes (CG-7, 8): Understand seasons · Sequence months & seasons · Read & draw clocks showing hours · Understand directions.',
        ],
        image: '/images/textbook/maths/u8/season_spring.jpg',
        imageAlt: 'Children standing amid blooming flowers, green leaves, butterflies, and animals in Spring',
      },
    },
    {
      id: 'summer-season',
      label: 'Summer',
      emoji: '☀️',
      card: {
        type: 'listen-story',
        title: 'Seasons — Summer (Greeshma · గ్రీష్మ ఋతువు) (pp. 272–273)',
        prompts: [
          'Summer comes here with a sunny glow, the bright hot sun rays with high flow.',
          'An elder shades a boy under an umbrella while he drinks cool water from a clay pot.',
        ],
        image: '/images/textbook/maths/u8/season_summer.jpg',
        imageAlt: 'Elder holding an umbrella beside a boy drinking water under a hot summer sun',
      },
    },
    {
      id: 'rainy-season',
      label: 'Rainy',
      emoji: '🌧️',
      card: {
        type: 'listen-story',
        title: 'Seasons — Rainy (Varsha · వర్ష ఋతువు) (pp. 274–275)',
        prompts: [
          'Rainy season comes with lots of rain, filled the streams, relief to the town.',
          'Peacocks dance and streams fill with rainwater.',
        ],
        image: '/images/textbook/maths/u8/season_rainy.jpg',
        imageAlt: 'Mother and daughter walking with an umbrella in the rain past a dancing peacock',
      },
    },
    {
      id: 'autumn-season',
      label: 'Autumn',
      emoji: '🌕',
      card: {
        type: 'listen-story',
        title: 'Seasons — Autumn (Sharad · శరదృతువు) (pp. 274–275)',
        prompts: [
          'Autumn comes here, the moon in bright, it fills the earth with lovely light.',
          'Families enjoy the cool moonlight outdoors.',
        ],
        image: '/images/textbook/maths/u8/season_autumn.jpg',
        imageAlt: 'Grandfather sitting with two children under a bright full moon in Autumn',
      },
    },
    {
      id: 'winter-season',
      label: 'Winter',
      emoji: '🔥',
      card: {
        type: 'listen-story',
        title: 'Seasons — Winter (Hemantha · హేమంత ఋతువు) (pp. 274–275)',
        prompts: [
          'Winter comes here with drops of dew, sparkling bright, loveliness fresh and new.',
          'People warm their hands around a campfire.',
        ],
        image: '/images/textbook/maths/u8/season_winter.jpg',
        imageAlt: 'Family wrapped in shawls warming their hands beside a campfire in Winter',
      },
    },
    {
      id: 'dewy-season',
      label: 'Dewy',
      emoji: '🍂',
      card: {
        type: 'listen-story',
        title: 'Seasons — Dewy (Shishira · శిశిర ఋతువు) (pp. 274–275)',
        prompts: [
          'Fall comes here, all leaves drop, until spring is back the year never stop.',
          'Trees shed their dry leaves just before Spring returns.',
        ],
        image: '/images/textbook/maths/u8/season_dewy.jpg',
        imageAlt: 'Two children in warm sweaters catching falling leaves in a forest during Shishira',
      },
    },
    {
      id: 'seasons-festivals',
      label: 'Festivals',
      emoji: '🎉',
      card: {
        type: 'tb-check',
        title: 'Match Seasons with Festivals (pp. 276–277)',
        subtitle: 'Connect each season to the festivals celebrated in it',
        items: [
          {
            kind: 'reveal-answer',
            id: 'u8-sf-1',
            number: 1,
            prompt: 'Spring · Summer · Rainy · Autumn · Winter',
            answer: 'Spring: Maha Shivratri, Holi · Summer: Sri Rama Navami · Rainy: Sri Krishna Janmashtami, Raksha Bandhan, Independence Day · Autumn: Dasara · Winter: Bhogi, Christmas, Republic Day, Makara Sankranthi',
          },
          {
            kind: 'mcq',
            id: 'u8-sf-2',
            number: 2,
            prompt: 'Which festival is celebrated in Autumn (Sharad)?',
            options: [{label: 'Dasara'}, {label: 'Holi'}, {label: 'Christmas'}],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'calendar-2027',
      label: '2027 Calendar',
      emoji: '📅',
      card: {
        type: 'tb-check',
        title: 'Fun with the 2027 Calendar (pp. 278–281)',
        subtitle: 'Count days, months & Sundays using the 2027 calendar',
        items: [
          {
            kind: 'mcq',
            id: 'u8-cal-1',
            number: 1,
            prompt: 'How many Sundays are in April 2027 (look at April in the picture)?',
            image: '/images/textbook/maths/u8/calendar_2027.jpg',
            options: [{label: '4 Sundays (4, 11, 18, 25)'}, {label: '5 Sundays'}, {label: '3 Sundays'}],
            correctIndex: 0,
          },
          {
            kind: 'reveal-answer',
            id: 'u8-cal-2',
            number: 2,
            prompt: 'Days in each month group & 2027 questions (p. 280)?',
            answer: '31 days: Jan, Mar, May, Jul, Aug, Oct, Dec · Feb: 28 days · 30 days: Apr, Jun, Sep, Nov · Days in a week: 7 · Months with 5 Sundays in 2027: 4 months — January, May, August, October · March + April = 31 + 30 = 61 days · Independence Day month: August · Summer vacations: May and June (or April–May)',
          },
        ],
      },
    },
    {
      id: 'how-long',
      label: 'How Long?',
      emoji: '⏳',
      card: {
        type: 'tb-check',
        title: 'How Long Does It Take? (pp. 282–283)',
        subtitle: 'Match activities to Hours, Days, or Months',
        items: [
          {
            kind: 'mcq',
            id: 'u8-hl-1',
            number: 1,
            prompt: 'Which takes MONTHS rather than hours?',
            image: '/images/textbook/maths/u8/how_long_activity.jpg',
            options: [{label: 'Cooking'}, {label: 'Change of season'}, {label: 'Yoga'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'u8-hl-2',
            number: 2,
            prompt: 'Suggested durations for all activities on p. 282?',
            answer: 'Hours: Cooking, Filling a water tank, Playing, Yoga · Days: Stitching a shirt (or hours) · Months: Summer vacation, Change of season, Seed to grow into a plant (weeks/months)',
          },
        ],
      },
    },
    {
      id: 'reading-time',
      label: 'Read Clock',
      emoji: '🕖',
      card: {
        type: 'listen-story',
        title: 'Reading the Time — 7 o’clock (pp. 284–285)',
        prompts: [
          'A clock has numbers 1 to 12 and two hands: a LONG hand (minute hand) and a SHORT hand (hour hand).',
          'When the long hand points to 12 and the short hand points to 7 → The time is 7 o’clock!',
          'The hour hand moves slower than the minute hand.',
        ],
        image: '/images/textbook/maths/u8/reading_time_7.jpg',
        imageAlt: 'Boy and girl learning to read an analog clock showing 7 o clock',
      },
    },
    {
      id: 'saranya-diary',
      label: 'Saranya Diary',
      emoji: '🍽️',
      card: {
        type: 'tb-check',
        title: 'Saranya’s Diary — Meal Times (pp. 286–287)',
        subtitle: 'Read the short (red) hour hand while the long hand is on 12',
        items: [
          {
            kind: 'mcq',
            id: 'u8-sd-1',
            number: 1,
            prompt: 'Saranya wakes up at 6 o’clock. What time does she eat breakfast, lunch, and dinner?',
            image: '/images/textbook/maths/u8/saranya_meals_clocks.jpg',
            options: [
              {label: 'Breakfast 8, Lunch 12, Dinner 7'},
              {label: 'Breakfast 7, Lunch 1, Dinner 8'},
              {label: 'Breakfast 9, Lunch 12, Dinner 6'},
            ],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'do-these-clocks',
      label: 'Clock Practice',
      emoji: '⏰',
      card: {
        type: 'tb-check',
        title: 'Do These — Write the Time (p. 288)',
        subtitle: 'Saranya plays at 5 o’clock and studies at 6 o’clock. Read clocks a, b, and c!',
        items: [
          {
            kind: 'mcq',
            id: 'u8-cl-1',
            number: 1,
            prompt: 'Read the three clocks (a, b, c) from left to right.',
            image: '/images/textbook/maths/u8/do_these_clocks.jpg',
            options: [
              {label: 'a) 10, b) 8, c) 3 o’clock'},
              {label: 'a) 2, b) 8, c) 12 o’clock'},
              {label: 'a) 10, b) 7, c) 4 o’clock'},
            ],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'sara-map',
      label: 'Sara’s Map',
      emoji: '🗺️',
      card: {
        type: 'listen-story',
        title: 'Right, Left or Straight — Sara’s Way to School (pp. 290–292)',
        prompts: [
          'Draw clock hands (p. 290 Q2): 5 o’clock (long 12, short 5) · 1 o’clock (long 12, short 1) · 9 o’clock (long 12, short 9).',
          'Blindfold game: Guide a friend using only RIGHT, LEFT, or STRAIGHT (with safe word "danger").',
          'Map activity: Trace routes from Sara’s House (H-1), Devi’s House (H-2), and Latha’s House (H-3) to School.',
        ],
        image: '/images/textbook/maths/u8/sara_school_map.jpg',
        imageAlt: 'Neighbourhood map showing Sara, Teacher, Devi, and Latha houses along with Park, Mall, School, and Hospital',
      },
    },
    {
      id: 'directions-sun',
      label: 'E · W · N · S',
      emoji: '🧭',
      card: {
        type: 'listen-story',
        title: 'East, West, North or South (pp. 292–293)',
        prompts: [
          'Face the rising Sun → That direction is EAST.',
          'Behind your back → WEST  ·  Left side → NORTH  ·  Right side → SOUTH.',
        ],
        image: '/images/textbook/maths/u8/directions_sun.jpg',
        imageAlt: 'Boy standing facing the rising sun with directions marked East ahead, West behind, North left, South right',
      },
    },
    {
      id: 'classroom-compass',
      label: 'Compass Map',
      emoji: '🏫',
      card: {
        type: 'tb-check',
        title: 'Let us Do — Classroom & Compass (pp. 294–295)',
        subtitle: 'North = Blackboard · West = Almirah · East = Window · South = Door',
        items: [
          {
            kind: 'mcq',
            id: 'u8-cc-1',
            number: 1,
            prompt: 'A) Rohit’s desk is to the ______ side of Saroj’s desk.',
            image: '/images/textbook/maths/u8/classroom_compass.jpg',
            options: [{label: 'East'}, {label: 'West'}, {label: 'North'}],
            correctIndex: 0,
          },
          {
            kind: 'reveal-answer',
            id: 'u8-cc-2',
            number: 2,
            prompt: 'B) Almirah from Ali · C) Mona to blackboard · D) Nitin to window?',
            answer: 'B) West side (then North) · C) North then East (or East then North) · D) East side (and straight toward the window)',
          },
        ],
      },
    },
    {
      id: 'exercise-u8-1',
      label: 'Exercise 1–2',
      emoji: '📝',
      card: {
        type: 'tb-check',
        title: 'Exercise Q1–Q2 — Match Seasons & Read Clocks (pp. 296–297)',
        subtitle: 'Match pictures to seasons and read clocks (a) and (b)',
        items: [
          {
            kind: 'reveal-answer',
            id: 'u8-ex-m',
            number: 1,
            prompt: 'Match the three pictures from top to bottom to their seasons.',
            answer: 'Top (umbrellas in rain) → Rainy Season · Middle (hot sun & umbrella) → Summer Season · Bottom (campfire & sweaters) → Winter Season',
          },
          {
            kind: 'mcq',
            id: 'u8-ex-c',
            number: 2,
            prompt: 'Write the time shown in clocks (a) and (b).',
            image: '/images/textbook/maths/u8/ex_clocks_ab.jpg',
            options: [
              {label: 'a) 5 o’clock, b) 9 o’clock'},
              {label: 'a) 6 o’clock, b) 3 o’clock'},
              {label: 'a) 4 o’clock, b) 9 o’clock'},
            ],
            correctIndex: 0,
          },
        ],
      },
    },
    {
      id: 'exercise-u8-2',
      label: 'Exercise 3–7',
      emoji: '🌅',
      card: {
        type: 'tb-check',
        title: 'Exercise Q3–Q7 — Vijay’s Directions & Months (pp. 298–299)',
        subtitle: 'Vijay walks facing the rising Sun (East = School)',
        items: [
          {
            kind: 'mcq',
            id: 'u8-ex-5',
            number: 5,
            prompt: 'Vijay faces the rising Sun (School = East). Which place is to his NORTH (left)?',
            image: '/images/textbook/maths/u8/ex_vijay_directions.jpg',
            options: [{label: 'Temple'}, {label: 'Hospital'}, {label: 'Post office'}],
            correctIndex: 0,
          },
          {
            kind: 'reveal-answer',
            id: 'u8-ex-6',
            number: 6,
            prompt: 'Q3 clocks · Q4 seasons order · Q5 all places · Q6 left turn · Q7 missing months?',
            answer: 'Q3: Draw 3 o’clock & 6 o’clock · Q4: Spring, Summer, Rainy, Autumn, Winter, Dewy · Q5: North = Temple, South = Hospital, West = Post office · Q6: Facing sun (East), turn left → C) North · Q7: February, May, July, August, October, November',
          },
        ],
      },
    },
    {
      id: 'improve-learning',
      label: 'Improve Q1–6',
      emoji: '⭐',
      card: {
        type: 'tb-check',
        title: 'Improve Your Learning — Unit 8 (pp. 300–301)',
        subtitle: 'Check your time, month & season knowledge',
        items: [
          {
            kind: 'mcq',
            id: 'u8-imp-1',
            number: 1,
            prompt: 'Sita wakes up and looks at the clock. What time is it?',
            image: '/images/textbook/maths/u8/imp_sita_clock.jpg',
            options: [{label: 'A) 1 o’clock'}, {label: 'B) 5 o’clock'}, {label: 'C) 12 o’clock'}],
            correctIndex: 1,
          },
          {
            kind: 'reveal-answer',
            id: 'u8-imp-rest',
            number: 2,
            prompt: 'Answers for Q2–Q6 on p. 300?',
            answer: 'Q2: 7th month → A) July · Q3: Short hand tells → b) Hour · Q4: At night Raju can → C) look at the stars · Q5: Drink more water in → A) Summer · Q6: Draw 10 o’clock (long 12, short 10) & 2 o’clock (long 12, short 2)',
          },
        ],
      },
    },
    {
      id: 'domain-map',
      label: 'Domain Map',
      emoji: '🗺️',
      card: {
        type: 'domain-map',
        title: 'Mapping of Domains with Concepts — Unit 8 (pp. 300–301)',
        rows: [
          {
            domain: '1. Physical development',
            activity: 'Recite Rhyme on Seasons and Directions',
          },
          {
            domain: '2. Cognitive development',
            activity: 'Understanding of Clock reading, hands drawing in clock according to time.',
          },
          {
            domain: '3. Socio-Emotional and Ethical development',
            activity: 'Recite Rhymes on Seasons, Daily Activities',
          },
          {
            domain: '4. Language and literacy development',
            activity: 'Recite Rhymes on Seasons and giving answers to the Teacher Questions',
          },
          {
            domain: '5. Aesthetic and cultural development',
            activity: 'Recite, understand Seasons concept, clock, Daily Routines',
          },
        ],
      },
    },
  ],
};

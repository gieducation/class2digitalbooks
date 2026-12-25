export interface FrontMatterIndexRow {
  sno: string;
  title: string;
  focus: string;
  month?: string;
  page: string;
  lessonId?: string;
}

export interface FrontMatterSection {
  id: string;
  label: string;
  emoji: string;
  title: string;
  subtitle?: string;
  image?: string;
  secondaryImage?: string;
  secondaryCaption?: string;
  speakLang?: 'te-IN' | 'en-IN';
  paragraphs?: string[];
  bullets?: {heading?: string; text: string}[];
  verses?: {
    title: string;
    lang: 'te-IN' | 'en-IN';
    lines: string[];
    author?: string;
    audioSrc?: string;
  }[];
  subjectTable?: {sno: string; subject: string; pages: string}[];
  indexRows?: FrontMatterIndexRow[];
  indexNote?: string;
  groupedBullets?: {group: string; items: string[]}[];
  gallery?: {image: string; caption?: string}[];
}

export const FRONT_MATTER_SECTIONS: FrontMatterSection[] = [
  {
    id: 'cover',
    label: 'ముఖచిత్రం',
    emoji: '📘',
    title: '2వ తరగతి · సెమిస్టర్ – 2 (పాఠ్యపుస్తకం & వర్క్‌బుక్)',
    subtitle: 'తెలుగు లోగిలి – 2 · English – Blossoms – 2 · Maths Magic – 2',
    image: '/images/textbook/front/tb_cover_spread.jpg',
    secondaryImage: '/images/workbook/front/wb_cover_spread.jpg',
    secondaryCaption: '2వ తరగతి · సెమిస్టర్ – 2 వర్క్‌బుక్ (సాధన) ముఖచిత్రం — తెలుగు (1–54) · English (55–120) · Maths (121–184)',
    paragraphs: [
      'ఆంధ్రప్రదేశ్ ప్రభుత్వ పాఠశాల విద్యాశాఖ — సమగ్ర శిక్ష & SCERT AP (LEAP) 2వ తరగతి సెమిస్టర్ 2 పాఠ్యపుస్తకం మరియు అభ్యసన పత్రిక (వర్క్‌బుక్) ఆధారంగా రూపొందించబడింది.',
      'ప్రతి సబ్జెక్టులో పాఠ్యపుస్తకం (Read & Listen) మరియు వర్క్‌బుక్ (Play & Practice) రెండింటినీ కలిపి, ఇంటర్నెట్ లేకుండానే (Offline) ఆడుతూ నేర్చుకునేలా పొందుపరచబడ్డాయి.',
    ],
    subjectTable: [
      {sno: '1.', subject: 'తెలుగు లోగిలి – 2', pages: '1 – 64'},
      {sno: '2.', subject: 'ENGLISH – BLOSSOMS – 2', pages: '65 – 146'},
      {sno: '3.', subject: 'MATHS – MATHS MAGIC – 2', pages: '147 – 322'},
    ],
    bullets: [
      {
        heading: 'ప్రచురణ వివరాలు',
        text: '© Government of Andhra Pradesh, Amaravati · First Published 2020 · Impressions 2021–2026 · Published by Samagra Shiksha & SCERT – AP.',
      },
      {
        heading: 'ఐదు సమగ్ర వికాస రంగాలు',
        text: 'శారీరక అభివృద్ధి · మేధోభివృద్ధి · సామాజిక భావోద్వేగ నైతిక అభివృద్ధి · భాషాభివృద్ధి · సౌందర్యాత్మక సాంస్కృతిక అభివృద్ధి.',
      },
    ],
  },
  {
    id: 'index',
    label: 'విషయసూచిక',
    emoji: '🗂️',
    title: 'తెలుగు లోగిలి – 2వ తరగతి (విషయసూచిక)',
    subtitle: 'సెమిస్టర్ – 2 · పాఠం పేరుపై నొక్కి నేరుగా తెరవండి',
    indexRows: [
      {sno: '9.', title: 'చిచ్చుబుడ్డి', focus: 'చ, డ (చ్చ, డ్డ)', month: 'నవంబరు', page: '1–6', lessonId: 'te-l09'},
      {sno: '10.', title: 'అరటిచెట్టు', focus: 'గ, ట (గ్గ, ట్ట)', month: 'నవంబరు', page: '7–12', lessonId: 'te-l10'},
      {sno: '11.', title: 'అద్దాల బస్సు', focus: 'ద, స (ద్ద, స్స)', month: 'నవంబరు', page: '13–18', lessonId: 'te-l11'},
      {sno: '12.', title: 'కొయ్యగుర్రం', focus: 'య, ర (య్య, ర్ర)', month: 'డిసెంబరు', page: '19–24', lessonId: 'te-l12'},
      {sno: '13.', title: 'మొక్కజొన్న', focus: 'క, న (క్క, న్న)', month: 'డిసెంబరు', page: '25–30', lessonId: 'te-l13'},
      {sno: '14.', title: 'అమ్మమ్మగారిల్లు', focus: 'మ, త (మ్మ, త్త)', month: 'జనవరి', page: '31–36', lessonId: 'te-l14'},
      {sno: '15.', title: 'పాపనవ్వు', focus: 'ల, వ (ల్ల, వ్వ)', month: 'జనవరి', page: '37–42', lessonId: 'te-l15'},
      {sno: '16.', title: 'ఒత్తులబుట్ట', focus: 'ఒత్తుల పునశ్చరణ', month: 'ఫిబ్రవరి', page: '43–48', lessonId: 'te-l16'},
      {sno: '17.', title: 'మ్యావ్ మ్యావ్!', focus: '్‌, సంయుక్తాక్షరాలు', month: 'ఫిబ్రవరి', page: '49–54', lessonId: 'te-l17'},
      {sno: '18.', title: 'కాల చక్రం', focus: 'వారాలు, తిథులు, నక్షత్రాలు', month: 'మార్చి', page: '55–60', lessonId: 'te-l18'},
      {sno: '◆', title: 'పద్యరత్నాలు', focus: 'నైతికవిలువలు', page: '61–62'},
      {sno: '◆', title: 'సూక్తులు', focus: 'నైతికవిలువలు', page: '63'},
      {sno: '◆', title: 'భావనా పటం', focus: 'సమగ్ర సమీక్ష', page: '64'},
    ],
    indexNote: 'ఉపాధ్యాయులకు సూచన: ప్రతి పాఠానికి సూక్తి మరియు ప్రతి రెండు పాఠాలకు ఒక పద్యాన్ని నేర్పించండి. చివరి రెండు పాఠాలకు అన్ని పద్యాలు పునశ్చరణ చేయించాలి.',
  },
  {
    id: 'preface',
    label: 'రాజ్యాంగం & RTE',
    emoji: '📜',
    title: 'భారత రాజ్యాంగం · పౌర విధులు · RTE 2009',
    subtitle: 'విద్యా హక్కు చట్టం మరియు పాఠశాల విలువలు',
    image: '/images/textbook/front/tb_constitution.jpg',
    speakLang: 'te-IN',
    verses: [
      {
        title: 'The Constitution of India — Preamble',
        lang: 'en-IN',
        lines: [
          'WE, THE PEOPLE OF INDIA, having solemnly resolved to constitute India into a SOVEREIGN SOCIALIST SECULAR DEMOCRATIC REPUBLIC and to secure to all its citizens:',
          'JUSTICE — Social, economic and political;',
          'LIBERTY — of thought, expression, belief, faith and worship;',
          'EQUALITY — of status and of opportunity; and to promote among them all',
          'FRATERNITY — assuring the dignity of the individual and the unity and integrity of the Nation;',
          'IN OUR CONSTITUENT ASSEMBLY this twenty-sixth day of November, 1949, do HEREBY ADOPT, ENACT AND GIVE TO OURSELVES THIS CONSTITUTION.',
        ],
      },
    ],
    groupedBullets: [
      {
        group: 'భారత రాజ్యాంగం – పౌర విధులు (విభాగం IV ఎ · అధికరణం 51 A)',
        items: [
          '(ఎ) రాజ్యాంగమునకు బద్ధుడై వుండుట, దాని ఆదర్శాలను, సంస్థలను, జాతీయ పతాకమును, జాతీయ గీతమును గౌరవించుట;',
          '(బి) జాతీయ స్వాతంత్ర్య పోరాటమునకు స్ఫూర్తినిచ్చిన ఉన్నతాదర్శములను మనస్సుయందు ఉంచుకొని వాటిని అనుసరించుట;',
          '(సి) భారత సార్వభౌమత్వం, ఐక్యత, అఖండతను సమర్థించుచు మరియు సంరక్షించుట;',
          '(డి) దేశమును రక్షించుట మరియు కోరినప్పుడు జాతీయ సేవ చేయుట;',
          '(ఇ) భారత ప్రజల మధ్య మత, భాష, ప్రాంతీయ, వర్గ వైవిధ్యములను అధిగమించి, సామరస్యమును, సోదర భావమును పెంపొందించుట, స్త్రీల గౌరవం తగ్గించే ఆచారములను విడనాడుట;',
          '(ఎఫ్) మన ఉమ్మడి సంస్కృతిని, సుసంపన్న సంప్రదాయాలను గౌరవించి రక్షించుట;',
          '(జి) అడవులు, సరస్సులు, నదులు, అడవి జంతువులతో సహా ప్రాకృతిక పరిసరాలను కాపాడి అభివృద్ధి చేయుట మరియు సమస్త జీవుల యెడల కరుణాదృత కలిగి వుండుట;',
          '(హెచ్) శాస్త్రీయ దృక్పథాన్ని, మానవతావాదాన్ని, జిజ్ఞాసను, సంస్కరణ తత్వాన్ని పెంపొందించుకొనుట;',
          '(ఐ) ప్రజల ఆస్తిని సంరక్షించుట, హింసను విడనాడుట;',
          '(జె) ప్రయత్నాలు, సాధనల ఉన్నతస్థాయిలను నిరంతరం అందుకొనునట్లుగా వైయక్తిక, సమిష్టి కార్య రంగాలన్నింటిలో శ్రేష్ఠత కోసం, కృషి చేయుట ప్రాథమిక కర్తవ్యమై వుండవలెను;',
          '(కె) ఆరు నుండి పద్నాలుగు సంవత్సరముల వయస్సు కలిగిన బాలురు లేదా బాలికకు తల్లి తండ్రి లేదా సంరక్షకునిగావున్న వ్యక్తి తనబిడ్డ లేదా సంరక్షణాపాత్రుడు తన సంరక్షణలోని విద్యార్థులకు అవకాశములు కల్పించవలెను.',
        ],
      },
      {
        group: 'ఉచిత నిర్బంధ ప్రాథమిక విద్యాహక్కు చట్టం RTE, 2009',
        items: [
          '6 నుండి 14 సంవత్సరముల పిల్లలందరికి ఉచిత నిర్బంధ ఎలిమెంటరీ విద్యనందించడానికి ఉద్దేశించబడినది. ఇది ఏప్రిల్ 1, 2010 నుండి అమల్లోకి వచ్చింది.',
          'పిల్లలందరికి అందుబాటులో పాఠశాలలను ఏర్పాటుచేయాలి మరియు మౌలిక వసతులు కల్పించాలి.',
          'పిల్లలందరిని వయస్సుకు తగిన తరగతిలో చేర్పించాలి; ప్రత్యేక శిక్షణకు అవకాశం ఇవ్వాలి.',
          'ప్రత్యేక అవసరాలు కల్గిన పిల్లలకు సాధారణ పిల్లలతోపాటు విద్యకొనసాగించడానికి అవకాశాలు ఏర్పాటు చేయాలి.',
          'బడిలో చేర్చుకోడానికి ఎలాంటి పరీక్షలు నిర్వహించరాదు; ఎటువంటి రుసుము, ఛార్జీలు వసూలు చేయరాదు.',
          'బడిలో చేరిన పిల్లల పేరు తీసివేయడం, అదే తరగతిలో కొనసాగించడం చేయరాదు.',
          'పిల్లల్ని శారీరకంగా, మానసికంగా హింసించరాదు; ప్రవేశాన్ని నిరాకరించరాదు.',
          'తగిన అర్హతలున్న వారిని మాత్రమే ఉపాధ్యాయులుగా నియమించాలి.',
          'పిల్లలు నిర్దేశించిన సామర్థ్యాలు సాధించేలా బోధనాభ్యసనం, మూల్యాంకనం ఉండాలి.',
          'ఎలిమెంటరీ విద్య పూర్తయ్యేవరకు పిల్లలకు ఎలాంటి బోర్డు పరీక్షలు నిర్వహించరాదు.',
          'బలహీన వర్గాలకు, ప్రతికూల పరిస్థితులను ఎదుర్కొంటున్న పిల్లలు ఏ విధమైన వివక్షతకు గురికాకుండా చూడాలి.',
          'భయం, ఆందోళనకు గురిచేయని రీతిలో పిల్లల సర్వతోముఖాభివృద్ధికి తోడ్పడే పాఠ్యప్రణాళిక రూపొందించాలి.',
        ],
      },
    ],
  },
  {
    id: 'telugu-talli',
    label: 'మా తెలుగు తల్లి',
    emoji: '🪔',
    title: 'మా తెలుగు తల్లి',
    subtitle: 'రచన: శంకరంబాడి సుందరాచారి',
    image: '/images/textbook/front/tb_telugu_talli.jpg',
    speakLang: 'te-IN',
    verses: [
      {
        title: 'మా తెలుగు తల్లి (Maa Telugu Talli)',
        lang: 'te-IN',
        author: '— శంకరంబాడి సుందరాచారి',
        audioSrc: '/audio/telugu-thalli.mp3',
        lines: [
          'మా తెలుగు తల్లికి మల్లెపూదండ',
          'మా కన్నతల్లికి మంగళారతులు',
          'కడుపులో బంగారు కనుచూపులో కరుణ',
          'చిరునవ్వులో సిరులు దొరలించు మా తల్లి',
          'గలగలా గోదారి కదలిపోతుంటేను',
          'బిరబిరా కృష్ణమ్మ పరుగులిడుతుంటేను',
          'బంగారు పంటలే పండుతాయి',
          'మురిపాల ముత్యాలు దొరలుతాయి',
          'అమరావతీ నగర అపురూప శిల్పాలు',
          'త్యాగయ్య గొంతులో తారాడు నాదాలు',
          'తిక్కయ్య కలములో తియ్యందనాలు',
          'నిత్యమై, నిఖిలమై నిలిచియుండేదాక',
          'రుద్రమ్మ భుజశక్తీ, మల్లమ్మ పతిభక్తి',
          'తిమ్మరుసు ధీయుక్తి, కృష్ణరాయల కీర్తి',
          'మా చెవుల రింగుమని మారుమ్రోగేదాక',
          'నీ ఆటలే ఆడుతాం – నీ పాటలే పాడుతాం',
          'జై తెలుగు తల్లీ! జై తెలుగు తల్లీ! జై తెలుగు తల్లీ!',
        ],
      },
    ],
  },
  {
    id: 'songs',
    label: 'గీతాలు, ప్రతిజ్ఞ',
    emoji: '🇮🇳',
    title: 'వందేమాతరం · జాతీయ గీతం · ప్రతిజ్ఞ',
    subtitle: 'తెలుగు & English · పింగళి వెంకయ్య గారి రూపకల్పన',
    image: '/images/front/flag.jpg',
    secondaryImage: '/images/front/pingali.jpg',
    secondaryCaption:
      'పింగళి వెంకయ్య (1876 ఆగస్టు 2న కృష్ణా జిల్లాలోని భట్లపెనుమర్రులో జన్మించారు). 1921లో విజయవాడ కాంగ్రెస్ సమావేశంలో గాంధీజీకి జెండా నమూనాను సమర్పించి త్రివర్ణ పతాకాన్ని రూపొందించారు.',
    verses: [
      {
        title: 'వందేమాతరం (Telugu)',
        lang: 'te-IN',
        author: '— బంకించంద్ర ఛటర్జీ',
        audioSrc: '/audio/vande-mataram.mp3',
        lines: [
          'వందేమాతరం! సుజలాం సుఫలాం మలయజ శీతలాం,',
          'సస్యశ్యామలాం మాతరం! వందేమాతరం!',
          'శుభ్రజ్యోత్స్న పులకితయామినీం,',
          'ఫుల్ల కుసుమిత ద్రుమదల శోభినీం',
          'సుహాసినీం సుమధుర భాషిణీం,',
          'సుఖదాం వరదాం మాతరం! వందేమాతరం!',
        ],
      },
      {
        title: 'Vande Mataram (English)',
        lang: 'en-IN',
        author: '— Bankimchandra Chatterji',
        audioSrc: '/audio/vande-mataram.mp3',
        lines: [
          'Vande Mataram! Sujalam, suphalam, malayaja shitalam,',
          'Shasyashyamalam, Mataram! Vande Mataram!',
          'Shubhrajyotsna pulakitayaminim,',
          'Phullakusumita drumadala shobhinim,',
          'Suhasinim sumadhura bhashinim,',
          'Sukhadam varadam, Mataram! Vande Mataram, Vande Mataram!',
        ],
      },
      {
        title: 'జాతీయ గీతం (జనగణమన)',
        lang: 'te-IN',
        author: '— రవీంద్రనాథ్ ఠాగూర్',
        audioSrc: '/audio/jana-gana-mana.mp3',
        lines: [
          'జనగణమన అధినాయక జయహే! భారత భాగ్యవిధాతా!',
          'పంజాబ, సింధు, గుజరాత, మరాఠా, ద్రావిడ, ఉత్కళ, వంగ!',
          'వింధ్య, హిమాచల, యమునా, గంగా! ఉచ్ఛల జలధి తరంగ!',
          'తవ శుభనామే జాగే! తవ శుభ ఆశిష మాగే! గాహే తవ జయగాథా!',
          'జనగణ మంగళదాయక జయహే! భారత భాగ్య విధాతా!',
          'జయహే! జయహే! జయహే! జయ జయ జయ జయహే!!',
        ],
      },
      {
        title: 'Our National Anthem (English)',
        lang: 'en-IN',
        author: '— Rabindranath Tagore',
        audioSrc: '/audio/jana-gana-mana.mp3',
        lines: [
          'Jana-gana-mana-adhinayaka jaya he, Bharata-bhagya-vidhata',
          'Panjaba-Sindhu-Gujarata-Maratha, Dravida-Utkala-Banga',
          'Vindhya-Himachala-Yamuna-Ganga, uchchala-jaladhi-taranga',
          'Tava Subha name jage, tava subha asisa mage, gahe tava jaya-gatha.',
          'Jana-gana-mangala-dayaka jaya he, Bharata-bhagya-vidhata.',
          'Jaya he, Jaya he, Jaya he, jaya jaya jaya jaya he.',
        ],
      },
      {
        title: 'ప్రతిజ్ఞ (Telugu)',
        lang: 'te-IN',
        author: '— పైడిమర్రి వెంకట సుబ్బారావు',
        audioSrc: '/audio/pledge-telugu.mp3',
        lines: [
          '“భారతదేశం నా మాతృభూమి. భారతీయులందరూ నా సహోదరులు.',
          'నేను నా దేశాన్ని ప్రేమిస్తున్నాను. సుసంపన్నమైన, బహువిధమైన నా దేశ వారసత్వ సంపద నాకు గర్వకారణం.',
          'దీనికి అర్హత పొందడానికై సర్వదా నేను కృషి చేస్తాను.',
          'నా తల్లిదండ్రుల్ని, ఉపాధ్యాయుల్ని, పెద్దలందర్నీ గౌరవిస్తాను. ప్రతివారితోనూ మర్యాదగా నడుచుకొంటాను. జంతువులపట్ల దయతో ఉంటాను.',
          'నా దేశంపట్ల, నా ప్రజలపట్ల సేవానిరతితో ఉంటానని ప్రతిజ్ఞ చేస్తున్నాను.',
          'వారి శ్రేయోభివృద్ధే నా ఆనందానికి మూలం.”',
        ],
      },
      {
        title: 'National Pledge (English)',
        lang: 'en-IN',
        author: '— Pydimarri Venkata Subba Rao',
        audioSrc: '/audio/pledge-english.mp3',
        lines: [
          '“India is my country. All Indians are my brothers and sisters.',
          'I love my country and I am proud of its rich and varied heritage. I shall always strive to be worthy of it.',
          'I shall give my parents, teachers and all elders respect, and treat everyone with courtesy. I shall be kind to animals.',
          'To my country and my people, I pledge my devotion. In their well-being and prosperity alone lies my happiness.”',
        ],
      },
    ],
  },
  {
    id: 'gandhi',
    label: 'NEP & గాంధీజీ',
    emoji: '🕊️',
    title: 'NEP-2020 & NCF-FS 2022 · గాంధీజీ తలిస్మాన్',
    subtitle: 'భాషా విద్య దృక్పథం మరియు ఆత్మపరిశీలన సూత్రం',
    image: '/images/front/gandhi.jpg',
    speakLang: 'te-IN',
    paragraphs: [
      'ఈ 2వ తరగతి భాషా పాఠ్యపుస్తకం జాతీయ విద్యా విధానం NEP-2020, ప్రాథమిక దశకు సంబంధించిన NCF-FS-2022 మరియు NIPUN భారత్ మిషన్ నిర్దేశించిన అభ్యాస అంచనాలకు అనుగుణంగా రూపొందించబడింది. 1వ తరగతిలో ఏర్పడిన భాషా పునాదులను ఆధారంగా చేసుకొని, పిల్లలు వినడం, మాట్లాడటం, చదవడం, రాయడం వంటి నైపుణ్యాలను ఆనందకరమైన, కృత్యాధారిత అభ్యసన విధానంలో బలోపేతం చేయడమే ఈ పుస్తకం యొక్క లక్ష్యం.',
      'గాంధీజీ తలిస్మాన్ (ఆత్మపరిశీలన సూత్రం): “నేను మీకు ఒక తలిస్మాన్ ఇస్తాను. మీరు ఎప్పుడైనా సందిగ్ధంలో ఉన్నప్పుడు లేదా మీ స్వార్థం అధికమైనప్పుడు మీరు చూసిన అత్యంత పేదవాడు, అత్యంత బలహీనుడైన వ్యక్తి ముఖాన్ని గుర్తు చేసుకొని, మీరు తీసుకొనే నిర్ణయం ఆ వ్యక్తికి ఏమైనా ఉపయోగపడుతుందా? తన జీవితంపై నియంత్రణ పొందే అవకాశం కలుగుతుందా? అని మిమ్మల్ని మీరే ప్రశ్నించుకోండి. అప్పుడు మీ సందేహాలు తీరిపోతాయి, స్వార్థం కరిగిపోతుంది.”',
    ],
  },
  {
    id: 'domains',
    label: '5 రంగాలు',
    emoji: '🌈',
    title: 'సమగ్రాభివృద్ధి – ఐదు రంగాలు',
    subtitle: 'Holistic Development of Class 2 Learners',
    speakLang: 'te-IN',
    bullets: [
      {
        heading: '1. శారీరక అభివృద్ధి (Physical Development)',
        text: 'శారీరక చలనాలు, బలం, సమతుల్యత, చేతి–కంటి సమన్వయం. ఉదా: గీతలు గీయడం, రంగులు నింపడం, ఆకారాలు కత్తిరించి అతికించడం, ఆటల ద్వారా దూకడం, పరిగెత్తడం.',
      },
      {
        heading: '2. మేధోభివృద్ధి (Cognitive Development)',
        text: 'ఆలోచనా శక్తి, తర్కం, సమస్య పరిష్కారం. ఉదా: చిత్రాలను పరిశీలించి ప్రశ్నలకు సమాధానాలు చెప్పడం, సరిపోల్చడం, వర్గీకరణ చేయడం, ఆకారాలు గుర్తించడం.',
      },
      {
        heading: '3. సామాజిక భావోద్వేగ నైతిక అభివృద్ధి (Socio-Emotional & Ethical)',
        text: 'తమ భావాలను గుర్తించడం, ఇతరులతో కలిసి పనిచేయడం, విలువలు నేర్చుకోవడం. ఉదా: కథలు, నైతిక విలువలపై చర్చ, జట్టు ఆటలు, రోల్‌ప్లే, కుటుంబ సంబంధాలు, స్నేహం.',
      },
      {
        heading: '4. భాషాభివృద్ధి (Language & Literacy Development)',
        text: 'వినడం, మాట్లాడడం, చదవడం, రాయడం నైపుణ్యాలు. ఉదా: కథలు వినడం, చెప్పడం, పదాలు చదవడం, వాక్యాలు రాయడం, పాటలు, పద్యాలు పాడడం.',
      },
      {
        heading: '5. సౌందర్యాత్మక సాంస్కృతిక అభివృద్ధి (Aesthetic & Cultural)',
        text: 'ప్రకృతిని ఆస్వాదించడం, సృజనాత్మకత, కళాత్మక భావన. ఉదా: చిత్రలేఖనం, రంగుల పని, పాటలు, నృత్యం, నాటికలు, మట్టితో బొమ్మలు, హస్తకళలు.',
      },
    ],
  },
  {
    id: 'nipun',
    label: 'NIPUN లక్ష్యాలు',
    emoji: '🎯',
    title: 'NIPUN Lakshyas — 2వ తరగతి (తెలుగు)',
    subtitle: 'పునాది అక్షరాస్యత మరియు సంఖ్యా జ్ఞానం',
    image: '/images/textbook/front/tb_nipun_kids.jpg',
    groupedBullets: [
      {
        group: 'మౌఖిక వ్యక్తీకరణ',
        items: [
          'పిల్లలు తరగతి గదిలో ఉన్న చిత్రాల గురించి సంభాషిస్తారు.',
          'పిల్లలు సంభాషణలో పాల్గొంటూ, ఇతరుల మాటలను వింటారు, ప్రశ్నలను అడుగుతారు.',
          'గేయాలు / పాటలు పాడుతారు.',
          'పిల్లలు కథల్లో, పద్యాల్లో, ముద్రణలోవున్న సుపరిచిత పదాలను తిరిగి చెప్తారు.',
        ],
      },
      {
        group: 'చదవడం',
        items: [
          'పిల్లలు పాఠ్యపుస్తకాలు, కథలను చదివి వాటిని తిరిగి చెబుతారు.',
          'ఇచ్చిన అక్షరాలతో అర్థవంతమైన పదాలను సొంతంగా తయారు చేయగలరు.',
          'వారికి ముందు పరిచయం లేని 4–5 సాధారణ పదాలతో కూడిన చిన్న వాక్యాలను చదవగలరు.',
          'సరళ పదాలతో, గుణింత పదాలతో వున్న 6 నుండి 8 వాక్యాలను అర్థం చేసుకొని స్పష్టంగా చదువుతారు.',
        ],
      },
      {
        group: 'రాయడం',
        items: [
          'పిల్లలు తమ భావాలను సరళ వాక్యాలలో వ్రాయగలుగుతారు.',
          'పిల్లలు 4 లేక 5 చిన్న వాక్యాలను అర్థమయ్యే విధంగా వ్రాస్తారు.',
          'పరిచిత సన్నివేశాన్ని (కథలు, పాటలు) గురించి రాయడంలో గుణింత పదాలను ఉపయోగించి రాస్తారు.',
          'అక్షరం దాని శబ్దం ఉపయోగించి కొత్త పదాలను రాయగలరు. పిల్లలు అవగాహనతో 2 లేదా 3 వాక్యాలు రాస్తారు.',
        ],
      },
    ],
  },
  {
    id: 'goals',
    label: 'లక్ష్యాలు (CG)',
    emoji: '🧭',
    title: 'పాఠ్య ప్రణాళిక లక్ష్యాలు (Curricular Goals)',
    subtitle: 'CG 9 · CG 10 · CG 12 మరియు సామర్థ్యాలు',
    groupedBullets: [
      {
        group: 'CG 9 — సంభాషణ నైపుణ్యాలు (ఇంటి భాష / పాఠశాల భాష)',
        items: [
          'C 9.1: ఇంటి/పాఠశాల భాషలో శ్రద్ధగా వినడం మరియు అర్థం చేసుకోవడం.',
          'C 9.2: సరళమైన పాటలు మరియు పద్యాలను స్వయంగా సృష్టించడం.',
          'C 9.3: సరళంగా మరియు అర్థవంతంగా సంభాషించడం.',
          'C 9.4: సంక్షిప్తమైన మౌఖిక సూచనలను అర్థం చేసుకొని, ఇతరులకు స్పష్టంగా చెప్పడం.',
          'C 9.5: చెప్పిన లేదా చదివి వినిపించిన కథను అర్థం చేసుకోవడం.',
          'C 9.6: స్పష్టమైన కథాక్రమంతో చిన్న కథలను చెప్పడం.',
          'C 9.7: రోజువారీ అవసరాలకు సరిపడే పదజాలాన్ని ఉపయోగించడం.',
        ],
      },
      {
        group: 'CG 10 — మాతృభాషలో చదవడం మరియు రాయడం',
        items: [
          'C 10.1: వివిధ రకాల పిల్లల పుస్తకాలను చదవాలనే ఆసక్తి చూపడం.',
          'C 10.2: పుస్తక నిర్మాణం, ముద్రణ దిశ, పదాల భావన మరియు ప్రాథమిక విరామ చిహ్నాలను గుర్తించడం.',
          'C 10.3: మాతృభాషలో అక్షరాలు/అక్షరాలను మరియు వాటి ధ్వనులను గుర్తించడం.',
          'C 10.4: ధ్వనులు లేదా అక్షరాలను కలిపి, విడదీసి సరళమైన పదాలను చదవడం.',
          'C 10.5: చిన్న వాక్యాలు మరియు పాఠ్యాంశాలను అర్థంతో చదవడం.',
          'C 10.6: అక్షరాలు/అక్షరాలను సరైన ఆకారంలో వ్రాసి, సరళమైన పదాలను వ్రాయడం.',
          'C 10.7: చిన్న వార్తలు, సూచనలు, వంటలు చేసే విధానాలు వంటి ఉపయోగకరమైన పాఠ్యాంశాలను అర్థం చేసుకోవడం.',
          'C 10.8: పరిచయమైన అవసరాల కోసం చిన్న వాక్యాలు మరియు చిన్న పేరాలు వ్రాయడం.',
          'C 10.9: ఆనందం మరియు సమాచార అవసరాల కోసం వివిధ పుస్తకాలను ఎంపిక చేసుకుని చదవడం.',
        ],
      },
      {
        group: 'CG 12 — దృశ్య మరియు ప్రదర్శనా కళలు',
        items: [
          'C 12.1: వివిధ పదార్థాలు మరియు పరికరాలతో రెండు మరియు మూడు కొలతల కళారూపాలను సృష్టించడం.',
          'C 12.2: స్వరం, శరీరం, స్థలం మరియు వస్తువులను ఉపయోగించి సంగీతం, నాటకం, నృత్యం చేయడం.',
          'C 12.3: కళల ద్వారా ఆలోచనలు మరియు భావాలను ఊహాశక్తితో వ్యక్తపరచడం.',
          'C 12.4: కళా కార్యకలాపాల్లో సహకారంతో పాల్గొనడం.',
          'C 12.5: స్థానిక సంస్కృతి, వారసత్వం మరియు వివిధ కళారూపాలను ఆస్వాదించడం.',
        ],
      },
    ],
  },
  {
    id: 'competencies',
    label: 'సామర్థ్యాలు',
    emoji: '✅',
    title: 'సాధించవలసిన సామర్థ్యాలు',
    subtitle: 'వినండి–మాట్లాడండి · చదవండి · రాయండి · సృజనాత్మకత',
    groupedBullets: [
      {
        group: 'I. వినండి – మాట్లాడండి',
        items: [
          'పరిచితమైన కథలు, పాటలు, సంభాషణలు విని అర్థం చేసుకోవాలి.',
          'విన్న అంశం గురించి ఎవరు? ఏమిటి? ఎక్కడ? వంటి ప్రశ్నలకు సమాధానాలు ఇవ్వగలగాలి.',
          'సూచనలు విని అర్థం చేసుకొని ఆ ప్రకారం చేయగలగాలి.',
          'వింటున్నప్పుడు అక్షరాల మధ్య, ధ్వని భేదాలను గుర్తించగలగాలి.',
          'తెలిసిన, చూసిన వాటి గురించి స్వేచ్ఛగా మాట్లాడగలగాలి.',
          'చిత్రాల ఆధారంగా ఎవరున్నారు? ఏం జరుగుతోంది? ఏం చేస్తున్నారు? వంటి అంశాలు చెప్పగలగాలి.',
          'వర్ణమాల, సరళపదాలను, గుణింతాలను, ద్విత్వాలను, సంయుక్తాలను స్పష్టంగా పలకగలగాలి.',
        ],
      },
      {
        group: 'II. చదవండి',
        items: [
          'గేయాలు, పాటలు వంటి వాటిలో వాక్యాలను గుర్తించగలగాలి.',
          'ఇచ్చిన అంశంలో గుణింత, ఒత్తు పదాలను వాటిలోని అక్షరాలను గుర్తించగలగాలి.',
          'పదాలలోని అక్షరాలను వర్ణమాల చార్టులో గుర్తించగలగాలి.',
          'సరళపదాలు, గుణింతాలను, ద్విత్వాలను, సంయుక్తాలను, సరళమైన వాక్యాలను ధారాళంగా చదవగలగాలి.',
          'చదువుతున్న పదాలలో గుణింత, ఒత్తు అక్షరాలను గుర్తించి గళ్లలో రాయగలగాలి.',
          'చిత్రాలతో పదాలను జతచేయగలగాలి.',
        ],
      },
      {
        group: 'III. రాయండి',
        items: [
          'నేర్చుకున్న అక్షరాలను ఉపయోగించి సొంతంగా పదాలను రాయగలగాలి.',
          'వర్ణమాల ఆధారంగా సరళపదాలు రాయగలగాలి.',
          'పట్టికల ఆధారంగా నూతన పదజాలాన్ని రాయగలగాలి.',
          'గుణింతాలను, ద్విత్వాలను, సంయుక్తాలను తప్పుల్లేకుండా, అందంగా రాయగలగాలి.',
          'ఉక్తలేఖనం రాయగలగాలి.',
        ],
      },
      {
        group: 'IV. సృజనాత్మకత',
        items: [
          'గేయాలను అభినయంతో పాడాలి.',
          'చిత్రాలు గీసి, రంగులు వేసి పదాలు రాయగలగాలి.',
          'సూచనలకు తగిన విధంగా అభినయం చేయగలగాలి.',
        ],
      },
    ],
  },
  {
    id: 'padyalu',
    label: 'పద్యరత్నాలు',
    emoji: '🎶',
    title: 'పద్యరత్నాలు — నైతిక విలువలు (పుటలు 61–62)',
    subtitle: 'తెలిసి మెలగ మేలు తెలుగు బాల!',
    speakLang: 'te-IN',
    verses: [
      {
        title: '1. ఆటపాటలతో చదువు',
        lang: 'te-IN',
        lines: [
          'ఆటపాటతోడ హాయిగా చదువంగ',
          'చదువు తలల కెక్కు ఛాత్రులకును',
          'ఆటపాట లెపుడు ఆరోగ్య మందించు',
          'తెలిసి మెలగ మేలు తెలుగు బాల.',
        ],
      },
      {
        title: '2. నిజాయితీ',
        lang: 'te-IN',
        lines: [
          'ప్రక్కనున్న వారి వస్తువులను చూచి',
          'దొంగిలించు బుద్ధి దోషమగును',
          'ప్రక్క వారి సొమ్ము పామని భావించి',
          'తెలిసి మెలగ మేలు తెలుగు బాల.',
        ],
      },
      {
        title: '3. స్నేహభావం',
        lang: 'te-IN',
        lines: [
          'జగడమాడరాదు జతనున్న వారితో',
          'స్నేహ భావమెపుడు చెదరరాదు',
          'కలుపుగోలు తనము ఘనతను గూర్చును',
          'తెలిసి మెలగ మేలు తెలుగు బాల.',
        ],
      },
      {
        title: '4. పెద్దల పట్ల వినయం',
        lang: 'te-IN',
        lines: [
          'పెద్ద వారి పట్ల వినయమ్ము చూపంగ',
          'బలము పెరుగుచుండు బాగుగాను',
          'అధిక కీర్తి గలుగు నాయువు వర్ధిల్లు',
          'తెలిసి మెలగ మేలు తెలుగు బాల.',
        ],
      },
    ],
    gallery: [
      {image: '/images/textbook/telugu/back/poem_1_play.jpg', caption: 'ఆటపాటతోడ హాయిగా చదువంగ'},
      {image: '/images/textbook/telugu/back/poem_2_honesty.jpg', caption: 'నిజాయితీ — ఇతరుల వస్తువులను ఆశించరాదు'},
      {image: '/images/textbook/telugu/back/poem_3_friendship.jpg', caption: 'జగడమాడరాదు జతనున్న వారితో'},
      {image: '/images/textbook/telugu/back/poem_4_respect.jpg', caption: 'పెద్ద వారి పట్ల వినయమ్ము చూపంగ'},
    ],
  },
  {
    id: 'sookthulu',
    label: 'సూక్తులు & అంకెలు',
    emoji: '🌟',
    title: 'సూక్తులు & తెలుగు అంకెలు 11–20 (పుట 63)',
    subtitle: 'మంచి అలవాట్లు మరియు సంఖ్యా సాధన',
    secondaryImage: '/images/textbook/telugu/back/telugu_numerals_11_20.jpg',
    secondaryCaption: 'తెలుగు అంకెలను నేర్చుకుందాం... (11 – 20)',
    speakLang: 'te-IN',
    groupedBullets: [
      {
        group: 'సూక్తులు (Moral Quotes)',
        items: [
          'అభ్యాసం ద్వారానే జ్ఞానం వస్తుంది.',
          'లక్ష్యాన్ని చేరుకోవాలంటే నిరంతరం కృషి చేస్తూ ఉండాలి.',
          'కష్టపడే వారికి తప్పకుండా ఫలితం దక్కుతుంది.',
          'పట్టుదల ఉంటే ఏదైనా సాధించగలరు.',
          'మన ప్రవర్తనే మనకు మిత్రుల్ని, శత్రువుల్ని చేస్తుంది.',
          'చెప్పటం కంటే చేసి చూపడం మేలు.',
          'పువ్వులోని వాసన, మనిషిలోని ప్రతిభ ఎంత దాచిన దాగవు.',
          'ప్రపంచాన్ని మార్చగల శక్తివంతమైన ఆయుధం చదువు ఒక్కటే.',
          'నీకు సాయం చేసిన వారిని ఎప్పటికీ మర్చిపోవద్దు.',
          'చీమలను చూసి క్రమశిక్షణ నేర్చుకో.',
          'విద్య నీడ లాంటిది. దాన్ని మన నుంచి ఎవరూ వేరు చేయలేరు.',
          'ధైర్య సాహసాలు మనిషి విజయానికి సోపానాలు.',
        ],
      },
    ],
  },
  {
    id: 'mindmap-te',
    label: 'భావనాపటం',
    emoji: '🧠',
    title: '2వ తరగతి తెలుగు — భావనాపటం (పుట 64)',
    subtitle: 'భాషాభివృద్ధి & 10 పాఠ్యాంశాల సమగ్ర సమీక్ష',
    image: '/images/textbook/telugu/back/te_mindmap.jpg',
    speakLang: 'te-IN',
    groupedBullets: [
      {
        group: '6 ముఖ్య భాషా వికాస రంగాలు',
        items: [
          '1. మౌఖిక భాష – సంభాషణ: రోజువారీ సన్నివేశాలలో తేలికగా సంభాషించడం, 3–4 దశల మౌఖిక సూచనలను అనుసరించడం.',
          '2. సృజనాత్మకత & సౌందర్యాత్మక వ్యక్తీకరణ: కవితలు, పాటలు, కథలను ఆస్వాదించి సొంతంగా వ్యక్తీకరించడం.',
          '3. పఠన నైపుణ్యాలు: చిన్న కథలు, పాఠ్య భాగాలను సరైన ఉచ్చారణ, విరామాలతో చదవడం.',
          '4. ధ్వనుల అవగాహన: పదాలలో ధ్వనులను విడదీయడం, కలపడం, ధ్వనుల (ఫోనిక్స్) అవగాహన.',
          '5. రచనా నైపుణ్యాలు: పరిచయమైన అంశాలపై చిన్న పేరాగ్రాఫ్, చిన్న కథలు, విరామ చిహ్నాల వినియోగం.',
          '6. పఠన అలవాట్లు – పదజాలం: రోజువారీ సంభాషణ పదజాలం, కొత్త పదాల అర్థం ఊహించడం, బాలల పుస్తకాల పఠనం.',
        ],
      },
      {
        group: 'పాఠ్యాంశాలు (పాఠం 9 – 18)',
        items: [
          'చిచ్చుబుడ్డి · అరటిచెట్టు · అద్దాల బస్సు · కొయ్యగుర్రం · మొక్కజొన్న · అమ్మమ్మగారిల్లు · పాపనవ్వు · ఒత్తులబుట్ట · మ్యావ్ మ్యావ్! · కాలచక్రం',
        ],
      },
    ],
  },
  {
    id: 'en-index',
    label: 'English Contents',
    emoji: '📑',
    title: 'Blossoms-2 · English Reader (Contents)',
    subtitle: 'Class 2 Semester 2 · Pages 65–148 · Tap a unit to open',
    speakLang: 'en-IN',
    indexRows: [
      {sno: '3.1', title: 'Healthy Foods - Healthy Habits', focus: 'Unit 3 · Health and Nature', month: 'November', page: '67–78', lessonId: 'en-u3-1'},
      {sno: '3.2', title: 'Our Friends in Nature', focus: 'Unit 3 · Health and Nature', month: 'November', page: '79–89', lessonId: 'en-u3-2'},
      {sno: '4.1', title: 'Our Festivals', focus: 'Unit 4 · Our Celebrations', month: 'December', page: '90–99', lessonId: 'en-u4-1'},
      {sno: '4.2', title: "Ravi's Birthday", focus: 'Unit 4 · Our Celebrations', month: 'December', page: '100–107', lessonId: 'en-u4-2'},
      {sno: '5.1', title: "My Grandpa's Village", focus: 'Unit 5 · Our Community and People', month: 'December', page: '108–118', lessonId: 'en-u5-1'},
      {sno: '5.2', title: 'Our Helpers', focus: 'Unit 5 · Our Community and People', month: 'January', page: '119–127', lessonId: 'en-u5-2'},
      {sno: '6.1', title: 'Our Fair', focus: 'Unit 6 · Things and Vehicles', month: 'February', page: '128–136', lessonId: 'en-u6-1'},
      {sno: '6.2', title: 'Wheels on the Bus...', focus: 'Unit 6 · Things and Vehicles', month: 'February', page: '137–147', lessonId: 'en-u6-2'},
      {sno: '◆', title: 'Revision & Mind Map', focus: 'Review', month: 'Mar & Apr', page: '148'},
    ],
    indexNote: 'Teacher Corner QR: S2N1R4 · Student Corner QR: P2Q6F7 · Blossoms-2 Semester-2 Reader (AP SCERT).',
  },
  {
    id: 'en-nipun',
    label: 'English NIPUN & NEP',
    emoji: '🎯',
    title: 'NIPUN Lakshyas & NEP 2020 — Class 2 English',
    subtitle: 'Blossoms-2 · Pages 66–68',
    image: '/images/textbook/front/en_nipun_kids.jpg',
    speakLang: 'en-IN',
    paragraphs: [
      'This Grade 2 Language textbook is developed in alignment with the National Education Policy (NEP) 2020, the National Curriculum Framework for the Foundational Stage (NCF-FS) 2022 and the learning expectations of the NIPUN Bharat Mission.',
      'NOTE: NIPUN is a mission focused on achieving foundational literacy and numeracy. It has set specific targets for students in primary classes to achieve by the end of the academic year.',
    ],
    groupedBullets: [
      {
        group: 'NIPUN Lakshyas — Subject: English (Class 2)',
        items: [
          'Oral Language: Converses and talks about the print in the classroom.',
          'Oral Language: Engages in conversation to ask questions and listens to others.',
          'Oral Language: Recites songs/poems.',
          'Oral Language: Repeats familiar words occurring in stories/poems/print etc.',
          'Reading: Reads and narrates/re-tells the stories from children’s textbook.',
          'Reading: Reads small sentences consisting of at least 4–5 simple words from the textbook.',
          'Reading: Uses sound symbol correspondence to read new words.',
          'Writing: Writes 4 to 5 short sentences with legible writing.',
          'Writing: Uses sound symbol correspondence to write words with invented spellings.',
        ],
      },
      {
        group: 'CG-9 — Effective communication skills in two languages',
        items: [
          'C-9.1 Listens to and appreciates simple songs, rhymes, and poems.',
          'C-9.2 Creates simple songs and poems on their own.',
          'C-9.3 Converses fluently and can hold a meaningful conversation.',
          'C-9.4 Understands oral instructions for a complex task and gives clear oral instructions to others.',
          'C-9.5 Comprehends narrated/read-out stories and identifies characters, storyline and author message.',
          'C-9.6 Narrates short stories with clear plot and characters.',
          'C-9.7 Knows and uses enough words for day-to-day interactions and guesses meaning of new words.',
        ],
      },
      {
        group: 'CG-11 — Begin to read and write in Language 2 (L2)',
        items: [
          'C-11.1 Develops phonological awareness and blends phonemes/syllables into words and segments them.',
          'C-11.2 Recognises most frequently occurring letters of the alphabet and reads/writes simple words and sentences.',
        ],
      },
      {
        group: 'Holistic Development of Children — Five Domains (Page 68)',
        items: [
          '1. Physical Development: Cutting, pasting, colouring, drawing, tracing, jumping, running, walking with balance.',
          '2. Socio-Emotional and Ethical Development: Group collage, role play, talking about family, friends and feelings.',
          '3. Cognitive Development: Observing pictures, answering questions, matching words with pictures, nature walk.',
          '4. Language and Literacy Development: Story listening & retelling, reading simple words/sentences, singing rhymes.',
          '5. Aesthetic and Cultural Development: Drawing & colouring, identifying colours of leaves/flowers, creative collage.',
        ],
      },
    ],
  },
  {
    id: 'en-mindmap',
    label: 'English Mind Map',
    emoji: '🧠',
    title: 'Mind Map — Blossoms-2 English (Page 148)',
    subtitle: 'Language Development · Complete Semester 2 Overview',
    image: '/images/textbook/english/back/en_mindmap.jpg',
    speakLang: 'en-IN',
    groupedBullets: [
      {
        group: 'Oral Language & Communication',
        items: [
          'Converse fluently in day-to-day situations',
          'Follow complex oral instructions (3–4 steps)',
          'Give clear oral instructions to others',
          'Use appropriate vocabulary in conversations',
        ],
      },
      {
        group: 'Creative & Aesthetic Expression (Songs, Rhymes, Art)',
        items: [
          'Appreciate poems, songs, and stories',
          'Create short poems, songs, and stories',
          'Express ideas and emotions through art, drama, and storytelling',
        ],
      },
      {
        group: 'Reading Skills',
        items: [
          'Read short stories and passages with accuracy and fluency',
          'Use proper pauses and voice modulation',
          'Identify characters, storyline, and author’s idea',
          'Read and understand poems, short news items, instructions and simple notices',
        ],
      },
      {
        group: 'Reading Habits & Vocabulary',
        items: [
          'Use sufficient vocabulary for daily communication',
          'Guess meanings of new words using context',
          "Show interest in reading different types of children's books",
        ],
      },
      {
        group: 'Writing Skills',
        items: [
          'Write a short paragraph on familiar topics',
          'Narrate short stories with clear beginning, events, and ending',
          'Use basic punctuation correctly',
        ],
      },
      {
        group: 'Advanced Phonological Awareness',
        items: [
          'Blend and segment phonemes and syllables',
          'Decode unfamiliar words using known sounds',
        ],
      },
    ],
  },
  {
    id: 'ma-index',
    label: 'Maths Contents',
    emoji: '📑',
    title: 'Maths Magic · గణితంతో గమ్మత్తు (Class 2 · Semester 2)',
    subtitle: 'Pages 149–326 · Maths Magic – 2 Complete! Tap a unit to open',
    speakLang: 'en-IN',
    indexRows: [
      {sno: '4.', title: 'Play with Numbers · సంఖ్యలతో ఆడుకుందాం', focus: 'Hundreds, 3-digit numbers', month: 'Nov, Dec', page: '150–187', lessonId: 'ma-u4'},
      {sno: '5.', title: 'How many Times? · ఎన్ని రెట్లు', focus: 'Multiplication basics', month: 'December', page: '188–225', lessonId: 'ma-u5'},
      {sno: '6.', title: 'Share it · పంచుకుందాం', focus: 'Equal sharing & division', month: 'January', page: '226–245', lessonId: 'ma-u6'},
      {sno: '7.', title: 'Let us Measure · మనం కొలుద్దాం', focus: 'Length, weight, capacity', month: 'February', page: '246–271', lessonId: 'ma-u7'},
      {sno: '8.', title: 'Time · కాలం', focus: 'Clock, days & months', month: 'Feb, Mar', page: '272–301', lessonId: 'ma-u8'},
      {sno: '9.', title: 'Shapes around us · మన చుట్టూ ఉన్న ఆకారాలు', focus: '2D & 3D shapes', month: 'March', page: '302–323', lessonId: 'ma-u9'},
      {sno: '◆', title: 'Mind Map · భావనా పటం', focus: 'Review (CG-8)', page: '324'},
      {sno: '◆', title: 'Multiplication Tables · గుణకార పట్టికలు (11–20)', focus: 'Reference Chart', page: '325'},
      {sno: '◆', title: 'Fundamental Duties & RTE Act, 2009', focus: 'Constitution & Rights', page: '326'},
    ],
    indexNote: 'Teacher Corner QR: B2J3Q8 · Student Corner QR: G5A1W8 · Maths Magic – 2 (AP SCERT Bilingual Edition).',
  },
  {
    id: 'ma-nipun',
    label: 'Maths NIPUN',
    emoji: '🎯',
    title: 'NIPUN Lakshyas — Class 2 Maths',
    subtitle: 'Maths Magic – 2 · Sem 2 Goals (CG-8)',
    paragraphs: [
      'Children develop mathematical understanding and abilities to recognise the world through quantities, shapes, and measures (CG-8).',
    ],
  },
  {
    id: 'ma-mindmap',
    label: 'Maths Mind Map',
    emoji: '🧠',
    title: 'Mind Map — Class 2 Maths Magic (p. 324)',
    subtitle: 'Semester 2 · Chapters 4–9, Curricular Goal CG-8 & Five Domains',
    image: '/images/textbook/maths/back/ma_mindmap.jpg',
    speakLang: 'en-IN',
    groupedBullets: [
      {
        group: 'Curricular Goal CG-8',
        items: [
          'Children develop mathematical understanding and abilities to recognise the world through quantities, shapes, and measures.',
        ],
      },
      {
        group: 'Five Developmental Domains',
        items: [
          'Physical Domain · Cognitive Domain (implicit across outcomes) · Socio Emotional–Ethical Domain · Language–Literacy Domain · Aesthetic–Cultural Domain',
        ],
      },
      {
        group: 'Chapter 4 — Play with Numbers',
        items: [
          'Know the formation of 100 and count in hundreds up to 900.',
          'Say place and face values of digits in a 3-digit number.',
          'Write numbers in expanded and short form; arrange ascending/descending and compare with symbols.',
        ],
      },
      {
        group: 'Chapter 5 — How many Times?',
        items: [
          'Count in equal groups; recognise multiplication as repeated addition.',
          'Construct tables 1–5 and 10; skip counting & table patterns.',
          'Convert multiplication sentences to addition/picture representations and vice versa.',
        ],
      },
      {
        group: 'Chapter 6 — Division',
        items: [
          'Understand division as repeated subtraction and use the ÷ symbol.',
          'Perform division for numbers up to 20 with divisors less than 5 and apply to real life.',
        ],
      },
      {
        group: 'Chapter 7 — Measurements',
        items: [
          'Measure and compare length with non-standard units; see the need for standard blocks/sticks.',
          'Compare vessel capacity (more/less liquid) and order objects from lighter to heavier.',
        ],
      },
      {
        group: 'Chapter 8 — Time',
        items: [
          'Understand the seasons and write seasons & months in order.',
          'Read and draw clock hours and understand directions (North, South, East, West).',
        ],
      },
      {
        group: 'Chapter 9 — Shapes Around Us',
        items: [
          'Identify 3D shapes in real objects and 2D shapes formed by tracing 3D objects.',
          'Make 3D objects from 2D shapes and identify/extend shape, colour, number & alphabet patterns.',
        ],
      },
    ],
  },
  {
    id: 'ma-tables',
    label: 'Tables 11–20',
    emoji: '✖️',
    title: 'Multiplication Tables · గుణకార పట్టికలు (11–20 · p. 325)',
    subtitle: 'Class 2 Maths Magic Back Reference Chart',
    image: '/images/textbook/maths/back/tables_11_20.jpg',
    speakLang: 'en-IN',
    bullets: [
      {
        heading: 'Correction Note',
        text: 'The printed chart on page 325 has a small typo at 16 × 4 = 65. The correct value is 16 × 4 = 64.',
      },
    ],
  },
  {
    id: 'duties-rte',
    label: 'Duties & RTE',
    emoji: '🇮🇳',
    title: 'Fundamental Duties & RTE Act, 2009 (p. 326)',
    subtitle: 'Constitution of India, Part IV A (Article 51A) & Right to Education',
    speakLang: 'en-IN',
    groupedBullets: [
      {
        group: 'Fundamental Duties — Article 51A (It shall be the duty of every citizen of India)',
        items: [
          '(a) To abide by the Constitution and respect its ideals and institutions, the National Flag and the National Anthem;',
          '(b) To cherish and follow the noble ideals which inspired our national struggle for freedom;',
          '(c) To uphold and protect the sovereignty, unity and integrity of India;',
          '(d) To defend the country and render national service when called upon to do so;',
          '(e) To promote harmony and the spirit of common brotherhood amongst all the people of India transcending religious, linguistic and regional or sectional diversities; to renounce practices derogatory to the dignity of women;',
          '(f) To value and preserve the rich heritage of our composite culture;',
          '(g) To protect and improve the natural environment including forests, lakes, rivers and wild life, and to have compassion for living creatures;',
          '(h) To develop the scientific temper, humanism and the spirit of inquiry and reform;',
          '(i) To safeguard public property and to abjure violence;',
          '(j) To strive towards excellence in all spheres of individual and collective activity so that the nation constantly rises to higher levels of endeavour and achievement;',
          '(k) Who is a parent or guardian, to provide opportunities for education to his child or, as the case may be ward between the age of six and fourteen years.',
        ],
      },
      {
        group: 'Right of Children to Free and Compulsory Education (RTE) Act, 2009 (In force 1 April 2010 in AP)',
        items: [
          'Provides free and compulsory education to every child aged 6–14 years.',
          'Ensure availability of schools within reach of children and improve school infrastructure.',
          'Enroll children in age-appropriate classes with no admission test, fees, or charges.',
          'Right to special training to be at par with peers, and facilities for children with special needs.',
          'No removal of name, repetition, holding back, or expulsion until completion of elementary education.',
          'No physical punishment or mental harassment; no board exams before completion of elementary education.',
          'Admission cannot be denied or delayed for lack of transfer/other certificates; children may continue past age 14 to finish elementary school.',
          'No discrimination against backward or marginalized communities; appoint only eligible teachers.',
          'Curriculum and evaluation aligned to constitutional values, keeping the child free of fear and anxiety.',
        ],
      },
    ],
  },
];

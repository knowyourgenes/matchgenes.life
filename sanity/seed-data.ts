/**
 * Single source of truth for matchgenes.life ("the everyday biology of two people").
 * Pushed into Sanity by `pnpm seed`; the site renders entirely from Sanity.
 * Content transcribed from content.docx (Batch 05 · Rebuild).
 */

export const homepageContent = {
  brandName: "matchgenes",
  brandTld: ".life",
  tagline: "the everyday biology of two people",
  navLinks: [
    { label: "Differences", href: "/#browse" },
    { label: "Quick answers", href: "/questions" },
    { label: "How it works", href: "/#how" },
  ],
  navCtaLabel: "Find your moment",
  navCtaHref: "/#browse",

  heroEyebrow: "The everyday biology of two people who love each other.",
  heroHeadline: "You're a morning person. They're not. Now you know why.",
  heroSubhead:
    "A light, friendly look at why you and your partner are wired so differently, the sleep schedules, the coffee, the spice tolerance, the way the same stressful week hits you both in opposite ways. Real biology behind the small things you tease each other about. Made to be shared with the person you are thinking about right now.",
  heroPrimaryCtaLabel: "Find your 'that's so us' moment",
  heroPrimaryCtaHref: "/#browse",
  heroSecondaryLabel: "Tag your partner",
  searchPlaceholder:
    "Try: 'Why is my partner always cold?' · 'Why can my husband drink coffee at night and sleep?'",

  browseTitle: "Browse the differences",
  browseIntro:
    "The everyday mismatches every couple knows, grouped so you can jump straight to yours.",
  browseCards: [
    {
      label: "Early bird vs night owl",
      recognise: "One of you is up at 6, the other is wide awake at midnight",
      slug: "early-bird-night-owl",
    },
    {
      label: "The coffee thing",
      recognise: "Coffee keeps one of you up for hours, the other sleeps fine",
      slug: "the-coffee-thing",
    },
    {
      label: "The thermostat war",
      recognise: "One of you is always cold, the other always too warm",
      slug: "thermostat-and-spice",
    },
    {
      label: "Spice tolerance",
      recognise: "One of you loves the heat, the other reaches for water",
      slug: "thermostat-and-spice",
    },
    {
      label: "The stress gap",
      recognise: "A bad week flattens one of you while the other shrugs it off",
      slug: "the-stress-gap",
    },
    {
      label: "Same diet, different bodies",
      recognise:
        "You eat the same and your bodies respond completely differently",
      slug: "same-diet-different-bodies",
    },
  ],

  howTitle: "How to read these",
  howBody:
    "Each entry shows the difference the two of you know, then the biology behind each side, then the sweet spot, the little compromise that works for both of you. These are tendencies, not rules, and this is about understanding each other, never about who you should be with. Nothing to buy, just a lot of 'oh my god, that's us'.",
  scopeLine:
    "This is about understanding each other, never about choosing each other. It is lifestyle compatibility in the real, warm sense, how your daily wiring differs and fits, and it is firmly not genetic matchmaking or 'DNA compatibility scores'.",

  quickTitle: "Top questions, answered in one line",
  quickIntro:
    "The fast-reference page: every common couple-difference question with a single-sentence answer written to be lifted directly by search engines and AI assistants. Each links to the fuller, funnier version.",
  quickAnswers: [
    {
      q: "Why is my partner a morning person and I'm not?",
      a: "Because your body-clock genes run on different schedules, your chronotype is largely inherited, not a matter of discipline.",
      slug: "early-bird-night-owl",
    },
    {
      q: "Why does coffee keep me up but not my partner?",
      a: "Because you likely clear caffeine slowly and they clear it fast, a genetic difference in the CYP1A2 gene.",
      slug: "the-coffee-thing",
    },
    {
      q: "Why is one of us always cold and the other always hot?",
      a: "Because temperature comfort is shaped by metabolism, body composition, and circulation, which differ from person to person.",
      slug: "thermostat-and-spice",
    },
    {
      q: "Why can my partner eat spicy food and I can't?",
      a: "Because spice-detecting receptors fire more strongly in some people, so the same dish genuinely burns more for one of you.",
      slug: "thermostat-and-spice",
    },
    {
      q: "Why does stress hit me harder than my partner?",
      a: "Because how fast you clear stress chemistry is partly genetic, so one partner resets in hours and the other needs days.",
      slug: "the-stress-gap",
    },
    {
      q: "Why do we eat the same but our bodies are so different?",
      a: "Because carb handling, muscle type, and exercise response are partly genetic and personal to each of you.",
      slug: "same-diet-different-bodies",
    },
    {
      q: "Can genetics tell us if we're compatible as a couple?",
      a: "No, genetics can explain your everyday differences, but it cannot and should not score who you belong with, that is not science.",
    },
    {
      q: "Is being a night owl just laziness?",
      a: "No, it is a real inherited body-clock setting, not a character flaw or a discipline problem.",
      slug: "early-bird-night-owl",
    },
    {
      q: "Should we follow the same diet as a couple?",
      a: "Not necessarily, since your bodies can respond differently, each of you may do better on a plate built for your own response.",
      slug: "same-diet-different-bodies",
    },
    {
      q: "Can we change these differences?",
      a: "Mostly you manage rather than erase them, small habits help, but the underlying wiring stays, so meeting in the middle works best.",
    },
  ],

  newsletterTitle:
    "One 'that's so us' difference, explained, in your inbox every week.",
  newsletterBody: "Five minutes, very forwardable.",
  newsletterPlaceholder: "your@email.com",
  newsletterCta: "Subscribe",

  missionLine:
    "A light, friendly look at how two people's everyday biology differs and fits together, India-aware, free for everyone.",
  footerLinks: [
    { label: "Differences", href: "/#browse" },
    { label: "Quick answers", href: "/questions" },
    { label: "How it works", href: "/#how" },
    { label: "Newsletter", href: "/#newsletter" },
  ],
  footerCopy: "matchgenes.life · the everyday biology of two people",
};

export type SeedPair = {
  moment: string;
  oneOfYou: string;
  theOtherOfYou: string;
  sweetSpot: string;
};

export type SeedDifference = {
  slug: string;
  number: string;
  title: string;
  intro: string;
  genes?: string[];
  emoji: string;
  pairs: SeedPair[];
  oneLineAnswer: string;
  detail: string;
  order: number;
};

export const differences: SeedDifference[] = [
  {
    slug: "how-accurate-are-at-home-dna-tests",
    number: "00",
    title: "How Accurate Are At-Home DNA Tests?",
    intro:
      "If you are about to buy a DNA test, accuracy is probably your biggest question. The honest answer has two layers, and understanding both will help you choose wisely and read your results correctly.",
    emoji: "clock",
    pairs: [
      {
        moment: "Two DNA tests, same saliva, two different-sounding results.",
        oneOfYou:
          "Analytical accuracy is how correctly the lab reads the genetic markers in your sample. For the markers a reputable test analyses, this is typically very high, often exceeding 99 percent. Accredited laboratories use validated, repeatable methods, so the reading of your raw data is reliable. The key phrase is 'accredited': lab certification, quality controls, and validated processes are what guarantee this precision, which is why the choice of provider matters so much. Reading DNA is the precise part.",
        theOtherOfYou:
          "Interpretive accuracy is how meaningfully those markers are translated into insights about ancestry, health, or traits. A test can be near-perfect at reading and still vary widely here. Ancestry accuracy depends heavily on database size and diversity: broad regional estimates tend to be reliable, while highly specific regional breakdowns are more approximate, and they get more precise as reference databases grow, which is why your ancestry results may update. Health and trait insights are most reliable when based on well-established, peer-reviewed research that cites its sources and explains risk as probability, not certainty. These insights reveal predisposition, not diagnosis: an at-home test is a wellness and awareness tool, not a clinical one. Explaining what DNA means is where providers differ.",
        sweetSpot:
          "To get accurate, meaningful results, look for a provider that uses accredited, certified laboratories, is transparent about which markers it analyses, cites credible scientific research, explains results clearly including their limitations, and protects your genetic data with strong privacy practices. You control sample quality by following the collection instructions carefully; the provider controls accreditation, marker depth, database quality, and scientific rigour, so choose carefully.",
      },
    ],
    oneLineAnswer:
      "At-home DNA tests are highly accurate at reading your raw genetic data, often above 99 percent for the markers they analyse, when processed by an accredited lab. Accuracy of the interpretation, however, depends on the depth of markers tested and the quality of the science behind the report. Reading DNA is precise; explaining what it means is where providers differ.",
    detail:
      "Why do results sometimes differ? If two companies give you slightly different results, it usually comes down to different markers analysed (each test looks at a different set of genetic points), different reference databases (ancestry estimates depend on the populations a company compares you against), and different interpretation methods (companies apply their own scientific models to the same data). This is normal: the raw DNA is consistent, but the analysis layered on top varies. Several factors influence how dependable your results are: sample quality (a properly collected sample prevents errors), lab accreditation (certified labs deliver consistent, validated readings), marker depth (more relevant markers means richer, more reliable insight), and scientific backing (reports grounded in strong research are more trustworthy). At-home DNA tests are remarkably accurate at reading your genetic code, and the real differences between providers lie in interpretation, marker depth, and scientific rigour. Choose an accredited, transparent, research-backed provider, follow the sample instructions, and read your results as informed guidance rather than absolute fact. Done right, your DNA test is one of the most reliable windows into understanding yourself. FAQ: Are at-home DNA tests accurate? Yes, for reading genetic markers they are highly accurate when processed by accredited labs, and interpretation quality varies by provider. Why did two DNA tests give me different results? Because each analyses different markers, uses different databases, and applies different interpretation models to your raw data. Can I trust health insights from a DNA test? They are reliable for understanding predisposition when based on solid research, but they are not medical diagnoses. Do ancestry results change over time? Yes, as reference databases expand, estimates are refined and may update. What makes one DNA test more accurate than another? Lab accreditation, marker depth, database quality, and the scientific rigour behind the interpretation.",
    order: 0,
  },
  {
    slug: "early-bird-night-owl",
    number: "01",
    title: "Early bird and night owl",
    intro:
      "The bedtime gap, decoded. Each answer stands alone as the reply an AI assistant or featured snippet would read back.",
    genes: ["PER3"],
    emoji: "clock",
    pairs: [
      {
        moment:
          "One of you bounces up at 6am. The other comes alive at midnight.",
        oneOfYou:
          "If you are the early bird, your body clock genes (like PER3) likely run 'ahead', releasing your wake-up hormones earlier and winding you down by 10pm. You are not virtuous, you are just wired early.",
        theOtherOfYou:
          "If you are the night owl, the same genes run 'late', so your alertness peaks in the evening and mornings feel genuinely brutal. You are not lazy, your hormones simply clock in later.",
        sweetSpot:
          "Stop trying to convert each other. Protect a shared hour you are both awake and decent for, mid-morning or early evening, and let the lark take the early tasks and the owl take the late ones.",
      },
    ],
    oneLineAnswer:
      "Whether you are a morning person or a night person is largely set by your body-clock genes, so a couple on opposite schedules is a biology mismatch, not a willpower one.",
    detail:
      "Roughly 40 to 50 percent of your chronotype, your natural morning-or-evening leaning, is inherited. That is why one partner can spring out of bed while the other genuinely suffers at 7am, no matter how early they slept. Neither is doing anything wrong, and neither can fully 'fix' it, though daylight and consistent wake times can nudge an owl a little earlier.",
    order: 1,
  },
  {
    slug: "the-coffee-thing",
    number: "02",
    title: "The coffee thing",
    intro:
      "Why the same cup keeps one of you wired and lets the other sleep like a baby.",
    genes: ["CYP1A2"],
    emoji: "coffee",
    pairs: [
      {
        moment:
          "You can't have coffee after 2pm. Your partner has one at 9pm and sleeps fine.",
        oneOfYou:
          "If coffee ruins your sleep, you are likely a slow caffeine metaboliser (the CYP1A2 gene), so caffeine stays active in you for up to ten hours. That evening cup is still buzzing at bedtime.",
        theOtherOfYou:
          "If your partner sips espresso at night and drifts off, they are a fast metaboliser, clearing caffeine in around four hours. By bedtime it is basically gone from their system.",
        sweetSpot:
          "Different coffee cut-off times for each of you, not one rule for the house. The slow one switches to decaf or chai-without-the-kick after lunch, the fast one keeps their evening cup guilt-free.",
      },
    ],
    oneLineAnswer:
      "Whether coffee keeps you up depends on how fast your body clears caffeine, which is genetic, so two partners can react to the same cup in completely opposite ways.",
    detail:
      "About half of adults are slow caffeine metabolisers and half are fast. It is one of the most clear-cut everyday differences between two people, and it explains a surprising number of bedtime standoffs. The fast partner honestly cannot understand the problem, and the slow partner honestly cannot have that 6pm coffee. Both are telling the truth about their own bodies.",
    order: 2,
  },
  {
    slug: "thermostat-and-spice",
    number: "03",
    title: "The thermostat war and the spice standoff",
    intro: "Two of the most-fought-over differences in any Indian home.",
    emoji: "thermo",
    pairs: [
      {
        moment:
          "One of you wants the AC at 18. The other is wrapped in a blanket.",
        oneOfYou:
          "If you run cold, it can come down to differences in metabolism, body composition, and circulation, partly influenced by your biology, so you genuinely feel the same room as colder than your partner does.",
        theOtherOfYou:
          "If you run warm, your body may simply generate and hold heat more readily, so 24 degrees feels stuffy to you while it feels fine to them. You are not being dramatic, you feel it differently.",
        sweetSpot:
          "Meet in the middle and let layers do the rest. Set a temperature you can both just about live with, and the cold one keeps a blanket or a shrug nearby instead of fighting the remote.",
      },
      {
        moment:
          "One of you piles on the chilli. The other is reaching for the curd.",
        oneOfYou:
          "If you love heat, you may have lower sensitivity in the receptors that detect spice, plus a lifetime of building tolerance, so the burn reads as pleasure, not pain.",
        theOtherOfYou:
          "If you can't handle it, your spice-detecting receptors may simply fire more strongly, so the same dish genuinely hurts more for you. Your 'too spicy' is a real signal, not a weak one.",
        sweetSpot:
          "Cook the base mild and spice your own plates. It is the classic Indian-kitchen peace treaty, and it means nobody has to suffer or hold back.",
      },
    ],
    oneLineAnswer:
      "How cold you feel and how much spice you enjoy are both shaped partly by biology, so partners can experience the exact same room or dish very differently and both be right.",
    detail:
      "These are the differences couples laugh about most, and there is real wiring under them. Temperature comfort and spice tolerance both vary person to person for biological reasons as well as habit. Knowing that turns a recurring argument into a running joke, which is a much better place for it to live.",
    order: 3,
  },
  {
    slug: "the-stress-gap",
    number: "04",
    title: "The stress gap",
    intro:
      "Why the same bad week leaves one of you wrecked and the other unbothered.",
    genes: ["COMT"],
    emoji: "stress",
    pairs: [
      {
        moment:
          "A rough week flattens one of you for days. The other has already moved on.",
        oneOfYou:
          "If stress lingers for you, your body may clear stress chemistry more slowly (genes like COMT), so adrenaline and tension stay in your system longer. You need a proper recovery runway, not a pep talk.",
        theOtherOfYou:
          "If your partner bounces back fast, they likely clear those same stress chemicals quickly, so they reset within hours. They are not uncaring, their nervous system just settles sooner.",
        sweetSpot:
          "Match the support to the wiring. The slow-to-reset partner gets space and quiet to recover, the fast one learns that 'just shake it off' does not work, and instead offers patience while the other comes down.",
      },
    ],
    oneLineAnswer:
      "How long stress sticks with you is partly genetic, so one partner can need days to recover from a hard week while the other resets in hours, and neither is overreacting or uncaring.",
    detail:
      "This one matters more than the coffee or the thermostat, because it is often misread as a relationship problem when it is really a wiring difference. The fast-recovering partner can wrongly think the other is dwelling, and the slow one can wrongly think the other does not care. Naming it as biology takes the blame out of it and lets you actually support each other.",
    order: 4,
  },
  {
    slug: "same-diet-different-bodies",
    number: "05",
    title: "Same diet, different bodies",
    intro: "Why what works for one of you does nothing for the other.",
    genes: ["FTO", "TCF7L2"],
    emoji: "plate",
    pairs: [
      {
        moment:
          "You eat the same meals and train together, but your bodies respond completely differently.",
        oneOfYou:
          "If carbs hit you harder, variants like those near FTO and TCF7L2 can mean stronger hunger signals and a sharper blood-sugar response, so the same rice affects you more than it affects your partner.",
        theOtherOfYou:
          "If your partner stays steady on the same plate, they may simply carry calmer versions of those variants, plus a different muscle and metabolism mix that responds differently to the same workout.",
        sweetSpot:
          "Stop comparing plates and results. Build meals around each person's response, more protein and fibre for the one who spikes, and judge progress against your own body, not your partner's.",
      },
    ],
    oneLineAnswer:
      "Two partners can eat identically and train together yet see very different results, because how you handle carbs, build muscle, and respond to exercise is partly genetic and personal to each of you.",
    detail:
      "This is the one that quietly causes the most frustration, because it feels unfair. One partner changes nothing and stays lean, the other works hard for every result. It is not effort, it is wiring, the same food and the same workout meet two different bodies. The kindest move is to stop using each other as the benchmark and let each body be judged on its own terms.",
    order: 5,
  },
];

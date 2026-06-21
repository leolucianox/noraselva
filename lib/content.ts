/**
 * Central content store — fictional portfolio of an editorial & portrait
 * photographer (persona: NORA SELVA). All copy is original, written for this
 * project. Images point to Unsplash, rendered B&W via the grayscale filter.
 */

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const site = {
  name: "NORA SELVA",
};

export const nav = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
];

export const hero = {
  title: "NORA SELVA",
  body: "EDITORIAL & PORTRAIT PHOTOGRAPHER BASED IN LISBON, WORKING WORLDWIDE. I MAKE QUIET, INTENTIONAL IMAGES THAT HOLD A FEELING — FOR PEOPLE, BRANDS, AND THE STORIES IN BETWEEN.",
  cta: "BOOK A SESSION",
  image: u("1524504388940-b1c1722653e1", 1600),
};

export const about = {
  marquee: "NORA SELVA — PORTRAIT & EDITORIAL",
  title: ["Photographer &", "Visual Storyteller"],
  body: "I'VE SPENT THE LAST TEN YEARS LEARNING TO SLOW DOWN AND LOOK PROPERLY. MY WORK LIVES BETWEEN EDITORIAL POLISH AND DOCUMENTARY HONESTY — NATURAL LIGHT, REAL EXPRESSIONS, AND COMPOSITIONS THAT BREATHE. WHETHER IT'S A PORTRAIT, A CAMPAIGN, OR A QUIET MORNING ON LOCATION, I'M AFTER THE SAME THING: AN IMAGE THAT STILL FEELS TRUE A YEAR FROM NOW.",
  leftImage: u("1517841905240-472988babdf9", 900),
  portraitImage: u("1507003211169-0a1dd7228f2d", 600),
};

export const services = [
  {
    title: ["Portrait", "Sessions"],
    body: "UNHURRIED, DIRECTED SESSIONS FOR INDIVIDUALS, FOUNDERS, AND CREATIVES. WE FIND YOUR NATURAL ANGLES AND BUILD A SET OF IMAGES THAT ACTUALLY LOOK LIKE YOU — RELAXED, CONFIDENT, AND TIMELESS.",
    image: u("1487412720507-e7ab37603c6f", 1000),
  },
  {
    title: ["Editorial &", "Campaign"],
    body: "CONCEPT-LED SHOOTS FOR MAGAZINES AND BRANDS. FROM MOODBOARD TO FINAL EDIT — STYLING DIRECTION, LOCATION SCOUTING, AND A COHESIVE VISUAL LANGUAGE THAT CARRIES ACROSS PRINT, WEB, AND SOCIAL.",
    image: u("1529626455594-4ff0802cfb7e", 1000),
  },
  {
    title: ["Brand &", "Lookbook"],
    body: "PRODUCT AND LOOKBOOK IMAGERY THAT SELLS WITHOUT SHOUTING. CLEAN, EDITORIAL FRAMING TAILORED TO YOUR RANGE, DELIVERED IN VERSATILE CROPS READY FOR EVERY PLACE YOUR AUDIENCE WILL SEE THEM.",
    image: u("1483985988355-763728e1935b", 1000),
  },
];

export const testimonial = {
  title: "What They're Saying",
  quote:
    "NORA DIDN'T JUST TAKE PHOTOS—SHE CAUGHT THE FEELING WE COULD NEVER QUITE DESCRIBE. THE SHOOT WAS CALM, INTUITIVE, AND GENUINELY FUN, AND THE IMAGES HAVE BECOME THE FACE OF OUR WHOLE BRAND.\"",
  author: "— LILA C., FOUNDER OF SELAH SKINCARE",
};

export const approach = {
  marquee: "WHY WORK WITH ME",
  items: [
    {
      label: "NATURAL LIGHT, HONEST DIRECTION",
      image: u("1507003211169-0a1dd7228f2d", 900),
    },
    {
      label: "AN EDITORIAL EYE ON EVERY FRAME",
      image: u("1487412720507-e7ab37603c6f", 900),
    },
    {
      label: "RELAXED, UNHURRIED SESSIONS",
      image: u("1492562080023-ab3db95bfbce", 900),
    },
    {
      label: "STUDIO OR ON-LOCATION, WORLDWIDE",
      image: u("1469334031218-e382a71b716b", 900),
    },
    {
      label: "FAST, CAREFUL HAND-RETOUCHING",
      image: u("1529626455594-4ff0802cfb7e", 900),
    },
    {
      label: "PRINTS & FULL USAGE RIGHTS INCLUDED",
      image: u("1488161628813-04466f872be2", 900),
    },
  ],
};

export const work = {
  marquee: "SELECTED WORK",
  categories: [
    { id: "portrait", label: "Portrait" },
    { id: "editorial", label: "Editorial" },
    { id: "travel", label: "Travel" },
    { id: "street", label: "Street" },
  ],
  itemsByCategory: {
    portrait: [
      { caption: "Marlowe, Studio", image: u("1500648767791-00dcc994a43e", 900) },
      { caption: "Soft Window Light", image: u("1487412720507-e7ab37603c6f", 900) },
      { caption: "The Founder Series", image: u("1507003211169-0a1dd7228f2d", 900) },
      { caption: "Quiet Confidence", image: u("1488426862026-3ee34a7d66df", 900) },
      { caption: "After Hours", image: u("1524504388940-b1c1722653e1", 900) },
    ],
    editorial: [
      { caption: "Selah — Campaign", image: u("1529626455594-4ff0802cfb7e", 900) },
      { caption: "Issue No. 04", image: u("1483985988355-763728e1935b", 900) },
      { caption: "Form & Texture", image: u("1515886657613-9f3515b0c78f", 900) },
      { caption: "Atelier Light", image: u("1517841905240-472988babdf9", 900) },
      { caption: "Spring Lookbook", image: u("1496747611176-843222e1e57c", 900) },
    ],
    travel: [
      { caption: "Alentejo, Dawn", image: u("1469334031218-e382a71b716b", 900) },
      { caption: "Open Road", image: u("1470225620780-dba8ba36b745", 900) },
      { caption: "Coastal Drift", image: u("1500530855697-b586d89ba3ee", 900) },
      { caption: "High Country", image: u("1501785888041-af3ef285b470", 900) },
      { caption: "Salt & Distance", image: u("1502920917128-1aa500764cbd", 900) },
    ],
    street: [
      { caption: "Lisbon, 7am", image: u("1492562080023-ab3db95bfbce", 900) },
      { caption: "Crossing", image: u("1488161628813-04466f872be2", 900) },
      { caption: "Neon & Rain", image: u("1444723121867-7a241cacace9", 900) },
      { caption: "Corner Light", image: u("1485217988980-11786ced9454", 900) },
      { caption: "Passersby", image: u("1518806118471-f28b20a1d79d", 900) },
    ],
  } as Record<string, { caption: string; image: string }[]>,
};

export const contact = {
  badge: "GET IN TOUCH",
  fields: {
    name: "NAME",
    first: "FIRST NAME",
    last: "LAST NAME",
    email: "EMAIL",
    subject: "SUBJECT",
    message: "MESSAGE",
    submit: "Submit",
  },
};

export const footer = {
  marquee: "AVAILABLE WORLDWIDE — LET'S CREATE",
  photos: [
    { caption: "Portrait", image: u("1492562080023-ab3db95bfbce", 700) },
    { caption: "Editorial", image: u("1488161628813-04466f872be2", 700) },
    { caption: "Still Life", image: u("1528459801416-a9e53bbf4e17", 700) },
    { caption: "On Location", image: u("1488426862026-3ee34a7d66df", 700) },
    { caption: "Travel", image: u("1469334031218-e382a71b716b", 700) },
    { caption: "Detail", image: u("1515886657613-9f3515b0c78f", 700) },
  ],
};

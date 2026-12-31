export type Locale = 'en' | 'ur';

export type RequestGroupId = 'tank-cleaning' | 'installation' | 'plumbing-repairs';
export type ChapterId = 'tank' | 'pipes' | 'bathroom' | 'hot-water';

/**
 * BUSINESS CONSTANTS (sourced from the Google Business Profile brief).
 * Confirm placeholders before publishing live.
 */
export const BUSINESS = {
  nameEn: 'Lahore Tank Cleaner',
  googleListedName: 'Lahore Tank Cleaner',
  /** Confirm Urdu name with owner */
  nameUr: 'لاہور ٹینک کلینر',
  /** Confirm WhatsApp number on Google profile & Facebook page */
  phoneDisplay: '+92 337 4666783',
  phoneTel: 'tel:+923374666783',
  whatsappNumber: '923374666783',
  ratingValue: '5.0',
  reviewCount: 30,
  /** Replace share link with canonical Facebook page URL once confirmed */
  facebookUrl: 'https://www.facebook.com/share/19ZHrrMPFe/',
  /** Replace with direct Google Maps / GBP reviews & write-review links once confirmed */
  googleReviewsUrl:
    'https://www.google.com/search?q=Lahore+Tank+Cleaner+%2B92+337+4666783',
  writeReviewUrl:
    'https://www.google.com/search?q=Lahore+Tank+Cleaner+%2B92+337+4666783+reviews',
  heroDesktopImg: '/assets/aistudio/image_59f2204c.png',
  heroMobileImg: '/assets/aistudio/image_59f2204c.png',
  logoUrl: '/assets/aistudio/9b0236bd-658a-40d7-be7e-bf907ca042cc_fd805321.png',
  heroIsAiGenerated: false,
} as const;

export interface ServiceDef {
  id: string;
  labelEn: string;
  labelUr: string;
  requestGroup: RequestGroupId;
  chapter: ChapterId;
  profileGroup: 1 | 2 | 3 | 4 | 5;
}

/**
 * EXACT 12 SERVICES FROM THE GOOGLE BUSINESS PROFILE (add none).
 */
export const SERVICES: ServiceDef[] = [
  // (1) Tank cleaning
  {
    id: 'plastic-tank-cleaning',
    labelEn: 'Plastic tank cleaning',
    labelUr: 'پلاسٹک ٹینک کلیننگ',
    requestGroup: 'tank-cleaning',
    chapter: 'tank',
    profileGroup: 1,
  },
  {
    id: 'cement-tank-cleaning',
    labelEn: 'Cement tank cleaning',
    labelUr: 'سیمنٹ ٹینک کلیننگ',
    requestGroup: 'tank-cleaning',
    chapter: 'tank',
    profileGroup: 1,
  },
  {
    id: 'underground-cement-tank-cleaning',
    labelEn: 'Underground cement tank cleaning',
    labelUr: 'انڈر گراؤنڈ سیمنٹ ٹینک کلیننگ',
    requestGroup: 'tank-cleaning',
    chapter: 'tank',
    profileGroup: 1,
  },
  // (2) Tank installation
  {
    id: 'water-tank-installation',
    labelEn: 'Water tank installation',
    labelUr: 'واٹر ٹینک انسٹالیشن',
    requestGroup: 'installation',
    chapter: 'tank',
    profileGroup: 2,
  },
  // (3) Home plumbing and taps
  {
    id: 'home-maintenance-plumber-works',
    labelEn: 'Home maintenance plumber works',
    labelUr: 'گھریلو پلمبنگ اور مینٹیننس کا کام',
    requestGroup: 'plumbing-repairs',
    chapter: 'pipes',
    profileGroup: 3,
  },
  {
    id: 'water-tap-installation',
    labelEn: 'Water tap installation',
    labelUr: 'ٹونٹی (واٹر ٹیپ) انسٹالیشن',
    requestGroup: 'installation',
    chapter: 'pipes',
    profileGroup: 3,
  },
  // (4) Bathroom installation
  {
    id: 'bath-shower-installation',
    labelEn: 'Bath shower installation',
    labelUr: 'باتھ شاور انسٹالیشن',
    requestGroup: 'installation',
    chapter: 'bathroom',
    profileGroup: 4,
  },
  {
    id: 'hand-shower-installation',
    labelEn: 'Hand shower installation',
    labelUr: 'ہینڈ شاور انسٹالیشن',
    requestGroup: 'installation',
    chapter: 'bathroom',
    profileGroup: 4,
  },
  {
    id: 'commode-seat-installation',
    labelEn: 'Commode seat installation',
    labelUr: 'کموڈ سیٹ انسٹالیشن',
    requestGroup: 'installation',
    chapter: 'bathroom',
    profileGroup: 4,
  },
  {
    id: 'flush-tank-installation',
    labelEn: 'Flush tank installation',
    labelUr: 'فلش ٹینک انسٹالیشن',
    requestGroup: 'installation',
    chapter: 'bathroom',
    profileGroup: 4,
  },
  // (5) Hot water
  {
    id: 'gas-geyser-installation',
    labelEn: 'Gas geyser installation',
    labelUr: 'گیس گیزر انسٹالیشن',
    requestGroup: 'installation',
    chapter: 'hot-water',
    profileGroup: 5,
  },
  {
    id: 'electric-geyser-installation',
    labelEn: 'Electric geyser installation',
    labelUr: 'الیکٹرک گیزر انسٹالیشن',
    requestGroup: 'installation',
    chapter: 'hot-water',
    profileGroup: 5,
  },
];

export interface AreaItem {
  id: string;
  en: string;
  ur: string;
  /** True for areas mentioned in Google's summary — still confirm with owner */
  likelyArea?: boolean;
}

/** Editable Lahore areas — confirm with owner */
export const AREAS: AreaItem[] = [
  { id: 'allama-iqbal-town', en: 'Allama Iqbal Town', ur: 'علامہ اقبال ٹاؤن', likelyArea: true },
  { id: 'jubilee-town', en: 'Jubilee Town', ur: 'جوبلی ٹاؤن', likelyArea: true },
  { id: 'johar-town', en: 'Johar Town', ur: 'جوہر ٹاؤن' },
  { id: 'model-town', en: 'Model Town', ur: 'ماڈل ٹاؤن' },
  { id: 'gulberg', en: 'Gulberg', ur: 'گلبرگ' },
  { id: 'dha', en: 'DHA', ur: 'ڈی ایچ اے' },
  { id: 'bahria-town', en: 'Bahria Town Lahore', ur: 'بحریہ ٹاؤن لاہور' },
  { id: 'wapda-town', en: 'Wapda Town', ur: 'واپڈا ٹاؤن' },
  { id: 'faisal-town', en: 'Faisal Town', ur: 'فیصل ٹاؤن' },
  { id: 'garden-town', en: 'Garden Town', ur: 'گارڈن ٹاؤن' },
  { id: 'samanabad', en: 'Samanabad', ur: 'سمن آباد' },
];

export interface FaqItem {
  q: string;
  a: string;
}

export interface ChapterCopy {
  id: ChapterId;
  num: string;
  title: string;
  line: string;
  notePrimary?: string;
  noteSecondary?: string;
  safetyLine?: string;
  whatsappCta: string;
  whatsappIntro: string;
}

export interface SiteCopy {
  locale: Locale;
  htmlLang: string;
  dir: 'ltr' | 'rtl';
  brand: string;
  brandSwitchLabel: string;
  brandSwitchHref: string;
  open24h: string;
  metaTitle: string;
  metaDescription: string;
  heroAlt: string;
  loaderSkip: string;
  loaderLabel: string;
  header: {
    callNow: string;
    callShort: string;
    nav: { label: string; href: string }[];
  };
  hero: {
    badge: string;
    eyebrow: string;
    h1LinePrimary: string;
    h1LineAccent: string;
    h1Lines: string[];
    subheading: string;
    sub: string;
    primaryCta: string;
    secondaryCta: string;
    whatsappBtn: string;
    callBtn: string;
    stepsLine: string;
    ratingChip: string;
    mobileJump: string;
    highlights: { id: 'water' | 'hygienic' | 'ontime' | 'support'; top: string; bottom: string }[];
    tiles: { id: RequestGroupId; label: string; hint: string }[];
  };
  quickRequest: {
    eyebrow: string;
    heading: string;
    intro: string;
    stepLabels: [string, string, string];
    back: string;
    next: string;
    change: string;
    groups: { id: RequestGroupId; label: string; sub: string }[];
    step2Heading: string;
    step2Hint: string;
    tankTypeLabel: string;
    tankTypes: { id: string; label: string }[];
    unknownCapacity: string;
    step3AreaLabel: string;
    otherArea: string;
    whenLabel: string;
    whenOptions: { id: string; label: string }[];
    summaryTitle: string;
    summaryGroup: string;
    summaryServices: string;
    summaryTankType: string;
    summaryCapacity: string;
    summaryArea: string;
    summaryWhen: string;
    unknownCapacityNote: string;
    sendWhatsApp: string;
    photoNote: string;
    orCallUs: string;
  };
  scene: {
    eyebrow: string;
    heading: string;
    intro: string;
    confirmTag: string;
    servicesHeading: string;
    chapters: ChapterCopy[];
    closingLine: string;
    whatsappBtn: string;
    callBtn: string;
    diagramLabels: {
      roofTank: string;
      undergroundTank: string;
      pipesAndTap: string;
      bathroom: string;
      geyser: string;
      ariaPrefix: string;
    };
  };
  proof: {
    eyebrow: string;
    heading: string;
    intro: string;
    ratingSubtitle: string;
    seeAllGoogle: string;
    leaveReview: string;
    viaGoogle: string;
    ownerReplyLabel: string;
    showMore: string;
    showLess: string;
    pendingTitle: string;
    pendingBody: string;
  };
  areas: {
    eyebrow: string;
    heading: string;
    intro: string;
    confirmNote: string;
    selectedPrompt: (area: string) => string;
    selectedWhatsApp: string;
    notListed: string;
    notListedWhatsApp: string;
  };
  faq: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: FaqItem[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    servingLine: string;
    whatsappBtn: string;
    callBtn: string;
  };
  finalCall: {
    heading: string;
    whatsappBtn: string;
    callBtn: string;
  };
  footer: {
    listedAs: string;
    facebookLabel: string;
    googleReviewsLabel: string;
    copyright: string;
  };
  mobileSticky: {
    whatsapp: string;
    call: string;
  };
  whatsappMessages: {
    hero: string;
    contact: string;
    finalCall: string;
    notListedArea: string;
    area: (area: string) => string;
    chapter: (chapterTitle: string, services: string[]) => string;
    request: (payload: {
      group: string;
      services: string[];
      tankType?: string;
      unknownCapacity?: boolean;
      area: string;
      when: string;
    }) => string;
  };
}

export const COPY: Record<Locale, SiteCopy> = {
  en: {
    locale: 'en',
    htmlLang: 'en-PK',
    dir: 'ltr',
    brand: BUSINESS.nameEn,
    brandSwitchLabel: 'اردو',
    brandSwitchHref: '/ur/',
    open24h: 'Open 24 hours',
    metaTitle: 'Water Tank Cleaning & Plumber in Lahore | Lahore Tank Cleaner',
    metaDescription:
      'Water tank cleaning and plumber services in Lahore. Plastic, cement and underground tanks, taps, showers and geysers. Open 24 hours. Book on WhatsApp.',
    heroAlt:
      'Black plastic overhead water tank on a concrete rooftop in Lahore at golden hour, with a technician in plain navy workwear standing beside it carrying a steel toolbox.',
    loaderSkip: 'Skip',
    loaderLabel: 'Preparing Lahore Tank Cleaner',
    header: {
      callNow: 'Call Now',
      callShort: 'Call',
      nav: [
        { label: 'Home', href: '#top' },
        { label: 'About Us', href: '#from-tank-to-tap' },
        { label: 'Our Services', href: '#quick-request' },
        { label: 'Why Us', href: '#proof' },
        { label: 'Contact', href: '#contact' },
      ],
    },
    hero: {
      badge: 'Safe • Hygienic • Professional',
      eyebrow: 'Lahore · Open 24 hours',
      h1LinePrimary: 'Lahore Tank',
      h1LineAccent: 'Cleaner',
      h1Lines: ['Lahore Tank', 'Cleaner'],
      subheading: 'Clean Water. Healthy Life.',
      sub: 'Professional water tank cleaning services in Lahore for your home, office and business.',
      primaryCta: 'Book Now',
      secondaryCta: 'Our Services',
      whatsappBtn: 'WhatsApp us',
      callBtn: 'Call +92 337 4666783',
      stepsLine: '1 Choose the service · 2 Send details on WhatsApp · 3 We get back to you.',
      ratingChip: '5.0 on Google · 30 reviews',
      mobileJump: 'Choose a service ↓',
      highlights: [
        { id: 'water', top: '100%', bottom: 'Clean Water' },
        { id: 'hygienic', top: 'Safe &', bottom: 'Hygienic' },
        { id: 'ontime', top: 'On-Time', bottom: 'Service' },
        { id: 'support', top: 'Professional', bottom: 'Support' },
      ],
      tiles: [
        {
          id: 'tank-cleaning',
          label: 'Tank cleaning',
          hint: 'Plastic, cement and underground',
        },
        {
          id: 'installation',
          label: 'Installation',
          hint: 'Tanks, taps, showers, commodes, geysers',
        },
        {
          id: 'plumbing-repairs',
          label: 'Plumbing and repairs',
          hint: 'Home maintenance plumber works',
        },
      ],
    },
    quickRequest: {
      eyebrow: 'Start here',
      heading: 'Send a quick request on WhatsApp',
      intro: 'Choose what you need in three steps and send a ready-made message directly to us.',
      stepLabels: ['Service group', 'Details', 'Area & timing'],
      back: 'Back',
      next: 'Continue',
      change: 'Edit selection',
      groups: [
        {
          id: 'tank-cleaning',
          label: 'Tank cleaning',
          sub: 'Plastic, cement and underground cement tank cleaning.',
        },
        {
          id: 'installation',
          label: 'Installation',
          sub: 'Water tanks, taps, showers, commode seats, flush tanks and geysers.',
        },
        {
          id: 'plumbing-repairs',
          label: 'Plumbing and repairs',
          sub: 'Home maintenance plumber works.',
        },
      ],
      step2Heading: 'Select one or more services',
      step2Hint: 'Tap every item you want to ask about.',
      tankTypeLabel: 'Which type of tank?',
      tankTypes: [
        { id: 'plastic', label: 'Plastic' },
        { id: 'cement', label: 'Cement' },
        { id: 'underground-cement', label: 'Underground cement' },
        { id: 'not-sure', label: 'Not sure' },
      ],
      unknownCapacity: "I don't know the capacity",
      step3AreaLabel: 'Which area in Lahore?',
      otherArea: 'Other area',
      whenLabel: 'When would you like it?',
      whenOptions: [
        { id: 'today', label: 'Today' },
        { id: 'tomorrow', label: 'Tomorrow' },
        { id: 'this-week', label: 'This week' },
        { id: 'flexible', label: 'Flexible' },
      ],
      summaryTitle: 'Ready to send',
      summaryGroup: 'Group',
      summaryServices: 'Services',
      summaryTankType: 'Tank type',
      summaryCapacity: 'Capacity',
      summaryArea: 'Area',
      summaryWhen: 'When',
      unknownCapacityNote: 'Not known (will confirm with photo)',
      sendWhatsApp: 'Send on WhatsApp',
      photoNote: 'A photo helps us advise you.',
      orCallUs: 'or call us',
    },
    scene: {
      eyebrow: 'The whole water journey',
      heading: 'From tank to tap',
      intro: 'Follow the pipes from the rooftop tank to every outlet inside a home.',
      confirmTag: 'Confirm service scope with owner',
      servicesHeading: 'Listed services',
      chapters: [
        {
          id: 'tank',
          num: '01',
          title: 'The tank',
          line: 'Water storage cleaning and tank installation across rooftop and underground tanks.',
          notePrimary:
            'Tanks collect sludge, sediment and algae over time. Ask us how often your tank needs cleaning.',
          noteSecondary:
            'Tanks, especially underground ones, are confined spaces: leave the work to professionals.',
          whatsappCta: 'Message us about tank service',
          whatsappIntro: 'The tank',
        },
        {
          id: 'pipes',
          num: '02',
          title: 'The pipes and taps',
          line: 'Day-to-day plumbing maintenance and water tap installation where supply meets the room.',
          whatsappCta: 'Message us about pipes and taps',
          whatsappIntro: 'The pipes and taps',
        },
        {
          id: 'bathroom',
          num: '03',
          title: 'The bathroom',
          line: 'Fitting installation for showers, hand showers, commode seats and flush tanks.',
          whatsappCta: 'Message us about bathroom fittings',
          whatsappIntro: 'The bathroom',
        },
        {
          id: 'hot-water',
          num: '04',
          title: 'Hot water',
          line: 'Installation for both gas geysers and electric geysers connected to your water line.',
          safetyLine:
            'If you smell gas: close the gas valve, open windows, avoid switches and flames, leave the area and call Rescue 1122 or your gas company’s emergency line.',
          whatsappCta: 'Message us about geyser installation',
          whatsappIntro: 'Hot water',
        },
      ],
      closingLine: 'From the tank to the tap.',
      whatsappBtn: 'WhatsApp us',
      callBtn: 'Call +92 337 4666783',
      diagramLabels: {
        roofTank: 'Roof tank',
        undergroundTank: 'Underground tank',
        pipesAndTap: 'Kitchen tap & pipes',
        bathroom: 'Bathroom fittings',
        geyser: 'Geyser',
        ariaPrefix: 'Jump to chapter',
      },
    },
    proof: {
      eyebrow: 'Customer reviews',
      heading: 'Rated 5.0 on Google',
      intro: 'Based on 30 reviews listed on our Google Business Profile in Lahore.',
      ratingSubtitle: '30 Google reviews',
      seeAllGoogle: 'See all reviews on Google',
      leaveReview: 'Used our service? Leave a review',
      viaGoogle: 'via Google',
      ownerReplyLabel: 'Owner reply',
      showMore: 'Show more reviews',
      showLess: 'Show fewer reviews',
      pendingTitle: 'Read all 30 reviews directly on Google',
      pendingBody:
        'Individual review texts are kept verbatim from our Google Business Profile and are not edited or rewritten here. Use the link on the left to browse every review on Google, or message us on WhatsApp to confirm any detail.',
    },
    areas: {
      eyebrow: 'Service areas',
      heading: 'Serving homes across Lahore',
      intro: 'Tap your neighbourhood to open a WhatsApp message with that area pre-filled.',
      confirmNote: 'Area list is editable — confirm coverage with owner on WhatsApp.',
      selectedPrompt: (area: string) => `${area}: message us to book.`,
      selectedWhatsApp: 'Send on WhatsApp',
      notListed: 'Not listed? Message us your area.',
      notListedWhatsApp: 'Send my area on WhatsApp',
    },
    faq: {
      eyebrow: 'Questions',
      heading: 'Frequently asked questions',
      intro: 'Straight answers about the services listed on our Google profile.',
      items: [
        {
          q: 'Which tanks do you clean?',
          a: 'We list cleaning for plastic tanks, cement tanks and underground cement tanks in Lahore.',
        },
        {
          q: 'What does tank cleaning include?',
          a: 'Message us and we will explain what is included for your tank.',
        },
        {
          q: 'How often should a tank be cleaned?',
          a: 'Message us the tank type and size and we will advise.',
        },
        {
          q: 'Do you install water tanks?',
          a: 'Yes, water tank installation is one of our listed services in Lahore. Message us on WhatsApp to confirm your tank setup.',
        },
        {
          q: 'Which fittings do you install?',
          a: 'We install water taps, bath showers, hand showers, commode seats, flush tanks, gas geysers and electric geysers.',
        },
        {
          q: 'Do you do home plumbing repairs?',
          a: 'Home maintenance plumber works are listed. Message us the problem and a photo.',
        },
        {
          q: 'Which areas do you serve?',
          a: 'Lahore. Message us your area to confirm availability.',
        },
        {
          q: 'Are you open 24 hours?',
          a: 'Yes, our Google Business Profile lists us as open 24 hours. Call or message us on WhatsApp to check scheduling.',
        },
        {
          q: 'How do I book?',
          a: 'Send a message on WhatsApp with the service and your area, or call +92 337 4666783 directly.',
        },
        {
          q: 'How do I get a quote?',
          a: 'Message us the service, the area and a photo and we will advise.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      heading: 'Reach us directly',
      intro: 'We take bookings and inquiries by phone and WhatsApp.',
      servingLine: 'Serving Lahore · Open 24 hours',
      whatsappBtn: 'WhatsApp us',
      callBtn: 'Call +92 337 4666783',
    },
    finalCall: {
      heading: 'Tank cleaning or plumbing? Message us now.',
      whatsappBtn: 'WhatsApp us',
      callBtn: 'Call +92 337 4666783',
    },
    footer: {
      listedAs: 'Listed on Google as Lahore Tank Cleaner',
      facebookLabel: 'Facebook page',
      googleReviewsLabel: 'Google reviews',
      copyright: `© ${new Date().getFullYear()} Lahore Tank Cleaner. Serving Lahore.`,
    },
    mobileSticky: {
      whatsapp: 'WhatsApp',
      call: 'Call',
    },
    whatsappMessages: {
      hero: 'Assalam-o-Alaikum, I would like to ask about water tank cleaning or plumbing services in Lahore.',
      contact: 'Assalam-o-Alaikum, I would like to confirm availability for a service in Lahore.',
      finalCall: 'Assalam-o-Alaikum, I need tank cleaning or plumbing service in Lahore.',
      notListedArea: 'Assalam-o-Alaikum, I want to check if you serve my area in Lahore. My area is: ',
      area: (area: string) =>
        `Assalam-o-Alaikum, I would like to book tank cleaning or plumbing service in ${area}, Lahore.`,
      chapter: (chapterTitle: string, services: string[]) =>
        `Assalam-o-Alaikum, I would like to ask about "${chapterTitle}": ${services.join(', ')}.`,
      request: ({ group, services, tankType, unknownCapacity, area, when }) => {
        const lines = [
          'Assalam-o-Alaikum, I would like to request a service in Lahore.',
          `Group: ${group}`,
          `Services: ${services.join(', ') || 'Not specified'}`,
        ];
        if (tankType) lines.push(`Tank type: ${tankType}`);
        if (unknownCapacity) lines.push("Capacity: I don't know the capacity");
        lines.push(`Area: ${area}`);
        lines.push(`Preferred time: ${when}`);
        return lines.join('\n');
      },
    },
  },
  ur: {
    locale: 'ur',
    htmlLang: 'ur-PK',
    dir: 'rtl',
    brand: BUSINESS.nameUr,
    brandSwitchLabel: 'English',
    brandSwitchHref: '/',
    open24h: '24 گھنٹے دستیاب',
    metaTitle: 'لاہور میں واٹر ٹینک کلیننگ اور پلمبر | لاہور ٹینک کلینر',
    metaDescription:
      'لاہور میں پانی کی ٹینکی کی صفائی اور پلمبر کی خدمات۔ پلاسٹک، سیمنٹ اور انڈر گراؤنڈ ٹینک، ٹونٹی، شاور اور گیزر انسٹالیشن۔ 24 گھنٹے رابطہ کریں۔',
    heroAlt:
      'لاہور میں شام کے وقت چھت پر رکھی سیاہ پلاسٹک کی پانی کی ٹینکی اور اس کے قریب سادہ نیلے لباس میں اوزاروں کا بکس اٹھائے ٹیکنیشن۔',
    loaderSkip: 'آگے بڑھیں',
    loaderLabel: 'لاہور ٹینک کلینر',
    header: {
      callNow: 'ابھی کال کریں',
      callShort: 'کال',
      nav: [
        { label: 'ہوم', href: '#top' },
        { label: 'ہمارے بارے میں', href: '#from-tank-to-tap' },
        { label: 'خدمات', href: '#quick-request' },
        { label: 'ہم ہی کیوں', href: '#proof' },
        { label: 'رابطہ', href: '#contact' },
      ],
    },
    hero: {
      badge: 'محفوظ • صاف ستھرا • پروفیشنل',
      eyebrow: 'لاہور · 24 گھنٹے کھلا',
      h1LinePrimary: 'لاہور ٹینک',
      h1LineAccent: 'کلینر',
      h1Lines: ['لاہور ٹینک', 'کلینر'],
      subheading: 'صاف پانی۔ صحت مند زندگی۔',
      sub: 'آپ کے گھر، دفتر اور کاروبار کے لیے لاہور میں پروفیشنل واٹر ٹینک کلیننگ کی خدمات۔',
      primaryCta: 'بکنگ کروائیں',
      secondaryCta: 'ہماری خدمات',
      whatsappBtn: 'واٹس ایپ کریں',
      callBtn: 'کال 4666783 337 92+',
      stepsLine: '1 سروس منتخب کریں · 2 واٹس ایپ پر تفصیل بھیجیں · 3 ہم آپ سے رابطہ کریں گے۔',
      ratingChip: 'گوگل پر 5.0 · 30 ریویوز',
      mobileJump: 'سروس منتخب کریں ↓',
      highlights: [
        { id: 'water', top: '100%', bottom: 'صاف پانی' },
        { id: 'hygienic', top: 'محفوظ اور', bottom: 'صاف ستھرا' },
        { id: 'ontime', top: 'بروقت', bottom: 'سروس' },
        { id: 'support', top: 'پروفیشنل', bottom: 'معاونت' },
      ],
      tiles: [
        {
          id: 'tank-cleaning',
          label: 'ٹینک کلیننگ',
          hint: 'پلاسٹک، سیمنٹ اور انڈر گراؤنڈ',
        },
        {
          id: 'installation',
          label: 'انسٹالیشن',
          hint: 'ٹینک، ٹونٹی، شاور، کموڈ، گیزر',
        },
        {
          id: 'plumbing-repairs',
          label: 'پلمبنگ اور مرمت',
          hint: 'گھریلو پلمبنگ کا کام',
        },
      ],
    },
    quickRequest: {
      eyebrow: 'یہاں سے شروع کریں',
      heading: 'واٹس ایپ پر فوری پیغام بھیجیں',
      intro: 'تین آسان مراحل میں اپنی ضرورت بتائیں اور تیار پیغام براہِ راست واٹس ایپ پر بھیج دیں۔',
      stepLabels: ['سروس کا انتخاب', 'تفصیلات', 'علاقہ اور وقت'],
      back: 'پیچھے',
      next: 'آگے بڑھیں',
      change: 'تبدیل کریں',
      groups: [
        {
          id: 'tank-cleaning',
          label: 'ٹینک کلیننگ',
          sub: 'پلاسٹک، سیمنٹ اور انڈر گراؤنڈ سیمنٹ ٹینک کی صفائی۔',
        },
        {
          id: 'installation',
          label: 'انسٹالیشن',
          sub: 'پانی کی ٹینکی، ٹونٹی، شاور، کموڈ سیٹ، فلش ٹینک اور گیزر کی فٹنگ۔',
        },
        {
          id: 'plumbing-repairs',
          label: 'پلمبنگ اور مرمت',
          sub: 'گھریلو پلمبنگ اور مینٹیننس کا کام۔',
        },
      ],
      step2Heading: 'ایک یا زیادہ خدمات منتخب کریں',
      step2Hint: 'جس کام کے بارے میں پوچھنا ہو اس پر ٹیپ کریں۔',
      tankTypeLabel: 'ٹینکی کی قسم کیا ہے؟',
      tankTypes: [
        { id: 'plastic', label: 'پلاسٹک' },
        { id: 'cement', label: 'سیمنٹ' },
        { id: 'underground-cement', label: 'انڈر گراؤنڈ سیمنٹ' },
        { id: 'not-sure', label: 'معلوم نہیں' },
      ],
      unknownCapacity: 'مجھے ٹینکی کا سائز یا گنجائش معلوم نہیں',
      step3AreaLabel: 'لاہور میں آپ کا علاقہ؟',
      otherArea: 'دوسرا علاقہ',
      whenLabel: 'کام کب کروانا ہے؟',
      whenOptions: [
        { id: 'today', label: 'آج' },
        { id: 'tomorrow', label: 'کل' },
        { id: 'this-week', label: 'اس ہفتے' },
        { id: 'flexible', label: 'مناسب وقت پر' },
      ],
      summaryTitle: 'پیغام تیار ہے',
      summaryGroup: 'شعبہ',
      summaryServices: 'خدمات',
      summaryTankType: 'ٹینک کی قسم',
      summaryCapacity: 'گنجائش',
      summaryArea: 'علاقہ',
      summaryWhen: 'وقت',
      unknownCapacityNote: 'معلوم نہیں (تصویر کے ساتھ تصدیق کریں)',
      sendWhatsApp: 'واٹس ایپ پر بھیجیں',
      photoNote: 'تصویر بھیجنے سے رہنمائی میں آسانی ہوتی ہے۔',
      orCallUs: 'یا کال کریں',
    },
    scene: {
      eyebrow: 'پانی کا مکمل سفر',
      heading: 'ٹینک سے نل تک',
      intro: 'دیکھیں پانی چھت کی ٹینکی سے گزر کر گھر کے ہر حصے تک کیسے پہنچتا ہے۔',
      confirmTag: 'تفصیلات مالک سے تصدیق کروائیں',
      servicesHeading: 'موجودہ خدمات',
      chapters: [
        {
          id: 'tank',
          num: '01',
          title: 'ٹینکی (واٹر ٹینک)',
          line: 'چھت اور انڈر گراؤنڈ پانی کی ٹینکیوں کی صفائی اور نئے ٹینک کی انسٹالیشن۔',
          notePrimary:
            'وقت کے ساتھ ٹینکی میں گاد، مٹی اور کائی جمع ہو جاتی ہے۔ آپ کی ٹینکی کی صفائی کتنے عرصے بعد ہونی چاہیے، اس کے لیے ہم سے پوچھیں۔',
          noteSecondary:
            'ٹینک، خاص طور پر انڈر گراؤنڈ ٹینک بند جگہیں ہوتی ہیں؛ ان کی صفائی ماہر افراد سے کروائیں۔',
          whatsappCta: 'ٹینک کے بارے میں واٹس ایپ کریں',
          whatsappIntro: 'ٹینکی (واٹر ٹینک)',
        },
        {
          id: 'pipes',
          num: '02',
          title: 'پائپ اور ٹونٹیاں',
          line: 'گھریلو پلمبنگ کی دیکھ بھال اور پانی کی ٹونٹی کی انسٹالیشن۔',
          whatsappCta: 'پائپ اور ٹونٹی کے لیے واٹس ایپ کریں',
          whatsappIntro: 'پائپ اور ٹونٹیاں',
        },
        {
          id: 'bathroom',
          num: '03',
          title: 'باتھ روم فٹنگز',
          line: 'باتھ شاور، ہینڈ شاور، کموڈ سیٹ اور فلش ٹینک کی انسٹالیشن۔',
          whatsappCta: 'باتھ روم فٹنگز کے لیے واٹس ایپ کریں',
          whatsappIntro: 'باتھ روم فٹنگز',
        },
        {
          id: 'hot-water',
          num: '04',
          title: 'گرم پانی اور گیزر',
          line: 'پانی کی لائن کے ساتھ گیس گیزر اور الیکٹرک گیزر کی انسٹالیشن۔',
          safetyLine:
            'اگر گیس کی بو آئے تو فوراً گیس والو بند کریں، کھڑکیاں کھول دیں، سوئچ یا شعلے سے پرہیز کریں، جگہ چھوڑ دیں اور ریسکیو 1122 یا گیس کمپنی کی ایمرجنسی لائن پر کال کریں۔',
          whatsappCta: 'گیزر انسٹالیشن کے لیے واٹس ایپ کریں',
          whatsappIntro: 'گرم پانی اور گیزر',
        },
      ],
      closingLine: 'ٹینک سے لے کر نل تک۔',
      whatsappBtn: 'واٹس ایپ کریں',
      callBtn: 'کال 4666783 337 92+',
      diagramLabels: {
        roofTank: 'چھت کی ٹینکی',
        undergroundTank: 'انڈر گراؤنڈ ٹینک',
        pipesAndTap: 'کچن نل اور پائپ',
        bathroom: 'باتھ روم فٹنگز',
        geyser: 'گیزر',
        ariaPrefix: 'اس حصے پر جائیں',
      },
    },
    proof: {
      eyebrow: 'کسٹمر ریویوز',
      heading: 'گوگل پر 5.0 ریٹنگ',
      intro: 'ہمارے گوگل بزنس پروفائل پر درج 30 ریویوز کی بنیاد پر۔',
      ratingSubtitle: '30 گوگل ریویوز',
      seeAllGoogle: 'گوگل پر تمام ریویوز دیکھیں',
      leaveReview: 'ہماری سروس استعمال کی؟ ریویو لکھیں',
      viaGoogle: 'گوگل کی طرف سے',
      ownerReplyLabel: 'مالک کا جواب',
      showMore: 'مزید ریویوز دیکھیں',
      showLess: 'کم ریویوز دکھائیں',
      pendingTitle: 'تمام 30 ریویوز گوگل پر اصل شکل میں پڑھیں',
      pendingBody:
        'ہم صارفین کے اصل ریویوز میں کوئی تبدیلی نہیں کرتے۔ تمام ریویوز پڑھنے کے لیے ساتھ دیا گیا گوگل لنک کھولیں یا کسی بھی تفصیل کی تصدیق کے لیے واٹس ایپ پر رابطہ کریں۔',
    },
    areas: {
      eyebrow: 'سروس کے علاقے',
      heading: 'لاہور کے مختلف علاقوں میں خدمات',
      intro: 'اپنے علاقے پر ٹیپ کریں تاکہ واٹس ایپ پیغام میں علاقہ خود بخود لکھا جائے۔',
      confirmNote: 'علاقوں کی فہرست قابلِ ترمیم ہے — واٹس ایپ پر دستیابی کی تصدیق کروائیں۔',
      selectedPrompt: (area: string) => `${area}: بکنگ کے لیے ہمیں پیغام بھیجیں۔`,
      selectedWhatsApp: 'واٹس ایپ پر بھیجیں',
      notListed: 'آپ کا علاقہ فہرست میں نہیں؟ ہمیں اپنا علاقہ لکھ کر بھیجیں۔',
      notListedWhatsApp: 'علاقہ واٹس ایپ پر بھیجیں',
    },
    faq: {
      eyebrow: 'سوالات و جوابات',
      heading: 'اکثر پوچھے جانے والے سوالات',
      intro: 'گوگل پروفائل پر درج خدمات کے بارے میں سیدھے اور واضح جوابات۔',
      items: [
        {
          q: 'آپ کون سے ٹینک صاف کرتے ہیں؟',
          a: 'لاہور میں پلاسٹک ٹینک، سیمنٹ ٹینک اور انڈر گراؤنڈ سیمنٹ ٹینک کی صفائی ہماری فہرست میں شامل ہے۔',
        },
        {
          q: 'ٹینک کلیننگ میں کیا کیا شامل ہوتا ہے؟',
          a: 'ہمیں واٹس ایپ کریں، ہم آپ کے ٹینک کے مطابق تفصیل سمجھا دیں گے۔',
        },
        {
          q: 'ٹینکی کتنے عرصے بعد صاف کروانی چاہیے؟',
          a: 'ٹینک کی قسم اور سائز ہمیں میسج کریں، ہم مناسب مشورہ دیں گے۔',
        },
        {
          q: 'کیا آپ واٹر ٹینک انسٹال کرتے ہیں؟',
          a: 'جی ہاں، واٹر ٹینک انسٹالیشن ہماری خدمات میں شامل ہے۔ تفصیلات کے لیے واٹس ایپ پر رابطہ کریں۔',
        },
        {
          q: 'آپ کون سی فٹنگز لگاتے ہیں؟',
          a: 'پانی کی ٹونٹی، باتھ شاور، ہینڈ شاور، کموڈ سیٹ، فلش ٹینک، گیس گیزر اور الیکٹرک گیزر انسٹالیشن۔',
        },
        {
          q: 'کیا آپ گھر کی پلمبنگ مرمت کرتے ہیں؟',
          a: 'جی ہاں، گھریلو پلمبنگ اور مینٹیننس کا کام شامل ہے۔ مسئلہ اور تصویر ہمیں واٹس ایپ کریں۔',
        },
        {
          q: 'آپ کن علاقوں میں کام کرتے ہیں؟',
          a: 'لاہور میں۔ دستیابی کی تصدیق کے لیے اپنا علاقہ میسج کریں۔',
        },
        {
          q: 'کیا آپ 24 گھنٹے دستیاب ہیں؟',
          a: 'گوگل بزنس پروفائل پر 24 گھنٹے کھلا درج ہے۔ وقت معلوم کرنے کے لیے کال یا واٹس ایپ کریں۔',
        },
        {
          q: 'بکنگ کیسے کروائیں؟',
          a: 'واٹس ایپ پر سروس اور اپنا علاقہ لکھ کر بھیجیں یا 4666783 337 92+ پر کال کریں۔',
        },
        {
          q: 'ریٹ یا اندازہ کیسے ملے گا؟',
          a: 'سروس کا نام، علاقہ اور تصویر ہمیں واٹس ایپ کریں، ہم آپ کو آگاہ کر دیں گے۔',
        },
      ],
    },
    contact: {
      eyebrow: 'رابطہ',
      heading: 'براہِ راست رابطہ کریں',
      intro: 'بکنگ اور معلومات کے لیے فون یا واٹس ایپ پر رابطہ کیا جا سکتا ہے۔',
      servingLine: 'لاہور میں دستیاب · 24 گھنٹے کھلا',
      whatsappBtn: 'واٹس ایپ کریں',
      callBtn: 'کال 4666783 337 92+',
    },
    finalCall: {
      heading: 'ٹینک کلیننگ یا پلمبر کی ضرورت ہے؟ ابھی میسج کریں۔',
      whatsappBtn: 'واٹس ایپ کریں',
      callBtn: 'کال 4666783 337 92+',
    },
    footer: {
      listedAs: 'گوگل پر نام: لاہور ٹینک کلینر',
      facebookLabel: 'فیس بک پیج',
      googleReviewsLabel: 'گوگل ریویوز',
      copyright: `© ${new Date().getFullYear()} لاہور ٹینک کلینر۔ لاہور۔`,
    },
    mobileSticky: {
      whatsapp: 'واٹس ایپ',
      call: 'کال',
    },
    whatsappMessages: {
      hero: 'السلام علیکم، لاہور میں واٹر ٹینک کلیننگ یا پلمبر سروس کے بارے میں معلومات درکار ہیں۔',
      contact: 'السلام علیکم، لاہور میں سروس کی دستیابی کے بارے میں پوچھنا تھا۔',
      finalCall: 'السلام علیکم، مجھے لاہور میں ٹینک کلیننگ یا پلمبنگ کا کام کروانا ہے۔',
      notListedArea: 'السلام علیکم، کیا آپ میرے علاقے میں سروس دیتے ہیں؟ میرا علاقہ: ',
      area: (area: string) =>
        `السلام علیکم، میں ${area}، لاہور میں ٹینک کلیننگ یا پلمبنگ سروس بک کرنا چاہتا ہوں۔`,
      chapter: (chapterTitle: string, services: string[]) =>
        `السلام علیکم، "${chapterTitle}" کے بارے میں معلومات درکار ہیں: ${services.join('، ')}۔`,
      request: ({ group, services, tankType, unknownCapacity, area, when }) => {
        const lines = [
          'السلام علیکم، میں لاہور میں سروس کے لیے درخواست بھیج رہا ہوں۔',
          `شعبہ: ${group}`,
          `خدمات: ${services.join('، ') || 'منتخب نہیں کی گئی'}`,
        ];
        if (tankType) lines.push(`ٹینک کی قسم: ${tankType}`);
        if (unknownCapacity) lines.push('گنجائش: مجھے ٹینک کا سائز معلوم نہیں');
        lines.push(`علاقہ: ${area}`);
        lines.push(`مناسب وقت: ${when}`);
        return lines.join('\n');
      },
    },
  },
};

export const PRODUCT_SLUG = 'drivers-seat-cushion'

export const settingsDefaults = {
  brandName: '[RoadRest]',
  supportEmail: '[support@brand.ca]',
  announcement: 'Free shipping across Canada · Duties included · 60-day refund, no restocking fee',
  replyTime: 'within 24 hours',
  priceNote: 'Prices in CAD, duties included',
  shippingLabel: 'Shipping',
  shippingCents: 0,
  taxLabel: 'Tax',
  taxPercent: 0,
  deliveryMinDays: 8,
  deliveryMaxDays: 14,
  deliveryConfirmed: false,
  heroEyebrow: 'Built for long shifts',
  heroTitle: 'A driver cushion that still supports you at hour nine.',
  heroBody:
    'One seat cushion for truck, delivery, and rideshare seats. A tailbone cut-out, dense foam, and a cover you can wash. It also sits on an office chair.',
  storyHeading: 'Support you can sit on all day.',
  storyBody:
    'Most cushions feel soft for a week and then go flat. This one is built for the seat people actually live in: the driver seat. It relieves pressure on the tailbone and stays put.',
  reasons: [
    {
      title: 'Made for the shift',
      body: 'Shaped for a truck seat first. The same cushion works in a car or at a desk.',
    },
    {
      title: 'Foam that holds',
      body: 'High-density memory foam is there to keep its shape through a full shift, not to feel plush for a photo.',
    },
    {
      title: 'Straight about what it does',
      body: 'It supports sitting and relieves pressure. It is not a medical device, and it does not treat or cure anything.',
    },
  ],
  expertHeading: 'Built for the seat. Honest about the claim.',
  expertBody:
    'The cut-out takes weight off the tailbone. Your sit bones carry the load. That is the whole promise: support for long sitting, with a cover you can unzip and wash.',
  expertPoints: [
    { text: 'Relieves pressure on the tailbone while you sit' },
    { text: 'Non-slip base for a cab, a car, or an office chair' },
    { text: 'Zip-off cover, machine-washable' },
  ],
}

export const productDefaults = {
  name: "[RoadRest] Driver's Seat Cushion",
  slug: PRODUCT_SLUG,
  status: 'published' as const,
  summary: 'Built for 12-hour shifts. Takes the pressure off your tailbone.',
  basePriceCents: 6999,
  bullets: [
    { text: 'Tailbone cut-out: the base of your spine carries no weight' },
    { text: "High-density memory foam that doesn't flatten by hour nine" },
    { text: 'Non-slip base stays put in the cab, car or office chair' },
    { text: 'Zip-off cover, machine-washable' },
  ],
  clipTicker: [
    { text: 'Tailbone cut-out' },
    { text: 'Washable cover' },
    { text: 'Non-slip base' },
    { text: 'Dense foam' },
    { text: 'Cab, car, or desk' },
  ],
  clipHeading: 'A cushion that still supports you',
  clipAccent: 'at hour nine',
  clipBody: 'Made for long sits, from the driver seat to a chair at home.',
  clips: [] as { label: string }[],
  shots: [
    {
      label: 'VIDEO (slide 1)',
      caption: 'Driver sits down on the cushion in a truck cab · 8–15 s muted loop',
    },
    { label: '3/4 view', caption: 'Square gallery photo, 1:1' },
    { label: 'Cut-out close-up', caption: 'The gap at the back of the cushion' },
    { label: 'Press test', caption: 'Foam compressed, then released' },
    { label: 'In the cab', caption: 'Cushion on a truck seat' },
    { label: 'Office chair', caption: 'Same cushion on a desk chair' },
  ],
  howItWorks: [
    { title: 'Cut-out', text: 'The gap at the back keeps your tailbone off the seat.' },
    { title: 'Even support', text: 'Your weight spreads across your sit bones, not one spot.' },
    { title: 'Stays firm', text: 'Dense foam holds its shape through a full shift.' },
  ],
  demo: {
    kicker: 'DEMO',
    heading: "Soft isn't support",
    body: 'Same weight, two cushions. Cheap foam flattens; ours springs back.',
    note: '[Film with the sample before publishing.]',
  },
  comparison: {
    heading: 'How it compares',
    columns: [
      { label: '[RoadRest]', highlight: true },
      { label: 'Soft foam pad', highlight: false },
      { label: 'Gel cushion', highlight: false },
      { label: 'Bare truck seat', highlight: false },
    ],
    rows: [
      {
        feature: 'Tailbone cut-out',
        cells: [
          { mark: 'yes' as const, text: '' },
          { mark: 'text' as const, text: 'Rarely' },
          { mark: 'text' as const, text: 'Sometimes' },
          { mark: 'no' as const, text: '' },
        ],
      },
      {
        feature: 'Holds shape all shift',
        cells: [
          { mark: 'yes' as const, text: '' },
          { mark: 'text' as const, text: 'Flattens' },
          { mark: 'text' as const, text: 'Varies' },
          { mark: 'no' as const, text: '' },
        ],
      },
      {
        feature: 'Stays put (non-slip)',
        cells: [
          { mark: 'yes' as const, text: '' },
          { mark: 'text' as const, text: 'Slides' },
          { mark: 'text' as const, text: 'Varies' },
          { mark: 'no' as const, text: '' },
        ],
      },
      {
        feature: 'Washable cover',
        cells: [
          { mark: 'yes' as const, text: '' },
          { mark: 'text' as const, text: 'Varies' },
          { mark: 'text' as const, text: 'Varies' },
          { mark: 'no' as const, text: '' },
        ],
      },
    ],
  },
  benefits: [
    {
      title: "Hour nine shouldn't hurt",
      text: 'The cut-out keeps pressure off your tailbone on long hauls.',
      imageNote: 'PHOTO: cushion in a truck seat, highway ahead',
    },
    {
      title: 'Cab, car, desk, bleachers',
      text: 'It goes wherever you sit, and the non-slip base keeps it there.',
      imageNote: 'PHOTO: cushion on an office chair',
    },
    {
      title: "Doesn't end up in the closet",
      text: 'Dense foam stays supportive instead of going flat in a week.',
      imageNote: 'PHOTO: flattened old cushions in a closet',
    },
  ],
  guarantee: {
    kicker: '60-DAY REFUND',
    heading: 'Drive on it for 60 days',
    body: "If it doesn't help, email us for a full refund. No restocking fee, no runaround.",
  },
  seoTitle: "Driver's Seat Cushion",
  seoDescription:
    'A washable driver seat cushion with a tailbone cut-out and dense foam. Free shipping across Canada. Duties included. 60-day refund.',
}

export const bundleDefaults = [
  {
    label: '1 cushion',
    quantity: 1,
    totalCents: 6999,
    perUnitCents: 6999,
    savingsText: '',
    mostPopular: false,
    sort: 1,
  },
  {
    label: '2 cushions · "Cab + home"',
    quantity: 2,
    totalCents: 11999,
    perUnitCents: 6000,
    savingsText: 'Save $19.99 · $60.00 each',
    mostPopular: true,
    sort: 2,
  },
]

export const addOnDefaults = {
  name: 'Add a lumbar back pillow',
  priceCents: null as number | null,
  note: '[price once sourced]',
  available: false,
}

export const faqDefaults = [
  {
    question: 'Will it fit my truck seat?',
    answer:
      "It's 45 x 35 cm and fits most truck, car and office seats. Place the cut-out toward the back of the seat. See the fit guide.",
    sort: 1,
  },
  {
    question: 'How firm is it?',
    answer:
      'Dense memory foam, supportive rather than soft. It is built to hold its shape through a full shift.',
    sort: 2,
  },
  {
    question: 'Does it get hot in summer?',
    answer:
      '[Confirm how the foam feels in summer heat once you have the supplier sample.] The cover zips off so you can wash it.',
    sort: 3,
  },
  {
    question: 'How do I wash it?',
    answer:
      'Unzip the cover and machine-wash it. [Confirm the wash temperature with the supplier before launch.]',
    sort: 4,
  },
  {
    question: 'Can I use it on an office chair?',
    answer: 'Yes. The non-slip base is meant for a truck seat, a car, or an office chair.',
    sort: 5,
  },
  {
    question: 'Is it a medical device?',
    answer:
      'No. It supports sitting and relieves pressure on the tailbone. It does not treat or cure any condition.',
    sort: 6,
  },
  {
    question: 'How long does delivery take?',
    answer:
      'Most of Canada is currently quoted at [8–14] business days. Shipping is free and duties are included.',
    sort: 7,
  },
]

export const pageDefaults = [
  {
    title: 'Fit guide',
    slug: 'fit-guide',
    status: 'published' as const,
    intro: 'One size. 45 x 35 cm.',
    body: [
      'The cushion is 45 cm wide and 35 cm deep. It fits most truck, car, and office seats.',
      'Set the cut-out at the back of the seat so your tailbone sits over the gap, not on the foam.',
      'The non-slip base is what keeps it from sliding on vinyl, cloth, or a desk chair.',
      '[Confirm exact fit notes against the supplier sample before launch.]',
    ].join('\n\n'),
    seoTitle: 'Fit guide',
    seoDescription: 'The driver seat cushion is 45 x 35 cm and fits most truck, car, and office seats.',
  },
  {
    title: 'Shipping, duties and returns',
    slug: 'shipping',
    status: 'published' as const,
    intro: 'Canada only. Prices in CAD. Duties included.',
    body: [
      'Every order ships free inside Canada. There is no free-shipping threshold on this product.',
      'Orders ship duties-paid. You should not be charged at the door. If a carrier asks for a fee, email us before you pay it.',
      'The current delivery promise is [8–14] business days to most of Canada. Update this once real delivery times are measured.',
      '60-day refund, no restocking fee. Email [support@brand.ca] and we will send return steps.',
      '[Confirm GST/HST registration and tax settings with an accountant before launch.] Tax is not hard-coded on this site. Stripe Tax can be turned on after that confirmation.',
    ].join('\n\n'),
    seoTitle: 'Shipping, duties and returns',
    seoDescription: 'Free shipping across Canada, duties included, and a 60-day refund with no restocking fee.',
  },
  {
    title: '60-day refund',
    slug: 'guarantee',
    status: 'published' as const,
    intro: 'Drive on it for 60 days.',
    body: [
      "If the cushion does not help, email [support@brand.ca] within 60 days for a full refund. No restocking fee.",
      '[Confirm the return shipping steps before launch.]',
    ].join('\n\n'),
    seoTitle: '60-day refund',
    seoDescription: 'Full refund within 60 days. No restocking fee.',
  },
  {
    title: 'Questions',
    slug: 'faq',
    status: 'published' as const,
    intro: 'The same questions as the product page, in one place.',
    body: 'Answers below are the live FAQ. Edit them in the admin under FAQs.',
    seoTitle: 'FAQ',
    seoDescription: 'Fit, firmness, washing, delivery, and what this cushion does and does not do.',
  },
]

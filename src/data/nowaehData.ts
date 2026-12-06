export type PageRoute =
  | 'home'
  | 'services'
  | 'portfolio'
  | 'pricing'
  | 'how-it-works'
  | 'order'
  | 'reviews'
  | 'faq'
  | 'contact'
  | 'terms'
  | 'privacy';

export type PortfolioFilter =
  | 'All'
  | 'Invitations'
  | 'Posters'
  | 'Flyers'
  | 'Education'
  | 'Presentations'
  | 'Cards'
  | 'Business'
  | 'Social Media'
  | 'Timelines and Charts';

export type GraphicPlateVariant =
  | 'social-campaign'
  | 'presentation-deck'
  | 'timeline-chart'
  | 'greeting-card'
  | 'business-menu'
  | 'event-flyer'
  | 'certificate-plate'
  | 'timetable-grid';

export interface DesignPortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioFilter, 'All'>;
  serviceCategory: string;
  aspect: 'portrait' | 'landscape' | 'square';
  /**
   * Replace `imageUrl` with your own final artwork URL anytime.
   * Items without `imageUrl` render bespoke editorial graphic plates via `graphicPlate`.
   */
  imageUrl?: string;
  graphicPlate?: GraphicPlateVariant;
  isSample: boolean;
  shortCaption: string;
  deliveryEstimate: string;
  recommendedPackage: 'Basic Design' | 'Standard Design' | 'Premium Design Package';
  styleVariations: {
    name: string;
    palette: [string, string, string];
    note: string;
  }[];
}

export interface VisualCategoryCard {
  id: string;
  title: string;
  portfolioFilter: PortfolioFilter;
  imageUrl?: string;
  graphicPlate?: GraphicPlateVariant;
  caption: string;
}

export interface CoreServiceGroup {
  id: string;
  title: string;
  subtitle: string;
  portfolioFilter: PortfolioFilter;
  imageUrl?: string;
  graphicPlate?: GraphicPlateVariant;
  deliverables: string[];
  popularFor: string;
}

export interface PricingTier {
  id: string;
  name: 'Basic Design' | 'Standard Design' | 'Premium Design Package';
  /**
   * Update `priceLabel` with your exact studio pricing when ready.
   * Left as transparent quote labels so no arbitrary prices are invented.
   */
  priceLabel: string;
  priceSubtext: string;
  turnaround: string;
  revisions: string;
  recommended?: boolean;
  summary: string;
  features: string[];
  bestFor: string;
}

export const PORTFOLIO_FILTERS: PortfolioFilter[] = [
  'All',
  'Invitations',
  'Posters',
  'Flyers',
  'Education',
  'Presentations',
  'Cards',
  'Business',
  'Social Media',
  'Timelines and Charts',
];

export const PORTFOLIO_ITEMS: DesignPortfolioItem[] = [
  {
    id: 'aurore-fragrance-poster',
    title: 'Aurore Editorial Campaign Poster',
    category: 'Posters',
    serviceCategory: 'Posters and Flyers',
    aspect: 'portrait',
    imageUrl: '/src/assets/images/hero_editorial_poster_1796376265762.jpg',
    isSample: true,
    shortCaption: 'Promotional luxury visual poster with sculpted lighting and refined serif layout.',
    deliveryEstimate: '2–3 days',
    recommendedPackage: 'Standard Design',
    styleVariations: [
      { name: 'Dusty Rose & Charcoal', palette: ['#211F24', '#B88C9A', '#F1EAE4'], note: 'Moody editorial studio finish' },
      { name: 'Warm Travertine Ivory', palette: ['#D9C9B8', '#302B32', '#F1EAE4'], note: 'Sunlit natural stone aesthetic' },
      { name: 'Plum Dusk Monochrome', palette: ['#302B32', '#B8AFB5', '#D9C9B8'], note: 'Minimalist gallery print' },
    ],
  },
  {
    id: 'eleanor-wedding-suite',
    title: 'Botanical Wax-Seal Wedding Suite',
    category: 'Invitations',
    serviceCategory: 'Invitations and Cards',
    aspect: 'landscape',
    imageUrl: '/src/assets/images/wedding_invitation_suite_1796376266222.jpg',
    isSample: true,
    shortCaption: 'Complete wedding & RSVP invitation stationery designed for print and WhatsApp sharing.',
    deliveryEstimate: '2–4 days',
    recommendedPackage: 'Standard Design',
    styleVariations: [
      { name: 'Ivory & Dusty Rose Ribbon', palette: ['#F1EAE4', '#B88C9A', '#302B32'], note: 'Romantic heirloom stationery' },
      { name: 'Warm Sand & Gold Serif', palette: ['#D9C9B8', '#8C735B', '#211F24'], note: 'Classic warm minimalist' },
      { name: 'Midnight Velvet Invitation', palette: ['#211F24', '#D9C9B8', '#B88C9A'], note: 'Evening formal gala tone' },
    ],
  },
  {
    id: 'synaesthesia-exhibition',
    title: 'Synaesthesia Music & Art Poster',
    category: 'Posters',
    serviceCategory: 'Posters and Flyers',
    aspect: 'portrait',
    imageUrl: '/src/assets/images/event_jazz_poster_1796376267724.jpg',
    isSample: true,
    shortCaption: 'Exhibition and live evening event poster combining geometric forms and archival type.',
    deliveryEstimate: '1–2 days',
    recommendedPackage: 'Basic Design',
    styleVariations: [
      { name: 'Archival Cream & Rose', palette: ['#F1EAE4', '#B88C9A', '#211F24'], note: 'Museum print aesthetic' },
      { name: 'Charcoal & Beige Contrast', palette: ['#211F24', '#D9C9B8', '#B8AFB5'], note: 'Bold evening announcement' },
    ],
  },
  {
    id: 'aura-botanical-ad',
    title: 'Aura Skincare Product Creative',
    category: 'Business',
    serviceCategory: 'Business and Professional Designs',
    aspect: 'landscape',
    imageUrl: '/src/assets/images/product_skincare_ad_1796376267601.jpg',
    isSample: true,
    shortCaption: 'Commercial product showcase crafted for brand launches, catalogs, and web banners.',
    deliveryEstimate: '2–3 days',
    recommendedPackage: 'Standard Design',
    styleVariations: [
      { name: 'Warm Limestone Daylight', palette: ['#D9C9B8', '#B88C9A', '#302B32'], note: 'Clean natural product look' },
      { name: 'Soft Plum Evening Editorial', palette: ['#302B32', '#F1EAE4', '#B88C9A'], note: 'High-contrast luxury framing' },
    ],
  },
  {
    id: 'solstice-arches-art',
    title: 'Solstice Architectural Dreamscape',
    category: 'Cards',
    serviceCategory: 'Personal and Creative Designs',
    aspect: 'portrait',
    imageUrl: '/src/assets/images/custom_ai_artwork_1796376267093.jpg',
    isSample: true,
    shortCaption: 'Custom AI-assisted digital artwork tailored for prints, book covers, and keepsakes.',
    deliveryEstimate: '2–3 days',
    recommendedPackage: 'Standard Design',
    styleVariations: [
      { name: 'Dusk Mist & Rose', palette: ['#302B32', '#B88C9A', '#D9C9B8'], note: 'Serene architectural atmosphere' },
      { name: 'Warm Parchment Etching', palette: ['#D9C9B8', '#211F24', '#F1EAE4'], note: 'Fine art print framing' },
    ],
  },
  {
    id: 'rosa-canina-botany',
    title: 'Rosa Canina Botanical Study Plate',
    category: 'Education',
    serviceCategory: 'Education Designs',
    aspect: 'landscape',
    imageUrl: '/src/assets/images/educational_botany_plate_1796376267919.jpg',
    isSample: true,
    shortCaption: 'Structured educational illustration & labeled anatomy chart for classes and projects.',
    deliveryEstimate: '2–3 days',
    recommendedPackage: 'Standard Design',
    styleVariations: [
      { name: 'Archival Botanical Ivory', palette: ['#F1EAE4', '#B88C9A', '#302B32'], note: 'Museum scientific study' },
      { name: 'Dark Slate Classroom Board', palette: ['#211F24', '#D9C9B8', '#B88C9A'], note: 'High-visibility presentation slide' },
    ],
  },
  {
    id: 'atelier-social-carousel',
    title: 'Seasonal Lookbook Social Carousel',
    category: 'Social Media',
    serviceCategory: 'Business and Professional Designs',
    aspect: 'square',
    graphicPlate: 'social-campaign',
    isSample: true,
    shortCaption: 'Cohesive Instagram & WhatsApp story pack built around your brand palette.',
    deliveryEstimate: '1–2 days',
    recommendedPackage: 'Standard Design',
    styleVariations: [
      { name: 'Editorial Plum & Rose', palette: ['#302B32', '#B88C9A', '#F1EAE4'], note: 'Calm gallery grid look' },
      { name: 'Warm Beige Minimal', palette: ['#D9C9B8', '#211F24', '#F1EAE4'], note: 'Warm lifestyle feed' },
    ],
  },
  {
    id: 'monograph-pitch-deck',
    title: 'Studio Keynote & Academic Deck',
    category: 'Presentations',
    serviceCategory: 'Education Designs',
    aspect: 'landscape',
    graphicPlate: 'presentation-deck',
    isSample: true,
    shortCaption: 'Clean multi-slide Canva & PDF presentation designed for clarity and visual calm.',
    deliveryEstimate: '3–5 days',
    recommendedPackage: 'Premium Design Package',
    styleVariations: [
      { name: 'Charcoal Monograph', palette: ['#211F24', '#D9C9B8', '#B88C9A'], note: 'Executive dark slide theme' },
      { name: 'Soft Ivory Academic', palette: ['#F1EAE4', '#302B32', '#B88C9A'], note: 'Readable lecture & thesis deck' },
    ],
  },
  {
    id: 'renaissance-timeline-chart',
    title: 'Visual History & Project Timeline',
    category: 'Timelines and Charts',
    serviceCategory: 'Education Designs',
    aspect: 'landscape',
    graphicPlate: 'timeline-chart',
    isSample: true,
    shortCaption: 'Structured milestone timeline, study roadmap, or comparative infographic chart.',
    deliveryEstimate: '2–3 days',
    recommendedPackage: 'Basic Design',
    styleVariations: [
      { name: 'Warm Beige Editorial', palette: ['#302B32', '#D9C9B8', '#B88C9A'], note: 'Clear chronological hierarchy' },
      { name: 'Minimalist Slate', palette: ['#211F24', '#F1EAE4', '#B8AFB5'], note: 'Print-ready project poster' },
    ],
  },
  {
    id: 'milestone-greeting-card',
    title: 'Keepsake Birthday & Milestone Card',
    category: 'Cards',
    serviceCategory: 'Invitations and Cards',
    aspect: 'portrait',
    graphicPlate: 'greeting-card',
    isSample: true,
    shortCaption: 'Personalized illustrated greeting card with bespoke typography and heartfelt message.',
    deliveryEstimate: '1–2 days',
    recommendedPackage: 'Basic Design',
    styleVariations: [
      { name: 'Dusty Rose Keepsake', palette: ['#302B32', '#B88C9A', '#F1EAE4'], note: 'Warm intimate greeting' },
      { name: 'Ivory & Linen', palette: ['#F1EAE4', '#D9C9B8', '#302B32'], note: 'Folded print card layout' },
    ],
  },
  {
    id: 'atelier-bistro-menu',
    title: 'Boutique Café Menu & Price Card',
    category: 'Business',
    serviceCategory: 'Business and Professional Designs',
    aspect: 'portrait',
    graphicPlate: 'business-menu',
    isSample: true,
    shortCaption: 'Refined print and digital menu layout for hospitality, salons, and boutiques.',
    deliveryEstimate: '2–3 days',
    recommendedPackage: 'Standard Design',
    styleVariations: [
      { name: 'Plum Charcoal Menu', palette: ['#211F24', '#D9C9B8', '#B88C9A'], note: 'Evening dining & studio tone' },
      { name: 'Sandstone Print', palette: ['#D9C9B8', '#211F24', '#302B32'], note: 'Tactile cafe card aesthetic' },
    ],
  },
  {
    id: 'workshop-event-flyer',
    title: 'Creative Workshop & Pop-Up Flyer',
    category: 'Flyers',
    serviceCategory: 'Posters and Flyers',
    aspect: 'portrait',
    graphicPlate: 'event-flyer',
    isSample: true,
    shortCaption: 'High-clarity announcement flyer formatted for both print distribution and social feeds.',
    deliveryEstimate: '1–2 days',
    recommendedPackage: 'Basic Design',
    styleVariations: [
      { name: 'Rose Accent Night', palette: ['#302B32', '#B88C9A', '#F1EAE4'], note: 'Clean event hierarchy' },
      { name: 'Warm Cream Poster', palette: ['#F1EAE4', '#211F24', '#D9C9B8'], note: 'High-contrast daylight flyer' },
    ],
  },
];

export const VISUAL_CATEGORIES: VisualCategoryCard[] = [
  {
    id: 'cat-posters',
    title: 'Posters',
    portfolioFilter: 'Posters',
    imageUrl: '/src/assets/images/hero_editorial_poster_1796376265762.jpg',
    caption: 'Events, concerts & exhibitions',
  },
  {
    id: 'cat-invitations',
    title: 'Invitations',
    portfolioFilter: 'Invitations',
    imageUrl: '/src/assets/images/wedding_invitation_suite_1796376266222.jpg',
    caption: 'Weddings, birthdays & galas',
  },
  {
    id: 'cat-business-ads',
    title: 'Business Ads',
    portfolioFilter: 'Business',
    graphicPlate: 'business-menu',
    caption: 'Menus, catalogs & promos',
  },
  {
    id: 'cat-social-media',
    title: 'Social Media Designs',
    portfolioFilter: 'Social Media',
    graphicPlate: 'social-campaign',
    caption: 'Reels covers, posts & stories',
  },
  {
    id: 'cat-product-creatives',
    title: 'Product Creatives',
    portfolioFilter: 'Business',
    imageUrl: '/src/assets/images/product_skincare_ad_1796376267601.jpg',
    caption: 'Brand launches & showcases',
  },
  {
    id: 'cat-educational',
    title: 'Educational Designs',
    portfolioFilter: 'Education',
    imageUrl: '/src/assets/images/educational_botany_plate_1796376267919.jpg',
    caption: 'Charts, timelines & study plates',
  },
  {
    id: 'cat-presentations',
    title: 'Presentations',
    portfolioFilter: 'Presentations',
    graphicPlate: 'presentation-deck',
    caption: 'School, pitch & keynote decks',
  },
  {
    id: 'cat-custom-ai-art',
    title: 'Custom AI Art',
    portfolioFilter: 'Cards',
    imageUrl: '/src/assets/images/custom_ai_artwork_1796376267093.jpg',
    caption: 'Bespoke concepts & fine prints',
  },
];

export const CORE_SERVICE_GROUPS: CoreServiceGroup[] = [
  {
    id: 'service-invitations-cards',
    title: 'Invitations and Cards',
    subtitle: 'Memorable keepsakes for weddings, birthdays, anniversaries, and intimate celebrations.',
    portfolioFilter: 'Invitations',
    imageUrl: '/src/assets/images/wedding_invitation_suite_1796376266222.jpg',
    deliverables: ['Digital & print-ready invitations', 'Greeting & thank-you cards', 'RSVP & event schedule cards'],
    popularFor: 'Weddings, birthdays, baby showers, seasonal greetings',
  },
  {
    id: 'service-posters-flyers',
    title: 'Posters and Flyers',
    subtitle: 'Visual announcements crafted to draw attention at a glance—online or in print.',
    portfolioFilter: 'Posters',
    imageUrl: '/src/assets/images/event_jazz_poster_1796376267724.jpg',
    deliverables: ['Promotional & concert posters', 'Workshop & pop-up flyers', 'Exhibition & campus announcements'],
    popularFor: 'Events, launches, community gatherings, local brands',
  },
  {
    id: 'service-education-designs',
    title: 'Education Designs',
    subtitle: 'Clear, engaging academic visuals for students, teachers, researchers, and workshops.',
    portfolioFilter: 'Education',
    imageUrl: '/src/assets/images/educational_botany_plate_1796376267919.jpg',
    deliverables: ['Study charts & labeled diagrams', 'Timelines & school timetables', 'Presentations & project posters'],
    popularFor: 'Assignments, science fairs, classroom boards, thesis decks',
  },
  {
    id: 'service-business-professional',
    title: 'Business and Professional Designs',
    subtitle: 'Cohesive commercial visuals tailored to elevate small businesses and independent creators.',
    portfolioFilter: 'Business',
    imageUrl: '/src/assets/images/product_skincare_ad_1796376267601.jpg',
    deliverables: ['Product ads & social media kits', 'Menus, price lists & brochures', 'Certificates & brand pitch decks'],
    popularFor: 'Boutiques, cafes, skincare & fashion labels, coaches',
  },
  {
    id: 'service-personal-creative',
    title: 'Personal and Creative Designs',
    subtitle: 'Bring a rough sketch, mood, or story—we transform it into custom AI-assisted visual art.',
    portfolioFilter: 'Cards',
    imageUrl: '/src/assets/images/custom_ai_artwork_1796376267093.jpg',
    deliverables: ['Custom AI-assisted digital art', 'Wall art & book cover concepts', 'Personalized gift prints & collages'],
    popularFor: 'Gifts, creative direction, personal milestones, room prints',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic-design',
    name: 'Basic Design',
    priceLabel: 'Request Quote',
    priceSubtext: 'Single-page or single-format custom piece',
    turnaround: '1–2 business days',
    revisions: 'Up to 2 revisions',
    summary: 'Ideal for a focused single poster, invitation, greeting card, timetable, or social post.',
    features: [
      '1 tailored visual concept around your brief',
      'AI-assisted imagery + Canva layout refinement',
      'High-resolution PNG / PDF export',
      'Up to 2 rounds of adjustments',
      'Direct WhatsApp preview & feedback',
    ],
    bestFor: 'Quick invitations, single flyers, social announcements',
  },
  {
    id: 'standard-design',
    name: 'Standard Design',
    priceLabel: 'Request Quote',
    priceSubtext: 'Multi-element or dual-format design',
    turnaround: '2–3 business days',
    revisions: 'Up to 4 revisions',
    recommended: true,
    summary: 'Our balanced choice for detailed event suites, product creatives, educational charts, or menus.',
    features: [
      '2 initial creative directions to choose from',
      'Print-ready + mobile/social aspect ratio formats',
      'Custom color matching & logo integration',
      'Editable Canva link included on request',
      'Up to 4 rounds of careful manual refinement',
    ],
    bestFor: 'Wedding suites, business promotions, educational plates',
  },
  {
    id: 'premium-package',
    name: 'Premium Design Package',
    priceLabel: 'Request Quote',
    priceSubtext: 'Complete multi-piece creative suite',
    turnaround: '3–5 business days (Priority)',
    revisions: 'Priority collaborative revisions',
    summary: 'Comprehensive visual package for presentations, brand launches, full event sets, or custom art series.',
    features: [
      'Multi-slide deck or coordinated multi-piece set',
      'Bespoke AI art direction + full Canva customization',
      'All source-ready exports (PDF print, PNG, SVG/Canva)',
      'Priority WhatsApp communication & fast iterations',
      'Dedicated visual consistency review across every asset',
    ],
    bestFor: 'Full brand launches, presentations, wedding stationery suites',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Send your request',
    description: 'Share your idea, occasion, references, colors, and text through our order form or directly on WhatsApp.',
  },
  {
    step: '02',
    title: 'Receive confirmation',
    description: 'We review your brief, confirm scope, timeline, and package details directly with you on WhatsApp.',
  },
  {
    step: '03',
    title: 'Design creation',
    description: 'We craft bespoke visuals using AI-assisted art direction and Canva, customized manually to your vision.',
  },
  {
    step: '04',
    title: 'Review and revise',
    description: 'Preview drafts comfortably and request refinements to typography, layout, colors, or imagery.',
  },
  {
    step: '05',
    title: 'Final delivery',
    description: 'Receive crisp high-resolution print and digital files (and editable Canva links where included).',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How does Nōwæh create designs?',
    answer:
      'Every project starts with your idea. We combine AI-assisted visual generation with Canva layout craftsmanship and manual customization—reviewing typography, color harmony, and details by hand before delivery.',
  },
  {
    question: 'What types of designs can I order?',
    answer:
      'You can request invitations, greeting cards, promotional posters, flyers, business ads, menus, social media creatives, certificates, school or keynote presentations, educational charts, timetables, timelines, and custom digital art.',
  },
  {
    question: 'Can I share my own photos, logo, or rough sketch?',
    answer:
      'Yes. You can upload a reference image or logo directly in the order form, or send inspiration photos, sketches, and brand guidelines via WhatsApp on +91 7036056042.',
  },
  {
    question: 'How do pricing and confirmation work?',
    answer:
      'Once you submit your request or message us on WhatsApp with your design type and package preference (Basic, Standard, or Premium), we confirm the exact quote and delivery date before starting work.',
  },
  {
    question: 'In what formats will I receive my final design?',
    answer:
      'Final designs are delivered in crisp high-resolution PNG/JPG for digital sharing and print-ready PDF. Editable Canva links are available with Standard and Premium packages upon request.',
  },
  {
    question: 'Are the gallery images on this website real customer work or samples?',
    answer:
      'Every sample artwork displayed in the gallery is clearly labeled as a Sample Design to demonstrate the visual styles, layouts, and categories we create around your ideas.',
  },
];

export const DESIGN_TYPE_OPTIONS = [
  'Poster',
  'Flyer',
  'Wedding / Event Invitation',
  'Greeting Card',
  'Social Media Creative',
  'Business Ad / Product Creative',
  'Menu / Brochure',
  'Educational Chart / Diagram',
  'Presentation Deck',
  'Timeline / Timetable',
  'Certificate',
  'Custom AI Artwork',
  'Other Custom Design',
];

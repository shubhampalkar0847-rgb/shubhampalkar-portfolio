export type AdmallArtworkCategory = 'brochure' | 'social' | 'campaign';

export interface AdmallArtworkItem {
  id: string;
  title: string;
  category: AdmallArtworkCategory;
  categoryLabel: string;
  mediaBase: string;
  alt: string;
  note: string;
}

export interface AdmallVideoItem {
  id: string;
  title: string;
  format: string;
  src: string;
  posterBase: string;
  aspectClass: string;
  description: string;
  credits: string;
}

export interface AdmallWebsiteCapture {
  id: string;
  title: string;
  viewport: 'desktop' | 'mobile';
  viewportLabel: string;
  sectionTag: string;
  routeLabel: string;
  mediaBase: string;
  alt: string;
  caption: string;
}

export interface AdmallServicePillar {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export const admallCaseStudy = {
  brand: 'ADMALL INDIA',
  tagline: 'CONCEPTS • CREATIONS • CURATIONS',
  footerTagline: 'THINK. CREATE. REACH. PERFORM. GROW.',
  founder: 'Paresh Trivedi',
  location: 'Navi Mumbai, Maharashtra, India',
  role: 'Multimedia & Digital Creative Specialist — Contributed across branding, social creatives, brochures, promotional videos, AI visuals & web implementation',
  websiteUrl: 'https://admallindia.com/',
  contactEmail: 'admallindiagroup@gmail.com',
  contactPhone: '+91 93221 06632',
  logoOfficialPng: '/media/admall/admall-logo.png',
  logoMarkPng: '/media/admall/admall-mark.png',
  brandStatement:
    'A full-spectrum creative, multimedia, and performance growth agency founded by Paresh Trivedi in Navi Mumbai—focused on transforming emerging brands into scalable businesses through structured brand engineering, strategic storytelling, multimedia production, digital campaigns, and AI-enabled marketing.',
  creativeDirection:
    'Built around strict discipline rather than decorative effects: deep authoritative Navy Blue (#0B1F4D) for strategic trust paired with bold Signal Orange (#F97316) for energy and calls-to-action on crisp white and cool light-slate surfaces, using zero gradients across corporate collateral, digital campaigns, and the official web platform.',
  palette: [
    { name: 'AdMall Navy', hex: '#0B1F4D', usage: 'Primary strategic tone, headers, dark panels' },
    { name: 'Signal Orange', hex: '#F97316', usage: 'Primary CTA emphasis, badges, momentum highlights' },
    { name: 'Editorial White', hex: '#FFFFFF', usage: 'Clean corporate cards, brochures, website surfaces' },
    { name: 'Slate Mist', hex: '#F1F5F9', usage: 'Alternating light sections and UI framing' },
    { name: 'Deep Ink', hex: '#0F172A', usage: 'High-contrast editorial body typography' },
  ],
  servicePillars: [
    {
      number: '01',
      title: 'Brand Engineering',
      summary: 'Foundational identity systems, positioning strategy, corporate brochures, and institutional visual language.',
      deliverables: ['Brand Positioning', 'Visual Identity', 'Corporate Collateral'],
    },
    {
      number: '02',
      title: 'Multimedia Production',
      summary: 'Commercial brand films, promotional agency spots, vertical growth reels, and event coverage edits.',
      deliverables: ['Brand Films', 'Promo Spots', 'Vertical Reels'],
    },
    {
      number: '03',
      title: 'Digital Marketing',
      summary: 'Multi-channel creative campaigns, website systems, and cohesive messaging built for conversion.',
      deliverables: ['Website Architecture', 'Campaign Design', 'Funnel Messaging'],
    },
    {
      number: '04',
      title: 'Performance & Lead Generation',
      summary: 'High-intent direct-response posters, growth programme creatives, and measurable acquisition assets.',
      deliverables: ['SBO Programme', 'Lead-Gen Creatives', 'F4 Navi Mumbai'],
    },
    {
      number: '05',
      title: 'AI-Powered Marketing',
      summary: 'Next-generation visual production workflows accelerating ad concepts, variations, and turnaround.',
      deliverables: ['AI Visual Production', 'Rapid Concepting', 'Multi-Format Scaling'],
    },
  ] as AdmallServicePillar[],
  liveCampaignHighlights: [
    {
      client: 'Ghungroo',
      scope: 'Live case study featured on admallindia.com',
      detail: 'Cultural and hospitality brand storytelling delivered across social campaigns and website showcase.',
    },
    {
      client: 'COMBO JUMBO',
      scope: 'Live case study featured on admallindia.com',
      detail: 'High-impact promotional creatives and visual identity execution structured for retail recall.',
    },
    {
      client: 'Satellite City Icon Awards 2026',
      scope: 'Regional award ceremony visual & event production',
      detail: 'Stage branding photography, event coverage, and corporate recognition collateral across Navi Mumbai.',
    },
  ],
  brochures: [
    {
      id: 'brochure-cover',
      title: 'Corporate Brochure Cover — Concepts • Creations • Curations',
      category: 'brochure' as const,
      categoryLabel: 'Corporate Brochure',
      mediaBase: '/media/admall/brochure-cover',
      alt: 'ADMALL INDIA corporate brochure cover design in navy blue and orange',
      note: 'Flagship corporate brochure cover establishing the solid navy and signal orange grid.',
    },
    {
      id: 'brands-into-businesses',
      title: 'Turning Brands into Scalable Businesses',
      category: 'brochure' as const,
      categoryLabel: 'Corporate Brochure',
      mediaBase: '/media/admall/brands-into-businesses',
      alt: 'ADMALL INDIA brochure spread turning brands into scalable businesses',
      note: 'Core agency thesis linking creative strategy directly to revenue performance.',
    },
    {
      id: 'brochure-services',
      title: 'Integrated 360° Agency Services Matrix',
      category: 'brochure' as const,
      categoryLabel: 'Corporate Brochure',
      mediaBase: '/media/admall/brochure-services',
      alt: 'ADMALL INDIA brochure services overview page',
      note: 'Structured service breakdown covering Brand Engineering, Multimedia, Digital & AI Marketing.',
    },
    {
      id: 'brochure-experience',
      title: 'Agency Experience & Execution Framework',
      category: 'brochure' as const,
      categoryLabel: 'Corporate Brochure',
      mediaBase: '/media/admall/brochure-experience',
      alt: 'ADMALL INDIA agency experience brochure layout',
      note: 'Editorial spread highlighting 360-degree planning and execution track record.',
    },
    {
      id: 'brochure-impact',
      title: 'Strategic Brand & Campaign Impact',
      category: 'brochure' as const,
      categoryLabel: 'Corporate Brochure',
      mediaBase: '/media/admall/brochure-impact',
      alt: 'ADMALL INDIA strategic brand impact collateral page',
      note: 'Clean typographic hierarchy demonstrating measurable client outcomes.',
    },
    {
      id: 'brochure-partner',
      title: 'Partnership Overview & Agency Credentials',
      category: 'brochure' as const,
      categoryLabel: 'Corporate Brochure',
      mediaBase: '/media/admall/brochure-partner',
      alt: 'ADMALL INDIA partnership brochure layout',
      note: 'Client onboarding summary designed for executive briefings and proposals.',
    },
  ] as AdmallArtworkItem[],
  selectedArtwork: [
    {
      id: 'strategic-marketing-poster',
      title: 'Strategic Marketing Campaign Key Visual',
      category: 'campaign' as const,
      categoryLabel: 'Digital Campaign',
      mediaBase: '/media/admall/strategic-marketing-poster',
      alt: 'ADMALL INDIA strategic marketing key visual poster',
      note: 'High-contrast executive campaign poster for positioning and strategic outreach.',
    },
    {
      id: 'f4-navi-mumbai',
      title: 'F4 Navi Mumbai — Regional Growth Initiative',
      category: 'campaign' as const,
      categoryLabel: 'Lead Generation',
      mediaBase: '/media/admall/f4-navi-mumbai',
      alt: 'F4 Navi Mumbai campaign poster designed for ADMALL INDIA',
      note: 'Targeted local business networking campaign creative built for high recall.',
    },
    {
      id: 'sbo-programme',
      title: 'Small Business Owners (SBO) Growth Programme',
      category: 'social' as const,
      categoryLabel: 'Social Campaign',
      mediaBase: '/media/admall/sbo-programme',
      alt: 'ADMALL INDIA SBO Programme promotional artwork',
      note: 'Performance-focused social creative driving registrations from MSME founders.',
    },
    {
      id: 'growth-system-cta',
      title: 'Structured Brand & Growth System CTA',
      category: 'social' as const,
      categoryLabel: 'Social Media Creative',
      mediaBase: '/media/admall/growth-system-cta',
      alt: 'ADMALL INDIA growth system social media graphic',
      note: 'Direct-response social campaign creative highlighting lead pipelines.',
    },
    {
      id: 'vision-to-growth',
      title: 'From Brand Vision to Measurable Growth',
      category: 'social' as const,
      categoryLabel: 'Social Media Creative',
      mediaBase: '/media/admall/vision-to-growth',
      alt: 'ADMALL INDIA vision to growth social creative',
      note: 'Thought-leadership brand storytelling carousel graphic.',
    },
    {
      id: 'anant-chaturthi-poster',
      title: 'Anant Chaturthi Festive Brand Greeting',
      category: 'social' as const,
      categoryLabel: 'Festive Social Post',
      mediaBase: '/media/admall/anant-chaturthi-poster',
      alt: 'ADMALL INDIA Anant Chaturthi festive greeting poster',
      note: 'Cultural regional outreach poster integrating clean brand discipline.',
    },
    {
      id: 'satellite-city-awards',
      title: 'Satellite City Icon Awards 2026 Coverage',
      category: 'campaign' as const,
      categoryLabel: 'Event & Identity',
      mediaBase: '/media/admall/satellite-city-awards',
      alt: 'ADMALL INDIA coverage at Satellite City Icon Awards 2026',
      note: 'On-ground event recognition creative and visual documentation in Navi Mumbai.',
    },
  ] as AdmallArtworkItem[],
  videos: [
    {
      id: 'admall-brand-film',
      title: 'ADMALL INDIA — Brand Strategy & Agency Vision Film',
      format: '16:9 Brand Film',
      src: '/media/admall/admall-brand-film.mp4',
      posterBase: '/media/admall/admall-brand-film-poster',
      aspectClass: 'aspect-video',
      description: 'Corporate agency showpiece introducing Paresh Trivedi’s 360-degree brand engineering approach.',
      credits: 'Direction, Editing & Motion Graphics by Shubham Palkar',
    },
    {
      id: 'admall-promo',
      title: '360° Multimedia & Performance Agency Spot',
      format: '16:9 Commercial Spot',
      src: '/media/admall/admall-promo.mp4',
      posterBase: '/media/admall/admall-promo-poster',
      aspectClass: 'aspect-video',
      description: 'Kinetic typography and campaign cut showcasing services across branding, ads, and digital growth.',
      credits: 'Motion Design & Edit by Shubham Palkar',
    },
    {
      id: 'admall-growth-reel',
      title: 'Lead Generation & Performance Growth Vertical Reel',
      format: '9:16 Social Reel',
      src: '/media/admall/admall-growth-reel.mp4',
      posterBase: '/media/admall/admall-growth-reel-poster',
      aspectClass: 'aspect-[9/16] max-h-[420px] mx-auto',
      description: 'High-retention vertical format video tailored for Instagram Reels and Meta performance ads.',
      credits: 'Vertical Motion Edit by Shubham Palkar',
    },
  ] as AdmallVideoItem[],
  websiteCaptures: [
    {
      id: 'admall-home-desktop',
      title: 'Homepage Hero & Positioning Banner',
      viewport: 'desktop' as const,
      viewportLabel: 'Desktop 1440×900',
      sectionTag: 'Hero & Nav',
      routeLabel: 'admallindia.com/',
      mediaBase: '/media/website-captures/admall/desktop/admall-home-desktop',
      alt: 'Genuine browser capture of ADMALL INDIA live homepage on desktop',
      caption: 'Live desktop render captured from admallindia.com showing primary agency positioning, CTA hierarchy, and navigation.',
    },
    {
      id: 'admall-about-section',
      title: 'About & Agency Thesis Section',
      viewport: 'desktop' as const,
      viewportLabel: 'Desktop 1440×900',
      sectionTag: 'About',
      routeLabel: 'admallindia.com/#about',
      mediaBase: '/media/website-captures/admall/sections/admall-about-section',
      alt: 'Genuine browser capture of ADMALL INDIA About section on desktop',
      caption: 'Actual rendered positioning block detailing full-funnel strategy and creative accountability.',
    },
    {
      id: 'admall-services-section',
      title: '5-Pillar Agency Services Architecture',
      viewport: 'desktop' as const,
      viewportLabel: 'Desktop 1440×900',
      sectionTag: 'Services',
      routeLabel: 'admallindia.com/#services',
      mediaBase: '/media/website-captures/admall/sections/admall-services-section',
      alt: 'Genuine browser capture of ADMALL INDIA Services section on desktop',
      caption: 'Structured service cards covering Brand Engineering, Multimedia Production, Digital Marketing, Performance, and AI-Powered Marketing.',
    },
    {
      id: 'admall-work-section',
      title: 'Work & Client Case Studies (Ghungroo & Combo Jumbo)',
      viewport: 'desktop' as const,
      viewportLabel: 'Desktop 1440×900',
      sectionTag: 'Portfolio',
      routeLabel: 'admallindia.com/#work',
      mediaBase: '/media/website-captures/admall/sections/admall-work-section',
      alt: 'Genuine browser capture of ADMALL INDIA Work section on desktop',
      caption: 'Unmodified live capture showing client case studies (Note: dynamic API media assets on api.admallindia.com were blocked by CORS/404 during inspection).',
    },
    {
      id: 'admall-contact-section',
      title: 'Contact Form & Consultation Block',
      viewport: 'desktop' as const,
      viewportLabel: 'Desktop 1440×900',
      sectionTag: 'Contact',
      routeLabel: 'admallindia.com/#contact',
      mediaBase: '/media/website-captures/admall/sections/admall-contact-section',
      alt: 'Genuine browser capture of ADMALL INDIA Contact section',
      caption: 'Clean consultation lead form pairing Navi Mumbai studio contact info with signal-orange action states.',
    },
    {
      id: 'admall-footer-desktop',
      title: 'Footer — Think. Create. Reach. Perform. Grow.',
      viewport: 'desktop' as const,
      viewportLabel: 'Desktop 1440×900',
      sectionTag: 'Footer',
      routeLabel: 'admallindia.com/#footer',
      mediaBase: '/media/website-captures/admall/desktop/admall-footer-desktop',
      alt: 'Genuine browser capture of ADMALL INDIA Footer on desktop',
      caption: 'Solid navy footer anchoring the 5-word agency tagline, sitemap links, and Navi Mumbai address.',
    },
    {
      id: 'admall-home-mobile',
      title: 'Mobile Homepage Viewport',
      viewport: 'mobile' as const,
      viewportLabel: 'Mobile 390×844',
      sectionTag: 'Mobile Hero',
      routeLabel: 'admallindia.com/',
      mediaBase: '/media/website-captures/admall/mobile/admall-home-mobile',
      alt: 'Genuine mobile browser capture of ADMALL INDIA homepage at 390x844',
      caption: 'Responsive mobile header and hero stack with hamburger drawer trigger and direct Call / WhatsApp action bar.',
    },
    {
      id: 'admall-services-mobile',
      title: 'Mobile Services Stack',
      viewport: 'mobile' as const,
      viewportLabel: 'Mobile 390×844',
      sectionTag: 'Mobile Services',
      routeLabel: 'admallindia.com/#services',
      mediaBase: '/media/website-captures/admall/mobile/admall-services-mobile',
      alt: 'Genuine mobile browser capture of ADMALL INDIA services at 390x844',
      caption: 'Single-column vertical stacking of service pillars tailored for thumb-friendly reading.',
    },
    {
      id: 'admall-footer-mobile',
      title: 'Mobile Footer & Sticky Action Dock',
      viewport: 'mobile' as const,
      viewportLabel: 'Mobile 390×844',
      sectionTag: 'Mobile Footer',
      routeLabel: 'admallindia.com/#footer',
      mediaBase: '/media/website-captures/admall/mobile/admall-footer-mobile',
      alt: 'Genuine mobile browser capture of ADMALL INDIA footer at 390x844',
      caption: 'Responsive footer paired with persistent bottom Call ADMALL and WhatsApp lead triggers.',
    },
  ] as AdmallWebsiteCapture[],
};

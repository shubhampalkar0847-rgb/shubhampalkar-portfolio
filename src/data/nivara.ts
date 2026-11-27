export interface NivaraCaptureItem {
  id: string;
  title: string;
  viewport: 'desktop' | 'sections' | 'mobile';
  viewportLabel: string;
  routeLabel: string;
  dataState: 'Completed UI & Real Copy' | 'Interactive Search & Comparison UI' | 'Sample Dev Card ([DEV TEST DATA])';
  mediaBase: string;
  alt: string;
  caption: string;
}

export interface NivaraFeatureBlock {
  number: string;
  title: string;
  summary: string;
  status: string;
}

export const nivaraCaseStudy = {
  brand: 'NIVARA PROPERTIES',
  subtitle: 'Navi Mumbai Real Estate Advisory & WordPress Discovery Platform',
  environmentLabel: 'Local WordPress Development Project',
  localUrl: 'http://nivara-properties.local/',
  role: 'Web Designer, WordPress UI Architect & Front-End Layout Engineer',
  regionFocus: 'Navi Mumbai & Panvel (Kharghar, Ulwe, Panvel, Pushpak Nagar)',
  overview:
    'Built in LocalWP as an end-to-end real estate discovery and property advisory WordPress platform tailored for Navi Mumbai buyers. The system structures RERA-verified advisories, multi-criteria property search, locality micro-market hubs, and side-by-side comparison workflows—kept cleanly separate from production launch data via explicit [DEV TEST DATA] sandbox cards.',
  designDirection:
    'Architectural light surfaces (#FFFFFF and #F8FAFC) anchored by deep midnight slate (#0F172A) navigation, high-trust cerulean cyan (#0EA5E9 / #0284C7) trust accents, structured tabular cards, and persistent mobile consultation triggers (Call, WhatsApp, Enquire).',
  trackRecordStats: [
    { value: '100+', label: 'Happy Clients' },
    { value: '25+', label: 'Projects Showcased' },
    { value: '₹80+ Cr', label: 'Properties Sold' },
    { value: '500+', label: 'Site Visits Completed' },
    { value: '5+', label: 'Years in the Market' },
  ],
  architectureFeatures: [
    {
      number: '01',
      title: 'Multi-Criteria Property Search Hero',
      summary:
        'Instant buyer filter bar supporting Location, Configuration (1/2/3 BHK), and Budget dropdowns above four RERA-backed trust pillars.',
      status: 'Completed Homepage UI',
    },
    {
      number: '02',
      title: 'Locality Discovery Hub',
      summary:
        'Dedicated micro-market corridor cards for Kharghar, Ulwe, Panvel, and Pushpak Nagar highlighting connectivity and growth drivers.',
      status: 'Completed Homepage Grid',
    },
    {
      number: '03',
      title: 'Property Cards & /projects/ Archive',
      summary:
        'Card templates displaying locality badges, status pills (NEW LAUNCH), usable carpet area, indicative pricing, and MahaRERA compliance slots.',
      status: 'Populated with [DEV TEST DATA]',
    },
    {
      number: '04',
      title: 'Side-by-Side Compare & Single Detail Pages',
      summary:
        'Dedicated project detail layouts (/property/...) plus interactive comparison table and free site-visit booking CTA.',
      status: 'Dev Template Verified',
    },
  ] as NivaraFeatureBlock[],
  captures: [
    {
      id: 'nivara-home-desktop',
      title: 'Homepage Hero, Header & Buyer Filter Bar',
      viewport: 'desktop',
      viewportLabel: 'Desktop 1440×900',
      routeLabel: 'http://nivara-properties.local/',
      dataState: 'Completed UI & Real Copy',
      mediaBase: '/media/website-captures/nivara/desktop/nivara-home-desktop',
      alt: 'Genuine WordPress browser capture of Nivara Properties desktop homepage',
      caption:
        'Top navigation (Properties, Locations, Compare, Insights, About, Contact, Schedule Consultation) paired with the Discover Verified Real Estate search hero.',
    },
    {
      id: 'nivara-projects-listing-desktop',
      title: 'Full /projects/ Property Archive Template',
      viewport: 'desktop',
      viewportLabel: 'Desktop 1440×900',
      routeLabel: 'http://nivara-properties.local/projects/',
      dataState: 'Sample Dev Card ([DEV TEST DATA])',
      mediaBase: '/media/website-captures/nivara/desktop/nivara-projects-listing-desktop',
      alt: 'Genuine WordPress browser capture of Nivara Properties projects archive page',
      caption:
        'Archive grid route rendering structured property cards alongside explicit [DEV TEST DATA] & DEV PREVIEW placeholders during theme testing.',
    },
    {
      id: 'nivara-property-detail-desktop',
      title: 'Single Property Detail Page Template',
      viewport: 'desktop',
      viewportLabel: 'Desktop 1440×900',
      routeLabel: 'http://nivara-properties.local/property/dev-test-kharghar-residence-alpha/',
      dataState: 'Sample Dev Card ([DEV TEST DATA])',
      mediaBase: '/media/website-captures/nivara/desktop/nivara-property-detail-desktop',
      alt: 'Genuine WordPress browser capture of Nivara single property detail template',
      caption:
        'Custom post-type property page organizing configuration summary, indicative pricing, RERA notice, and consultation trigger.',
    },
    {
      id: 'nivara-footer-desktop',
      title: 'Desktop Advisory Footer & Trust Architecture',
      viewport: 'desktop',
      viewportLabel: 'Desktop 1440×900',
      routeLabel: 'http://nivara-properties.local/#footer',
      dataState: 'Completed UI & Real Copy',
      mediaBase: '/media/website-captures/nivara/desktop/nivara-footer-desktop',
      alt: 'Genuine WordPress browser capture of Nivara Properties desktop footer',
      caption:
        'Multi-column footer linking corridors, advisory links, and disclaimer area (captured unmodified from local dev build).',
    },
    {
      id: 'nivara-track-record-section',
      title: 'Verified Track Record Metrics Grid',
      viewport: 'sections',
      viewportLabel: 'Section Capture',
      routeLabel: 'http://nivara-properties.local/#track-record',
      dataState: 'Completed UI & Real Copy',
      mediaBase: '/media/website-captures/nivara/sections/nivara-track-record-section',
      alt: 'Genuine capture of Nivara Properties Verified Track Record section',
      caption:
        'Five KPI cards highlighting 100+ Happy Clients, 25+ Projects, ₹80+ Cr Sold, 500+ Site Visits, and 5+ Years in Navi Mumbai.',
    },
    {
      id: 'nivara-project-grid-section',
      title: '4-Card Residential Project Showcase Grid',
      viewport: 'sections',
      viewportLabel: 'Section Capture',
      routeLabel: 'http://nivara-properties.local/#projects',
      dataState: 'Sample Dev Card ([DEV TEST DATA])',
      mediaBase: '/media/website-captures/nivara/sections/nivara-project-grid-section',
      alt: 'Genuine capture of Nivara Properties 4-card residential project grid',
      caption:
        'Completed card system showing ARCHITECTURAL PREVIEW SVG placeholders and [DEV TEST DATA] fixtures prior to final developer inventory.',
    },
    {
      id: 'nivara-locality-hub-section',
      title: 'Locality Discovery Hub (4 Corridors)',
      viewport: 'sections',
      viewportLabel: 'Section Capture',
      routeLabel: 'http://nivara-properties.local/#locations',
      dataState: 'Completed UI & Real Copy',
      mediaBase: '/media/website-captures/nivara/sections/nivara-locality-hub-section',
      alt: 'Genuine capture of Nivara Locality Discovery Hub cards',
      caption:
        'Structured corridor guide for Kharghar, Ulwe, Panvel, and Pushpak Nagar helping buyers compare infrastructure nodes.',
    },
    {
      id: 'nivara-compare-section',
      title: 'Side-by-Side Compare & Consultation Strip',
      viewport: 'sections',
      viewportLabel: 'Section Capture',
      routeLabel: 'http://nivara-properties.local/#compare',
      dataState: 'Interactive Search & Comparison UI',
      mediaBase: '/media/website-captures/nivara/sections/nivara-compare-section',
      alt: 'Genuine capture of Nivara Compare Projects and Advisory CTA',
      caption:
        'Interactive comparison workflow allowing buyers to shortlist properties and evaluate carpet area, budget, and RERA state side by side.',
    },
    {
      id: 'nivara-home-mobile',
      title: 'Mobile Homepage Hero & Search Bar',
      viewport: 'mobile',
      viewportLabel: 'Mobile 390×844',
      routeLabel: 'http://nivara-properties.local/',
      dataState: 'Completed UI & Real Copy',
      mediaBase: '/media/website-captures/nivara/mobile/nivara-home-mobile',
      alt: 'Genuine mobile capture of Nivara Properties homepage at 390x844',
      caption:
        'Mobile navigation drawer and stacked buyer search inputs with zero horizontal overflow at 390px.',
    },
    {
      id: 'nivara-property-card-mobile',
      title: 'Mobile Property Card & Bottom Consultation Bar',
      viewport: 'mobile',
      viewportLabel: 'Mobile 390×844',
      routeLabel: 'http://nivara-properties.local/#projects',
      dataState: 'Sample Dev Card ([DEV TEST DATA])',
      mediaBase: '/media/website-captures/nivara/mobile/nivara-property-card-mobile',
      alt: 'Genuine mobile capture of Nivara property card at 390x844',
      caption:
        'Single-column card showing RERA pending badge, View Property Details button, + Compare trigger, and sticky Call / WhatsApp / Enquire bar.',
    },
    {
      id: 'nivara-locality-mobile',
      title: 'Mobile Locality Discovery Cards',
      viewport: 'mobile',
      viewportLabel: 'Mobile 390×844',
      routeLabel: 'http://nivara-properties.local/#locations',
      dataState: 'Completed UI & Real Copy',
      mediaBase: '/media/website-captures/nivara/mobile/nivara-locality-mobile',
      alt: 'Genuine mobile capture of Nivara locality cards at 390x844',
      caption:
        'Vertical responsive flow for corridor exploration cards keeping mobile typography readable above the sticky consultation dock.',
    },
  ] as NivaraCaptureItem[],
  deliverables: [
    'Custom WordPress theme layout architecture (header, filter hero, tracks, locality hub, archive & single detail)',
    'Clear visual distinction between finalized advisory copy and [DEV TEST DATA] inventory placeholders',
    'Interactive multi-project comparison state and RERA compliance card anatomy',
    'Mobile-first sticky Call, WhatsApp & Enquire consultation bar verified at 390×844',
  ],
};

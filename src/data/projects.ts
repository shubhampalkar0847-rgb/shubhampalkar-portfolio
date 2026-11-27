import type { PortfolioProject } from '../types/portfolio';

/**
 * Structured portfolio catalog.
 * Single source of truth for Selected Work, Graphic Design, Video & Motion,
 * VFX & Compositing, 3D & Digital Art, and Web & UI.
 */
export const projects: PortfolioProject[] = [
  // ==========================================================
  // VFX & COMPOSITING (4 Projects)
  // ==========================================================
  {
    id: 'nuke-warzone-composite',
    title: 'Warzone Green Screen Composite',
    subtitle: 'Foundry Nuke Multi-Element Keying & Atmospheric Integration',
    category: 'vfx',
    categoryLabel: 'VFX & Compositing',
    year: '2026',
    role: 'Lead VFX Compositor',
    client: 'Showreel Production',
    featured: true,
    featuredSpan: 'wide',
    thumbnail: {
      base: '/media/vfx/nuke-warzone-after',
      alt: 'Final Nuke composite of a soldier standing in a smoke-filled warzone street with fire and sparks',
    },
    previewVideo: '/media/vfx/nuke-warzone-comp.mp4',
    video: {
      src: '/media/vfx/nuke-warzone-comp.mp4',
      poster: '/media/vfx/nuke-warzone-comp-poster',
      duration: '0:06',
    },
    beforeAfter: {
      before: {
        base: '/media/vfx/nuke-warzone-before',
        alt: 'Raw ruined street background plate before foreground green-screen keying and FX layering',
      },
      after: {
        base: '/media/vfx/nuke-warzone-after',
        alt: 'Final graded Nuke composite with keyed subject, volumetric sparks, explosions, and light wrap',
      },
      beforeLabel: 'BG Plate (EXR)',
      afterLabel: 'Final Nuke Comp',
    },
    description:
      'Multi-layered Foundry Nuke shot integrating a live-action green-screen foreground plate into an atmospheric warzone street. Built with multi-node keying, edge despill, depth-matched atmospheric haze, spark/fire FX elements, directional light wrap, and Rec.709 filmic color grading.',
    credits: [
      'Compositing & Keying: Shubham Palkar',
      'FX Elements: Atmosphere-028, BurningBranch-008a, SparkHit',
    ],
    software: ['Foundry Nuke', 'Premiere Pro'],
    highlights: [
      'Clean edge extraction and spill suppression across hair, armor, and weapon silhouette',
      'Layered EXR atmosphere, debris sparks, and muzzle/explosion glow passes',
      'Depth-graded light wrap matching golden rim highlights to the backplate sun',
    ],
  },
  {
    id: 'silhouette-roto-pipeline',
    title: 'Precision Character Rotoscoping',
    subtitle: 'Silhouette FX Articulated Matte & Premult Extraction',
    category: 'vfx',
    categoryLabel: 'VFX & Compositing',
    year: '2026',
    role: 'Roto & Paint Artist',
    client: 'Showreel Breakdown',
    featured: true,
    featuredSpan: 'standard',
    thumbnail: {
      base: '/media/vfx/silhouette-roto-overlay',
      alt: 'Silhouette FX blue spline matte overlay isolating a man on a phone call against classical columns',
    },
    previewVideo: '/media/vfx/silhouette-roto-breakdown.mp4',
    video: {
      src: '/media/vfx/silhouette-roto-breakdown.mp4',
      poster: '/media/vfx/silhouette-roto-overlay',
      duration: '0:03',
    },
    beforeAfter: {
      before: {
        base: '/media/vfx/silhouette-roto-before',
        alt: 'Original live-action street plate prior to rotoscoping',
      },
      after: {
        base: '/media/vfx/silhouette-roto-after',
        alt: 'Clean premultiplied foreground extraction after Silhouette FX roto',
      },
      beforeLabel: 'Original Plate',
      afterLabel: 'Premult Cutout',
    },
    gallery: [
      {
        base: '/media/vfx/silhouette-roto-before',
        alt: 'Original source plate before rotoscoping',
        caption: 'Source Plate (Frame 0001)',
      },
      {
        base: '/media/vfx/silhouette-roto-overlay',
        alt: 'Blue articulated spline overlay in Silhouette FX',
        caption: 'Articulated Matte Overlay (75 Frames)',
      },
      {
        base: '/media/vfx/silhouette-roto-after',
        alt: 'Clean alpha premultiply cutout',
        caption: 'Premultiplied RGB Alpha Output',
      },
    ],
    description:
      '75-frame articulated rotoscoping sequence executed in Silhouette FX and assembled in Nuke. Separate spline hierarchies isolate glasses, fingers, watch strap, coat collar, and subtle motion blur without chatter.',
    credits: ['Rotoscoping & Alpha QC: Shubham Palkar'],
    software: ['Silhouette FX', 'Foundry Nuke'],
    highlights: [
      'Sub-pixel edge accuracy around eyewear frames and hand-to-phone contact',
      'Zero edge chatter across 75 continuous frames exported as RGBA + overlay passes',
      'Production-ready premultiplied plates for immediate background replacement',
    ],
  },
  {
    id: 'spaceship-aov-comp',
    title: 'Dropship Multi-Pass AOV Assembly',
    subtitle: 'Maya Render Passes to Nuke Deep Comp',
    category: 'vfx',
    categoryLabel: 'VFX & Compositing',
    year: '2026',
    role: '3D Lookdev & Nuke Compositor',
    client: 'Personal CG Study',
    featured: false,
    thumbnail: {
      base: '/media/vfx/spaceship-aov-beauty',
      alt: 'Multi-pass rendered sci-fi dropship showcasing metallic specular highlights and dual thruster pods',
    },
    beforeAfter: {
      before: {
        base: '/media/vfx/spaceship-aov-diffuse',
        alt: 'Raw flat diffuse pass of the Maya spacecraft model',
      },
      after: {
        base: '/media/vfx/spaceship-aov-beauty',
        alt: 'Lit beauty pass with metallic reflections, specular highlights, and emissive cockpit',
      },
      beforeLabel: 'Diffuse AOV',
      afterLabel: 'Beauty Render',
    },
    description:
      'Full 120-frame CG compositing workflow breaking out Autodesk Maya EXR render layers (beauty, diffuse direct/indirect, specular, AO, emission, transmission, shadow matte, Z-depth) inside Foundry Nuke (`spaceship_comp.nk`) with atmospheric steam bursts.',
    credits: ['3D Scene & Nuke Node Graph: Shubham Palkar'],
    software: ['Autodesk Maya', 'Foundry Nuke', 'After Effects'],
    highlights: [
      'Full EXR AOV pipeline: Diffuse, Specular, AO, Emission, Transmission, and Z-Depth',
      'Linear ACES/sRGB workflow with motion blur transform and steam burst integration',
    ],
  },
  {
    id: 'nuke-greenscreen-fire',
    title: 'Green Screen Keying & Fire Comp',
    subtitle: 'Nuke Node Tree (`green screen_03.nk`) — Despill & Sparks',
    category: 'vfx',
    categoryLabel: 'VFX & Compositing',
    year: '2026',
    role: 'VFX Compositor',
    client: 'Showreel Production',
    featured: false,
    thumbnail: {
      base: '/media/vfx/nuke-greenscreen-comp-poster',
      alt: 'Keyed action shot in Foundry Nuke featuring foreground fire embers and warm atmospheric lighting',
    },
    video: {
      src: '/media/vfx/nuke-greenscreen-comp.mp4',
      poster: '/media/vfx/nuke-greenscreen-comp-poster',
      duration: '0:06',
    },
    description:
      'Alternate 192-frame Nuke compositing pass (`green screen_03.nk`) combining foreground denoise, core/edge keying, CG gas-bomb fire plates, and foreground spark-hit embers for realistic combat lighting interaction.',
    credits: ['Nuke Node Graph & Grading: Shubham Palkar'],
    software: ['Foundry Nuke', 'Premiere Pro'],
    highlights: [
      'Dedicated Denoise, Main Comp, and multi-layer Fire/Sparks backdrop groups',
      'Foreground ember depth blur matching camera focal plane',
    ],
  },

  // ==========================================================
  // VIDEO & MOTION (6 Featured / Curated Projects)
  // ==========================================================
  {
    id: 'showreel-2026',
    title: 'Creative Showreel 2026',
    subtitle: 'VFX Compositing, Motion Design & 3D Lookdev Anthology',
    category: 'video',
    categoryLabel: 'Video & Motion',
    year: '2026',
    role: 'Director, Editor & Compositor',
    client: 'Personal Showreel',
    featured: true,
    featuredSpan: 'wide',
    thumbnail: {
      base: '/media/video/showreel-2026-poster',
      alt: 'Frame from Shubham Palkar 2026 VFX and motion graphics showreel',
    },
    previewVideo: '/media/vfx/nuke-greenscreen-comp.mp4',
    video: {
      src: '/media/video/showreel-2026.mp4',
      poster: '/media/video/showreel-2026-poster',
      duration: '0:31',
    },
    description:
      'Flagship 2026 reel compiling green-screen compositing shots in Nuke, Silhouette FX rotoscoping breakdowns, Maya/Blender 3D turnarounds, and commercial motion graphics synced to cinematic sound design.',
    credits: ['Editing, Compositing & Sound Sync: Shubham Palkar'],
    software: ['Premiere Pro', 'After Effects', 'Foundry Nuke', 'Silhouette FX'],
    highlights: [
      'Tight 31-second rhythmic cut built for studio and recruiter review',
      'Combines live-action keying, roto overlays, and CG lookdev renders',
    ],
  },
  {
    id: 'admall-brand-film-motion',
    title: 'ADMALL INDIA — Brand & Promo Films',
    subtitle: 'Integrated Agency Capability Film & Growth Reels',
    category: 'video',
    categoryLabel: 'Video & Motion',
    year: '2026',
    role: 'Video Editor & Motion Designer',
    client: 'ADMALL INDIA',
    featured: true,
    featuredSpan: 'standard',
    thumbnail: {
      base: '/media/admall/admall-brand-film-poster',
      alt: 'Frame from ADMALL INDIA flagship brand capability film',
    },
    previewVideo: '/media/admall/admall-promo.mp4',
    video: {
      src: '/media/admall/admall-brand-film.mp4',
      poster: '/media/admall/admall-brand-film-poster',
      duration: '0:51',
    },
    description:
      'Flagship 51-second corporate brand film produced for ADMALL INDIA, pairing kinetic typography, client showcase lenses, and voiceover-synced motion graphics to communicate the agency’s integrated brand-to-growth model.',
    credits: ['Editing, Motion Graphics & Sound Sync: Shubham Palkar', 'Client: ADMALL INDIA'],
    software: ['Premiere Pro', 'After Effects', 'Photoshop'],
    highlights: [
      'Part of the multi-format ADMALL INDIA video suite (51s brand film, 30s promo, 35s vertical reel)',
      'Clean navy-and-orange brand typography integrated throughout motion transitions',
    ],
    links: [
      { label: 'Explore Full Case Study', href: '#admall-india', external: false },
      { label: 'Visit admallindia.com', href: 'https://admallindia.com/', external: true },
    ],
  },
  {
    id: 'zehrila-dhuaan-film',
    title: 'Zehrila Dhuaan — Awareness Film',
    subtitle: 'Narrative Direction, Editing & Post-Production',
    category: 'video',
    categoryLabel: 'Video & Motion',
    year: '2026',
    role: 'Editor, Motion & Title Designer',
    client: 'Public Awareness Short Film',
    featured: false,
    thumbnail: {
      base: '/media/graphic/zehrila-dhuaan-poster',
      alt: 'Key art poster for Zehrila Dhuaan smoking awareness short film',
    },
    video: {
      src: '/media/video/zehrila-dhuaan.mp4',
      poster: '/media/video/zehrila-dhuaan-poster',
      duration: '1:44',
    },
    gallery: [
      {
        base: '/media/graphic/zehrila-dhuaan-poster',
        alt: 'Zehrila Dhuaan official key art poster',
        caption: 'Key Art & Title Treatment',
      },
    ],
    description:
      'Emotional 104-second anti-smoking awareness short film following a father, daughter, and physician through diagnosis and recovery. Handled full screenplay pacing, scene assembly, audio/voiceover mixing, motion end-cards, and poster key art.',
    credits: ['Post-Production, Motion Titles & Key Art: Shubham Palkar'],
    software: ['Premiere Pro', 'After Effects', 'Photoshop'],
    highlights: [
      '9-scene narrative arc with custom animated medical and end-slate sequences',
      'Cohesive theatrical poster key art and emotional color grade',
    ],
  },
  {
    id: 'design-solutions-rakhi-film',
    title: 'Design Solutions — Raksha Bandhan Film',
    subtitle: 'Animated Pencil & Paper-Craft Brand Commercial',
    category: 'video',
    categoryLabel: 'Video & Motion',
    year: '2024',
    role: 'Creative & Multimedia Designer',
    client: 'Design Solution, Design and Print',
    experiencePeriod: 'design-solution',
    featured: true,
    featuredSpan: 'standard',
    thumbnail: {
      base: '/media/graphic/design-solutions-rakhi',
      alt: 'Closing brand card of Design Solutions Raksha Bandhan commercial featuring pencil and textured paper',
    },
    previewVideo: '/media/video/design-solutions-rakhi.mp4',
    video: {
      src: '/media/video/design-solutions-rakhi.mp4',
      poster: '/media/video/design-solutions-rakhi-poster',
      duration: '0:24',
    },
    description:
      'Warm festive commercial produced at Design Solution, Design and Print where an illustrated studio pencil sketches a sibling bond into paper-craft animation before transforming seamlessly into the official Design Solution logo reveal.',
    credits: ['Motion Direction & Edit: Shubham Palkar', 'Studio: Design Solution, Design and Print'],
    software: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Photoshop'],
    highlights: [
      'Seamless pencil-sketch to tactile paper-art transition',
      'Cohesive brand reveal anchored on warm studio paper textures',
    ],
  },
  {
    id: 'hrida-thane-event',
    title: 'Hrida Miss & Mrs Thane 2026',
    subtitle: 'Event Intro Motion Package & Cinematic Showcase',
    category: 'video',
    categoryLabel: 'Video & Motion',
    year: '2026',
    role: 'Motion Artist & Event Video Editor',
    client: 'ADMALL INDIA / Hrida Thane',
    featured: false,
    thumbnail: {
      base: '/media/graphic/hrida-showcase',
      alt: 'Nine-panel cinematic storyboard showcase for Hrida Miss and Mrs Thane 2026 event',
    },
    video: {
      src: '/media/video/hrida-event-intro.mp4',
      poster: '/media/video/hrida-event-intro-poster',
      duration: '0:15',
    },
    description:
      'High-impact 15-second stage intro and highlight package for Hrida Miss & Mrs Thane 2026 produced under ADMALL INDIA, blending aerial Thane footage, golden crown motion graphics, and multi-camera finale coverage.',
    credits: ['Motion Intro & Edit: Shubham Palkar', 'Production: ADMALL INDIA'],
    software: ['Premiere Pro', 'After Effects', 'Photoshop'],
    highlights: [
      'Gold-and-crimson pageant visual identity with kinetic stage title cards',
      'Multi-camera audition and finale highlight assembly',
    ],
  },
  {
    id: 'vworld-architectural-showreel',
    title: 'V World Design — Architectural Reel',
    subtitle: 'Interior & Architectural Studio Showreel Production',
    category: 'video',
    categoryLabel: 'Video & Motion',
    year: '2026',
    role: 'Video Editor & Motion Compositor',
    client: 'V World Design (via ADMALL INDIA)',
    featured: false,
    thumbnail: {
      base: '/media/video/vworld-showreel-poster',
      alt: 'Dark stone architectural wall with engraved V World Design logo animation',
    },
    video: {
      src: '/media/video/vworld-showreel.mp4',
      poster: '/media/video/vworld-showreel-poster',
      duration: '0:45',
    },
    description:
      'Architectural interior portfolio reel cut for V World Design under ADMALL INDIA, opening with an engraved stone-wall logo reveal and pacing across residential and commercial interior walkthroughs.',
    credits: ['Editing & Logo Reveal: Shubham Palkar', 'Agency: ADMALL INDIA'],
    software: ['Premiere Pro', 'After Effects'],
    highlights: [
      'Architectural stone-relief logo reveal paired with smooth spatial transitions',
      'Paced rhythm tailored for studio and client pitch presentations',
    ],
  },

  // ==========================================================
  // GRAPHIC DESIGN (6 Curated Multi-Asset Projects)
  // ==========================================================
  {
    id: 'admall-brand-brochure-system',
    title: 'ADMALL INDIA — Brand Brochure & Print',
    subtitle: 'Corporate Brochure, S.B.O. Framework & Capability Spreads',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    year: '2026',
    role: 'Lead Brand & Print Designer',
    client: 'ADMALL INDIA',
    featured: true,
    featuredSpan: 'wide',
    thumbnail: {
      base: '/media/admall/brochure-cover',
      alt: 'ADMALL INDIA brochure cover with lion reflection visual and Visibility is Everything headline',
    },
    gallery: [
      { base: '/media/admall/brochure-cover', alt: 'Visibility is Everything brochure cover', caption: 'Brochure Cover — Visibility is Everything' },
      { base: '/media/admall/brands-into-businesses', alt: 'We Build Brands Into Businesses corporate spread', caption: 'Agency Overview — Brands Into Businesses' },
      { base: '/media/admall/brochure-experience', alt: '20+ Years Experience double-exposure spread', caption: 'Experience & Strategy Spread' },
      { base: '/media/admall/brochure-impact', alt: 'From Ideas to Impact media collage spread', caption: 'From Ideas to Impact Spread' },
      { base: '/media/admall/brochure-partner', alt: 'One Partner Infinite Possibilities spread', caption: 'Connected Capability Pillars' },
      { base: '/media/admall/brochure-services', alt: 'Solutions That Make an Impact 6-service grid', caption: 'Six-Service Agency Matrix' },
      { base: '/media/admall/sbo-programme', alt: 'S.B.O. 90-Day Growth Programme poster', caption: 'S.B.O. 90-Day Growth Programme' },
    ],
    description:
      'Comprehensive corporate brochure and print identity suite for ADMALL INDIA built in solid navy and orange. Covers agency positioning, double-exposure capability spreads, outdoor media mockups, and the Systematic Brand Optimisation (S.B.O.) framework.',
    credits: ['Art Direction & Print Layout: Shubham Palkar', 'Client: ADMALL INDIA'],
    software: ['Photoshop', 'Illustrator', 'CorelDRAW'],
    highlights: [
      'Consistent solid navy & orange identity across 7+ brochure pages and infographics',
      'Print-ready vector iconography and high-contrast editorial typography',
    ],
    links: [
      { label: 'View ADMALL Case Study', href: '#admall-india', external: false },
    ],
  },
  {
    id: 'admall-strategic-campaigns',
    title: 'ADMALL INDIA — Campaign Key Art',
    subtitle: 'Advertising Posters, F4 Motorsports & Growth Creatives',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    year: '2026',
    role: 'Visual & Campaign Designer',
    client: 'ADMALL INDIA',
    featured: false,
    thumbnail: {
      base: '/media/admall/strategic-marketing-poster',
      alt: 'ADMALL INDIA poster showing pixel dinosaur evolving into 3D T-Rex bursting from tablet',
    },
    gallery: [
      { base: '/media/admall/strategic-marketing-poster', alt: 'Traditional vs Strategic Marketing Dino poster', caption: 'Traditional vs Strategic Marketing' },
      { base: '/media/admall/f4-navi-mumbai', alt: 'F4 Indian Championship Navi Mumbai campaign poster', caption: 'F4 Indian Championship — Navi Mumbai' },
      { base: '/media/admall/growth-system-cta', alt: 'Your Brand Needs a Growth System poster', caption: 'Growth System Conversion Poster' },
      { base: '/media/admall/vision-to-growth', alt: 'From Ingenious Brand Vision to Rapid Business Growth poster', caption: 'Brand Vision to Growth' },
      { base: '/media/admall/anant-chaturthi-poster', alt: 'Anant Chaturthi festive agency poster', caption: 'Anant Chaturthi Brand Greeting' },
    ],
    description:
      'High-impact social and advertising poster series for ADMALL INDIA spanning metaphorical AI-assisted campaign visuals, city-level F4 motorsport tributes, conversion posters, and festive social greetings.',
    credits: ['Visual Design & AI Compositing: Shubham Palkar', 'Client: ADMALL INDIA'],
    software: ['Photoshop', 'Illustrator'],
    highlights: [
      'Blending AI-assisted base generation with precision Photoshop compositing and typography',
      'Every poster anchored to official ADMALL INDIA logo and contact bars',
    ],
  },
  {
    id: 'satellite-city-awards-brochure',
    title: 'Satellite City Awards 2026',
    subtitle: 'Event Identity & Two-Page Sponsorship Brochure',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    year: '2026',
    role: 'Event Graphic & Print Designer',
    client: 'ADMALL INDIA & Violet Studio',
    featured: false,
    thumbnail: {
      base: '/media/admall/satellite-city-awards',
      alt: 'Two-page horizontal gold and midnight navy brochure for Satellite City Awards 2026',
    },
    gallery: [
      { base: '/media/admall/satellite-city-awards', alt: 'Satellite City Awards 2026 full brochure spread', caption: 'Awards Sponsorship & Event Flow Spread' },
    ],
    description:
      'Two-page editorial awards brochure created for Satellite City Awards 2026 (presented by ADMALL INDIA and Violet Studio), organizing 18 honours, sponsor benefits, and event schedule into a gold-and-navy layout.',
    credits: ['Brochure Design & Typography: Shubham Palkar'],
    software: ['Illustrator', 'Photoshop', 'CorelDRAW'],
    highlights: [
      'Structured multi-column table and timeline flow for high-readability print distribution',
    ],
  },
  {
    id: 'equitybiz-brand-system',
    title: 'EquityBiz Solutions — Brand & Print',
    subtitle: 'Corporate Advisory Visual Identity & Social System',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    year: '2026',
    role: 'Brand & Visual Designer',
    client: 'EquityBiz Solutions LLP',
    featured: false,
    thumbnail: {
      base: '/media/graphic/equitybiz-promise',
      alt: 'EquityBiz Our Promise brand visual in navy and gold with city skyline backdrop',
    },
    gallery: [
      { base: '/media/graphic/equitybiz-welcome', alt: 'EquityBiz Welcome social launch post', caption: 'Launch Carousel Cover' },
      { base: '/media/graphic/equitybiz-promise', alt: 'EquityBiz Our Promise pillar graphic', caption: 'Brand Pillar Poster' },
      { base: '/media/graphic/equitybiz-approach', alt: 'EquityBiz Our Process is Simple 4-step infographic', caption: '4-Step Advisory Process' },
      { base: '/media/graphic/equitybiz-connect', alt: 'EquityBiz Your Wealth Your Future CTA slide', caption: 'Conversion & Trust Slide' },
      { base: '/media/graphic/equitybiz-brochure', alt: 'EquityBiz corporate brochure cover', caption: 'Corporate Brochure Page' },
    ],
    description:
      'Complete corporate visual system for EquityBiz Solutions LLP spanning logo refinement, social carousel templates, value-pillar infographics, and multi-page print/digital brochure design in midnight navy and brushed gold.',
    credits: ['Brand Collateral & Layout: Shubham Palkar'],
    software: ['Illustrator', 'Photoshop', 'CorelDRAW'],
    highlights: [
      'Unified navy-and-gold financial authority palette across print and social',
      'Custom vector icons and multi-page corporate brochure architecture',
    ],
  },
  {
    id: 'zehrila-hrida-key-art',
    title: 'Zehrila Dhuaan & Hrida Key Art',
    subtitle: 'Film Poster Key Art & Pageant Event Storyboard',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    year: '2026',
    role: 'Key Art & Poster Designer',
    client: 'Film & Event Productions',
    featured: false,
    thumbnail: {
      base: '/media/graphic/zehrila-dhuaan-poster',
      alt: 'Zehrila Dhuaan smoking awareness film poster',
    },
    gallery: [
      { base: '/media/graphic/zehrila-dhuaan-poster', alt: 'Zehrila Dhuaan official theatrical poster', caption: 'Zehrila Dhuaan — Awareness Film Key Art' },
      { base: '/media/graphic/hrida-showcase', alt: 'Hrida Miss and Mrs Thane 2026 9-panel showcase', caption: 'Hrida Miss & Mrs Thane 2026 — Event Showcase' },
    ],
    description:
      'Composite poster key art for the Zehrila Dhuaan anti-smoking short film alongside the nine-panel visual storyboard for Hrida Miss & Mrs Thane 2026.',
    credits: ['Key Art & Photo Compositing: Shubham Palkar'],
    software: ['Photoshop', 'Illustrator'],
    highlights: [
      'Multi-plate photographic smoke and anatomical compositing for theatrical key art',
    ],
  },
  {
    id: 'design-solutions-identity',
    title: 'Design Solutions — Brand Identity & Print',
    subtitle: 'Official Brand Wordmark, Pencil-V Emblem & Festive Card System',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    year: '2023–2025',
    role: 'Creative Designer / Multimedia Designer',
    client: 'Design Solution, Design and Print',
    experiencePeriod: 'design-solution',
    featured: true,
    featuredSpan: 'standard',
    thumbnail: {
      base: '/media/graphic/design-solutions-logo',
      alt: 'Official Design Solution Design & Print brand logo featuring the curved yellow studio pencil V-emblem',
    },
    gallery: [
      { base: '/media/graphic/design-solutions-logo', alt: 'Design Solution official horizontal wordmark logo', caption: 'Official Wordmark — Design Solution Design & Print' },
      { base: '/media/graphic/design-solutions-mark', alt: 'Design Solutions 3D glossy yellow pencil-V emblem', caption: '3D Pencil-V Studio Emblem' },
      { base: '/media/graphic/design-solutions-card', alt: 'Design Solution textured craft paper Raksha Bandhan title card', caption: 'Paper-Craft Brand Card' },
      { base: '/media/graphic/design-solutions-rakhi', alt: 'Design Solutions Happy Raksha Bandhan closing artwork', caption: 'Raksha Bandhan Campaign End Frame' },
    ],
    brief:
      'Build cohesive studio brand visuals and print/festive communication assets reflecting Design Solution’s hands-on design and print heritage.',
    description:
      'Selected identity and promotional artwork created during 2023–2025 at Design Solution, Design and Print—combining the signature pencil-V emblem, textured print-paper aesthetics, and festive social/video identity frames.',
    credits: ['Creative & Graphic Production: Shubham Palkar', 'Company: Design Solution, Design and Print'],
    software: ['Adobe Photoshop', 'Adobe Illustrator'],
    highlights: [
      'Preserved authentic studio pencil-V mark and burgundy-amber palette across digital and print surfaces',
      'Integrated seamlessly into festive campaign motion reels and client greetings',
    ],
  },

  // ==========================================================
  // 3D & DIGITAL ART (5 Projects — Featuring Mayhcoo Bottle Turntable)
  // ==========================================================
  {
    id: 'mayhcoo-bottle-turntable',
    title: 'MAYHCOO — PRODUCT TURNTABLE',
    subtitle: 'Product Visualisation / 3D Product Presentation & Packaging Lookdev',
    category: '3d',
    categoryLabel: 'Product Visualisation / 3D Product Presentation',
    year: '2025',
    role: '3D Modeling, Packaging Wrap & Turntable Visualisation',
    client: 'Mahyco Private Limited (MHOK 6052 / Reeta)',
    experiencePeriod: 'design-solution',
    featured: true,
    featuredSpan: 'wide',
    threePreset: 'automotive',
    thumbnail: {
      base: '/media/3d/mayhcoo-turntable-poster',
      alt: '3D studio turntable product render of dual Mahyco Reeta 100gm seed bottles with detached cap on turntable disc',
    },
    previewVideo: '/media/3d/mayhcoo-turntable.mp4',
    video: {
      src: '/media/3d/mayhcoo-turntable.mp4',
      poster: '/media/3d/mayhcoo-turntable-poster',
      duration: '0:11',
    },
    additionalVideos: [
      {
        src: '/media/3d/mayhcoo-mhok-turntable.mp4',
        poster: '/media/3d/mayhcoo-mhok-poster',
        label: 'MHOK 6052 Green/Gold Bottle Variant Turntable (0:15)',
      },
    ],
    gallery: [
      {
        base: '/media/3d/mayhcoo-turntable-poster',
        alt: 'Mahyco Reeta Hybrid Bhindi Seeds 100gm 3D studio bottle turntable front view',
        caption: 'Studio Cyclorama Turntable Render — Reeta 100gm Twin Bottles',
      },
      {
        base: '/media/3d/mayhcoo-mhok-poster',
        alt: 'Mahyco MHOK 6052 bottle turntable render preserving back truthfulness label and front packaging',
        caption: 'MHOK 6052 360° Label Wrap & Cap Presentation',
      },
      {
        base: '/media/3d/mayhcoo-label-v1',
        alt: 'Original Mahyco MHOK 6052 Olive-Gold Hybrid Bhindi Seeds 100gm label die-line layout',
        caption: 'Original Packaging Label Variant 01 (23 × 7.5 cm)',
      },
      {
        base: '/media/3d/mayhcoo-label-v2',
        alt: 'Original Mahyco MHOK 6052 Crimson-Gold Hybrid Bhindi Seeds 100gm label die-line layout',
        caption: 'Original Packaging Label Variant 02 (23 × 7.5 cm)',
      },
      {
        base: '/media/3d/mayhcoo-label-v3',
        alt: 'Original Mahyco MHOK 6052 Dark Emerald Hybrid Bhindi Seeds 100gm label die-line layout',
        caption: 'Original Packaging Label Variant 03 (Window & Truthful Label)',
      },
    ],
    brief:
      'Present physical 100gm seed packaging labels accurately in 3D space so all sides—front product lockup, germination window, and truthful label specifications—remain readable during rotation.',
    description:
      '3D product visualisation and 360-degree studio turntable presentation translating genuine Mahyco Hybrid Bhindi Seeds (MHOK 6052 / Reeta 100gm) print packaging artwork onto translucent polymer bottle geometry with detached lid composition and studio rim lighting.',
    credits: ['3D Bottle Modeling, Label Mapping & Turntable Render: Shubham Palkar'],
    software: ['Autodesk Maya', 'Adobe Photoshop', 'Adobe Premiere Pro', 'Adobe Media Encoder'],
    highlights: [
      'Preserved authentic product label proportions, brand mark, and statutory packaging print specs verbatim across UVs',
      'Dual-bottle staging with resting lid on turntable disc showing front artwork and reverse Truthful Label simultaneously',
      'Multi-variant lighting passes paired with three original packaging print concepts',
    ],
  },
  {
    id: 'isometric-house-3d',
    title: 'Isometric Cozy House',
    subtitle: '3D Modeling, Texturing & Studio Turntable',
    category: '3d',
    categoryLabel: '3D & Digital Art',
    year: '2026',
    role: '3D Generalist & Lighting Artist',
    client: '3D Portfolio Study',
    featured: true,
    featuredSpan: 'standard',
    threePreset: 'isometric',
    thumbnail: {
      base: '/media/3d/isometric-house-poster',
      alt: '3D isometric architectural render of a warm two-story house with porch light and patio table',
    },
    previewVideo: '/media/3d/isometric-house.mp4',
    video: {
      src: '/media/3d/isometric-house.mp4',
      poster: '/media/3d/isometric-house-poster',
      duration: '0:08',
    },
    description:
      'Stylized isometric architectural miniature featuring slate roof tiles, stone foundation masonry, warm practical porch lighting, and patio furniture rendered as a smooth 360-degree studio turntable.',
    credits: ['Modeling, Texturing & Lighting: Shubham Palkar'],
    software: ['Blender', 'After Effects'],
    highlights: [
      'Warm interior practical light balanced against studio rim reflection',
      'Clean quad topology and seamless 8-second turntable animation',
    ],
  },
  {
    id: 'alpine-environment-3d',
    title: 'Procedural Mountain & Alien Valley',
    subtitle: 'Blender Terrain Displacement & Atmospheric Lookdev',
    category: '3d',
    categoryLabel: '3D & Digital Art',
    year: '2026',
    role: 'Environment & Lookdev Artist',
    client: '3D Environment Series',
    featured: false,
    threePreset: 'terrain',
    thumbnail: {
      base: '/media/3d/alien-valley',
      alt: 'Photorealistic alien mountain valley with lake reflections and massive ringed planet on horizon',
    },
    gallery: [
      { base: '/media/3d/alien-valley', alt: 'Atmospheric valley with reflective water and planetary horizon', caption: 'Atmospheric Valley Lookdev' },
      { base: '/media/3d/alpine-terrain', alt: 'Blender rocky alpine mountain peak study', caption: 'Blender Terrain Study' },
    ],
    description:
      'Environment art series exploring procedural rocky terrain displacement in Blender alongside atmospheric sci-fi matte extension with water reflections, volumetric mist, and planetary scale cues.',
    credits: ['Environment Modeling & Compositing: Shubham Palkar'],
    software: ['Blender', 'Foundry Nuke', 'Photoshop'],
    highlights: [
      'High-frequency rock displacement shaders and natural grazing sunlight',
      'Atmospheric depth layering and horizon matte integration',
    ],
  },
  {
    id: 'sci-fi-landing-zone-3d',
    title: 'Orbital Dropship & LZ-1 Pad',
    subtitle: 'Hard-Surface Maya Modeling & Texture Study',
    category: '3d',
    categoryLabel: '3D & Digital Art',
    year: '2026',
    role: 'Hard-Surface & Texture Artist',
    client: 'Sci-Fi Production Study',
    featured: false,
    threePreset: 'spacecraft',
    thumbnail: {
      base: '/media/3d/landing-pad-lz1',
      alt: 'Top-down weathered sci-fi landing pad LZ-1 steel deck with hazard stripes and thruster scorch marks',
    },
    gallery: [
      { base: '/media/3d/landing-pad-lz1', alt: 'LZ-1 sci-fi landing pad deck texture', caption: 'LZ-1 Landing Deck Surface' },
      { base: '/media/vfx/spaceship-aov-beauty', alt: 'Spacecraft 04 Maya beauty render', caption: 'Spacecraft 04 — Beauty Pass' },
    ],
    description:
      'Hard-surface sci-fi production study pairing the custom `spacecraft01.mb` Maya dropship asset with a weathered LZ-1 orbital docking deck complete with fuel ports, warning stencils, and thruster grime.',
    credits: ['Hard-Surface Modeling & Surfacing: Shubham Palkar'],
    software: ['Autodesk Maya', 'Foundry Nuke', 'Photoshop'],
    highlights: [
      'Detailed mechanical panel breaks, thruster vents, and hazard markings',
      'Ready for multi-pass EXR compositing in Nuke',
    ],
  },
  {
    id: 'nissan-figaro-clay-3d',
    title: 'Nissan Figaro 1991 — Studio Clay',
    subtitle: 'Automotive Surface Topology & Turnaround',
    category: '3d',
    categoryLabel: '3D & Digital Art',
    year: '2026',
    role: '3D Lookdev Artist',
    client: 'Automotive Study',
    featured: false,
    threePreset: 'automotive',
    thumbnail: {
      base: '/media/3d/nissan-figaro-clay',
      alt: 'Clean white studio clay render of a 1991 Nissan Figaro coupe on reflective floor',
    },
    description:
      'High-key studio clay shading study of a classic 1991 Nissan Figaro rendered in multi-frame EXR sequence, highlighting smooth subdivision body reflections and ground contact shadows.',
    credits: ['Shading & EXR Sequence Render: Shubham Palkar'],
    software: ['Autodesk Maya', 'Foundry Nuke'],
    highlights: [
      'Studio softbox reflection rig on matte/satin clay shader',
      'Clean specular falloff along classic curved fenders',
    ],
  },

  // ==========================================================
  // WEB & UI (3 Verified Projects)
  // ==========================================================
  {
    id: 'admall-web-platform',
    title: 'ADMALL INDIA — Agency Website',
    subtitle: 'Live Astro Website, Brand Systems & Client Showcases',
    category: 'web',
    categoryLabel: 'Web & UI',
    year: '2026',
    role: 'Web UI & Brand Systems Designer',
    client: 'ADMALL INDIA',
    featured: true,
    featuredSpan: 'standard',
    thumbnail: {
      base: '/media/website-captures/admall/desktop/admall-home-desktop',
      alt: 'Genuine browser capture of ADMALL INDIA live website homepage',
    },
    gallery: [
      { base: '/media/website-captures/admall/desktop/admall-home-desktop', alt: 'ADMALL INDIA live homepage and hero positioning', caption: 'Live Homepage Hero' },
      { base: '/media/website-captures/admall/sections/admall-services-section', alt: 'ADMALL INDIA 5-pillar agency services section', caption: '5 Service Pillars' },
      { base: '/media/website-captures/admall/sections/admall-work-section', alt: 'ADMALL INDIA portfolio and client case studies', caption: 'Work & Case Studies' },
    ],
    description:
      'Live digital storefront for ADMALL INDIA (admallindia.com), structuring Paresh Trivedi’s 360-degree brand engineering thesis across 5 service pillars, client case studies (Ghungroo & COMBO JUMBO), and responsive mobile consultation triggers.',
    credits: ['UI Prototype, Brand Systems & Web Assets: Shubham Palkar', 'Client: ADMALL INDIA'],
    software: ['Photoshop', 'Illustrator', 'Astro / Web UI'],
    highlights: [
      'Strict solid navy (#0B1F4D), orange (#F97316), and clean light surface discipline',
      'Genuine desktop and mobile browser captures verified on admallindia.com',
    ],
    links: [
      { label: 'Visit admallindia.com', href: 'https://admallindia.com/', external: true },
      { label: 'Full ADMALL Case Study', href: '#admall-india', external: false },
    ],
  },
  {
    id: 'equitybiz-web-platform',
    title: 'EquityBiz Web & Agency CRM',
    subtitle: 'Financial Advisory Portal & Lead Analytics Dashboard',
    category: 'web',
    categoryLabel: 'Web & UI',
    year: '2026',
    role: 'UI/UX & Visual Systems Designer',
    client: 'EquityBiz Solutions LLP',
    featured: true,
    featuredSpan: 'wide',
    thumbnail: {
      base: '/media/website-captures/equitybiz/desktop/equitybiz-hero-desktop',
      alt: 'EquityBiz website hero section featuring dark navy gradient, gold growth chart, and consultation CTA',
    },
    gallery: [
      { base: '/media/website-captures/equitybiz/desktop/equitybiz-hero-desktop', alt: 'EquityBiz advisory hero banner UI', caption: 'Public Advisory Landing Hero' },
      { base: '/media/website-captures/equitybiz/sections/equitybiz-landing-section', alt: 'EquityBiz trust strip and client segments UI', caption: 'Conversion Metrics & Segments' },
      { base: '/media/website-captures/equitybiz/sections/equitybiz-dashboard-section', alt: 'EquityBiz Agency CRM overview dashboard with leads chart', caption: 'Agency Admin CRM Dashboard' },
    ],
    description:
      'End-to-end digital experience designed for EquityBiz Solutions LLP—combining a trust-driven dark-navy and gold client-facing advisory portal with an operational Agency CRM dashboard tracking leads, conversion rates, and WhatsApp CTA analytics.',
    credits: ['UI Design, Visual System & Brand Assets: Shubham Palkar'],
    software: ['Photoshop', 'Illustrator', 'Web UI Systems'],
    highlights: [
      'Cohesive transition from marketing hero to structured client segments',
      'Clean SaaS-style CRM dashboard with real-time KPI cards and lead status pipeline',
    ],
    links: [
      { label: 'Inspect Web Mockups', href: '#web-ui', external: false },
    ],
  },
  {
    id: 'nivara-portal-ui',
    title: 'Nivara Properties — WordPress UI',
    subtitle: 'Local WordPress Development Project · Navi Mumbai Real Estate',
    category: 'web',
    categoryLabel: 'Web & UI',
    year: '2026',
    role: 'Web Designer & WordPress UI Architect',
    client: 'Nivara Properties (LocalWP Dev)',
    featured: true,
    featuredSpan: 'standard',
    thumbnail: {
      base: '/media/website-captures/nivara/desktop/nivara-home-desktop',
      alt: 'Genuine LocalWP WordPress capture of Nivara Properties Navi Mumbai real estate homepage',
    },
    gallery: [
      { base: '/media/website-captures/nivara/desktop/nivara-home-desktop', alt: 'Nivara Properties WordPress search hero and navigation', caption: 'Search Hero & Nav' },
      { base: '/media/website-captures/nivara/sections/nivara-locality-hub-section', alt: 'Nivara Locality Discovery Hub for Kharghar, Ulwe, Panvel, and Pushpak Nagar', caption: 'Locality Discovery Hub' },
      { base: '/media/website-captures/nivara/sections/nivara-project-grid-section', alt: 'Nivara 4-card residential project grid with DEV TEST DATA markers', caption: 'Project Grid & [DEV TEST DATA]' },
    ],
    description:
      'Local WordPress development build (http://nivara-properties.local/) structured for Navi Mumbai & Panvel homebuyers—featuring RERA-backed trust metrics, multi-criteria property search, 4 corridor hubs, side-by-side comparison tables, and single property templates populated with explicit [DEV TEST DATA] sandbox cards.',
    credits: ['WordPress Layout Architecture & UI Design: Shubham Palkar'],
    software: ['WordPress', 'LocalWP', 'Web UI Systems'],
    highlights: [
      'Completed UI architecture for buyer search, track record, locality hubs, and property comparison',
      'Clearly separated local development build with verified desktop & mobile browser captures',
    ],
    links: [
      { label: 'Full Nivara Case Study', href: '#nivara-properties', external: false },
    ],
  },
];

export const graphicProjects = projects.filter((p) => p.category === 'graphic');
export const videoProjects = projects.filter((p) => p.category === 'video');
export const vfxProjects = projects.filter((p) => p.category === 'vfx');
export const threeDProjects = projects.filter((p) => p.category === '3d');
export const webProjects = projects.filter((p) => p.category === 'web');

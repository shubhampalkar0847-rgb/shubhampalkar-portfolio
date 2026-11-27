import type { PortfolioProject } from '../types/portfolio';

/**
 * Structured portfolio catalog.
 * To add a new project: drop optimized assets under /public/media/<category>/
 * and append an entry below. Gallery, filter, and modal components render from
 * this single source of truth without hardcoding project items.
 */
export const projects: PortfolioProject[] = [
  // ==========================================================
  // VFX & COMPOSITING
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
    credits: ['Compositing & Keying: Shubham Palkar', 'FX Elements: Atmosphere-028, BurningBranch-008a, SparkHit'],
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

  // ==========================================================
  // VIDEO & MOTION
  // ==========================================================
  {
    id: 'showreel-2026',
    title: 'Creative Showreel 2026',
    subtitle: 'VFX Compositing, Motion Design & 3D Lookdev Anthology',
    category: 'video',
    categoryLabel: 'Video & Motion',
    year: '2026',
    role: 'Director, Editor & Compositor',
    client: 'Shubham Palkar',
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
    id: 'zehrila-dhuaan-film',
    title: 'Zehrila Dhuaan — Awareness Film',
    subtitle: 'Narrative Direction, Editing & Post-Production',
    category: 'video',
    categoryLabel: 'Video & Motion',
    year: '2026',
    role: 'Editor, Motion & Title Designer',
    client: 'Public Awareness Short Film',
    featured: true,
    featuredSpan: 'standard',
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
    id: 'design-solutions-ganesh-ad',
    title: 'Festive Modak Commercial Spot',
    subtitle: '30-Second Motion Commercial & Product Visuals',
    category: 'video',
    categoryLabel: 'Video & Motion',
    year: '2026',
    role: 'Motion Designer & Video Editor',
    client: 'Design Solutions',
    featured: false,
    thumbnail: {
      base: '/media/video/ganesh-chaturthi-ad-poster',
      alt: 'Still from Design Solutions Ganesh Chaturthi Chocolate Modak commercial video',
    },
    video: {
      src: '/media/video/ganesh-chaturthi-ad.mp4',
      poster: '/media/video/ganesh-chaturthi-ad-poster',
      duration: '0:30',
    },
    description:
      'Warm festive commercial spot produced for Design Solutions showcasing artisanal chocolate modaks for Ganesh Chaturthi with golden typography, animated callouts, and synchronized festive audio.',
    credits: ['Motion Graphics & Edit: Shubham Palkar', 'Client: Design Solutions'],
    software: ['After Effects', 'Premiere Pro', 'Photoshop'],
    highlights: [
      'Unified motion language matching the 6-part social carousel campaign',
      'Dynamic title reveals and call-to-action end card',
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
    client: 'AdMall India / Hrida Thane',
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
      'High-impact 15-second stage intro and highlight package for Hrida Miss & Mrs Thane 2026, blending aerial city establishing shots, golden crown motion graphics, and multi-camera finale footage.',
    credits: ['Motion Intro & Edit: Shubham Palkar', 'Production: AdMall India'],
    software: ['Premiere Pro', 'After Effects', 'Photoshop'],
    highlights: [
      'Gold-and-crimson pageant visual identity with kinetic stage title cards',
      'Multi-camera audition and finale highlight assembly',
    ],
  },

  // ==========================================================
  // GRAPHIC DESIGN
  // ==========================================================
  {
    id: 'chocolate-modaks-campaign',
    title: 'Chocolate Modaks Festive Campaign',
    subtitle: '6-Part Editorial Carousel & Social Key Art Series',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    year: '2026',
    role: 'Visual & Graphic Designer',
    client: 'Design Solutions',
    featured: true,
    featuredSpan: 'standard',
    thumbnail: {
      base: '/media/graphic/modak-dark',
      alt: 'Dark Chocolate Modak festive promotional poster with gold serif typography and brass diya bokeh',
    },
    gallery: [
      { base: '/media/graphic/modak-dark', alt: '1/6 Dark Chocolate Modak poster', caption: 'Slide 1/6 — Dark Chocolate' },
      { base: '/media/graphic/modak-milk', alt: '2/6 Milk Chocolate Modak poster', caption: 'Slide 2/6 — Milk Chocolate' },
      { base: '/media/graphic/modak-white', alt: '3/6 White Chocolate Modak poster', caption: 'Slide 3/6 — White Chocolate' },
      { base: '/media/graphic/modak-oreo', alt: '4/6 Oreo Chocolate Modak poster', caption: 'Slide 4/6 — Oreo Crunch' },
      { base: '/media/graphic/modak-dryfruits', alt: '5/6 Dry Fruits Chocolate Modak poster', caption: 'Slide 5/6 — Dry Fruits' },
      { base: '/media/graphic/modak-collection', alt: '6/6 All Flavours Festive Box poster', caption: 'Slide 6/6 — Full Collection' },
    ],
    description:
      'Cohesive 6-slide Ganesh Chaturthi product campaign crafted at Design Solutions. Pairs rich studio macro photography lighting with foil-gold display typography, custom vector benefit badges, and conversion-focused pre-book pills.',
    credits: ['Graphic Design & Art Direction: Shubham Palkar'],
    software: ['Photoshop', 'Illustrator'],
    highlights: [
      'Consistent modular grid across 6 flavour variants and master lineup poster',
      'Custom iconography and warm brass-diya tonal grading',
    ],
  },
  {
    id: 'equitybiz-brand-system',
    title: 'EquityBiz Brand & Print Creatives',
    subtitle: 'Corporate Advisory Visual Identity & Collateral',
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
    id: 'design-solutions-identity',
    title: 'Design Solutions Studio Emblem',
    subtitle: '3D Glossy Pencil-V Brand Mark',
    category: 'graphic',
    categoryLabel: 'Graphic Design',
    year: '2025',
    role: 'Brand Designer',
    client: 'Design Solution, Design and Print',
    featured: false,
    thumbnail: {
      base: '/media/graphic/design-solutions-mark',
      alt: 'Glossy 3D yellow pencil brand mark curved into a V shape with metallic ferrule',
    },
    description:
      'Playful yet sharp 3D brand emblem created for Design Solution, illustrating a curved studio pencil with realistic wood grain, brushed aluminum ferrule, and high-gloss specular bevels.',
    credits: ['Illustration & Rendering: Shubham Palkar'],
    software: ['Illustrator', 'Photoshop'],
    highlights: [
      'High-resolution studio mark used across print collateral and motion bumpers',
    ],
  },

  // ==========================================================
  // 3D & DIGITAL ART
  // ==========================================================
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
  // WEB & UI
  // ==========================================================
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
      base: '/media/web/equitybiz-hero',
      alt: 'EquityBiz website hero section featuring dark navy gradient, gold growth chart, and consultation CTA',
    },
    gallery: [
      { base: '/media/web/equitybiz-hero', alt: 'EquityBiz advisory hero banner UI', caption: 'Public Advisory Landing Hero' },
      { base: '/media/web/equitybiz-landing', alt: 'EquityBiz trust strip and client segments UI', caption: 'Conversion Metrics & Segments' },
      { base: '/media/web/equitybiz-dashboard', alt: 'EquityBiz Agency CRM overview dashboard with leads chart', caption: 'Agency Admin CRM Dashboard' },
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
      { label: 'View Live Screens', href: '#web-ui', external: false },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const graphicProjects = projects.filter((p) => p.category === 'graphic');
export const videoProjects = projects.filter((p) => p.category === 'video');
export const vfxProjects = projects.filter((p) => p.category === 'vfx');
export const threeDProjects = projects.filter((p) => p.category === '3d');
export const webProjects = projects.filter((p) => p.category === 'web');

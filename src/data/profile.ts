import type { ProfileData } from '../types/portfolio';

export const profile: ProfileData = {
  name: 'Shubham Palkar',
  fullName: 'Shubham Sandeep Palkar',
  tagline: 'Visual Designer · Video Editor · Motion Graphics Artist · VFX Compositor',
  heroHeadline: 'I CREATE WHAT YOU IMAGINE.',
  roles: [
    'Visual Designer',
    'Video Editor',
    'Motion Graphics Artist',
    'VFX Compositor',
  ],
  location: 'Navi Mumbai, Maharashtra, India',
  email: 'shubhampalkar0847@gmail.com',
  phone: '+91 7021461238',
  resumePath: '/Shubham-Palkar-Resume.pdf',
  portrait: {
    base: '/media/about/shubham-portrait',
    alt: 'Shubham Palkar seated at his workstation in a teal-lit studio',
  },
  bio: [
    'Creative and detail-oriented VFX Compositor, Motion Designer, and Visual Storyteller based in Navi Mumbai with hands-on experience across Foundry Nuke, Silhouette FX, Premiere Pro, After Effects, Maya, Blender, Photoshop, and Illustrator.',
    'From multi-pass CG spacecraft compositing and studio green-screen integration to commercial motion campaigns, brand identities, and web UI systems, every frame is built with technical precision and cinematic intent.',
  ],
  experience: [
    {
      role: 'VFX Compositor, Motion Artist & Visual Designer',
      company: 'Freelance & Studio Productions',
      period: '2025 – Present',
      duration: 'Ongoing',
      highlights: [
        'Delivered Foundry Nuke green-screen keying, cleanplate/roto pipelines in Silhouette FX, and multi-pass EXR spacecraft compositing.',
        'Directed end-to-end video editing, motion graphics, and brand visuals for EquityBiz, Zehrila Dhuaan, and AdMall India / Hrida Miss & Mrs Thane 2026.',
        'Created 3D architectural and environment lookdev studies in Autodesk Maya and Blender.',
      ],
    },
    {
      role: 'Junior Graphic Designer',
      company: 'Design Solution, Design and Print',
      period: 'Sep 2024 – May 2025',
      duration: '8 Months',
      highlights: [
        'Designed high-converting social media campaigns, festive product posters, and print creatives while maintaining strict brand consistency.',
        'Collaborated directly with clients to translate briefs into cohesive visual campaigns and commercial motion ads.',
        'Worked daily across Adobe Photoshop, Illustrator, and CorelDRAW for print-ready and digital deliverables.',
      ],
    },
  ],
  education: [
    {
      title: 'Diploma in Mechanical Engineering',
      institution: 'Maharashtra State Board of Technical Education',
      score: '85%',
    },
    {
      title: 'HSC (12th)',
      institution: 'Maharashtra State Board',
      score: '52.77%',
    },
    {
      title: 'SSC (10th)',
      institution: 'Maharashtra State Board',
      score: '74.26%',
    },
  ],
  softwareGroups: [
    {
      group: 'VFX & Finishing',
      items: [
        { name: 'Foundry Nuke', focus: 'Node Compositing, Keying, Multi-Pass AOV' },
        { name: 'Silhouette FX', focus: 'Precision Rotoscoping, Alpha & Matte Cleanup' },
      ],
    },
    {
      group: 'Video & Motion',
      items: [
        { name: 'Adobe Premiere Pro', focus: 'Narrative Editing, Color & Sound Sync' },
        { name: 'Adobe After Effects', focus: 'Motion Graphics, Title Design & VFX' },
      ],
    },
    {
      group: '3D & Lookdev',
      items: [
        { name: 'Autodesk Maya', focus: 'Hard-Surface Modeling, AOV Rendering' },
        { name: 'Blender', focus: 'Isometric Scenes, Terrain & Cycles Renders' },
      ],
    },
    {
      group: 'Graphic & Brand Design',
      items: [
        { name: 'Adobe Photoshop', focus: 'Key Art, Retouching & Campaign Visuals' },
        { name: 'Adobe Illustrator', focus: 'Vector Identity, Print & UI Graphics' },
        { name: 'CorelDRAW', focus: 'Print Production & Packaging Layouts' },
      ],
    },
  ],
  capabilities: [
    {
      title: 'VFX Compositing & Keying',
      description: 'Seamless green-screen extraction, light-wrap integration, atmospheric FX layering, and multi-pass CG AOV assembly in Nuke.',
      icon: 'layers',
    },
    {
      title: 'Precision Rotoscoping',
      description: 'Frame-accurate articulated mattes, edge spill control, and clean alpha extraction in Silhouette FX for live-action plates.',
      icon: 'scissors',
    },
    {
      title: 'Video Editing & Motion',
      description: 'Cinematic showreels, awareness films, commercial reels, and kinetic typography crafted in Premiere Pro and After Effects.',
      icon: 'film',
    },
    {
      title: '3D Lookdev & Brand UI',
      description: 'Hard-surface spacecraft, isometric scenes, and Blender environments paired with modern brand systems and web interfaces.',
      icon: 'box',
    },
  ],
  socials: [
    {
      label: 'Email',
      href: 'mailto:shubhampalkar0847@gmail.com',
      handle: 'shubhampalkar0847@gmail.com',
      platform: 'email',
      configured: true,
    },
    {
      label: 'Phone',
      href: 'tel:+917021461238',
      handle: '+91 7021461238',
      platform: 'phone',
      configured: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/search/results/all/?keywords=Shubham%20Palkar%20VFX',
      handle: 'Shubham Palkar',
      platform: 'linkedin',
      configured: false,
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/',
      handle: '@shubhampalkar.vfx',
      platform: 'instagram',
      configured: false,
    },
  ],
};

// All the copy lives here. Edit this file to update the site.

export const profile = {
  name: 'Mark Gerald Monsanto',
  fullName: 'Mark Gerald M. Monsanto',
  role: 'Jr. Video Editor',
  location: 'Santo Tomas, Batangas',
  country: 'Philippines',
  email: 'markgeraldmonsanto@gmail.com',
  headline: 'Clean cuts and accurate captions, edited with care.',
  intro:
    'Freelance video editor since 2021, working on clipping, subtitling and annotation in Adobe Premiere Pro, Filmora and CapCut.',
  bio: [
    "I'm Mark Gerald, a freelance video editor since 2021 and a BS Information Technology graduate of the Polytechnic University of the Philippines, with coursework in Web & Multimedia.",
    "I'm looking for a Jr. Video Editor role where my cutting, captioning and annotation skills can support video projects.",
  ],
};

export const navLinks = [
  { href: '#work', label: 'Work' },
  { href: '#skills', label: 'Skills' },
  { href: '#about', label: 'About' },
  { href: '#resume', label: 'Resume' },
];

export const services = [
  {
    title: 'Cutting & clipping',
    text: 'Trimming project footage down into shorter, tighter clips.',
  },
  {
    title: 'Captions & subtitles',
    text: 'Adding accurate, readable subtitles and captions to videos.',
  },
  {
    title: 'Video annotation',
    text: 'Labeling video content, including identifying human activity, for an AI training company.',
  },
  {
    title: 'Design & UI/UX',
    text: 'Graphics in Canva and interface design to support video and web projects.',
  },
];

export const tools = ['Adobe Premiere Pro', 'Filmora', 'CapCut', 'Canva'];

export const strengths = [
  'Attention to detail',
  'Follows guidelines',
  'Time management',
  'Teamwork',
];

export const stats = [
  { value: '2021', label: 'Freelancing since' },
  { value: '8×', label: "Dean's List" },
  { value: 'NC III', label: 'Multimedia, TESDA' },
];

export const experience = {
  title: 'Freelance Video Editor (Project-Based)',
  period: '2021 to present',
  bullets: [
    'Cut project footage into shorter clips.',
    'Added subtitles to project videos.',
    'Edited videos for a company that trains AI.',
    'Annotated video content by identifying when a person is working.',
  ],
};

export const education = {
  school: 'Polytechnic University of the Philippines',
  degree: 'Bachelor of Science in Information Technology',
  meta: 'March 2025 · GWA 1.64',
  note: "Dean's List (8×) and Computer Society member. Coursework: Web & Multimedia, Software Development & Engineering, Computer Programming.",
};

export const certifications = [
  'Multimedia NC III (TESDA)',
  'Computer Servicing NC II',
  'Project Management Fundamentals Certified (AskLexPH)',
  'CS50: Introduction to Computer Science',
  'CAMPUS DEVCON: Tech Nexus 2024, Empowering Campus Innovators',
  'GDSC ISKOnnovation 2024: Building Start-Ups Workshop (Certificate of Participation)',
];

// Files in the public/ folder are served from the site root.
const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

export const photo = asset('photo.jpg');

// Showreel at the top of the page. File lives in public/videos/.
export const showreel = {
  src: asset('videos/showreel.mp4'),
  poster: asset('videos/showreel-poster.jpg'),
};

// Videos shown in the Work section. Files live in public/videos/.
// To add one: drop video-N.mp4 and poster-N.jpg there and add an entry below.
export const videos = [
  {
    title: 'Aesthetic Desk Lamp',
    meta: 'Product video · 3 light modes',
  },
  {
    title: 'Enigma Foundation Oxidation Test',
    meta: 'Product video · swatch test, FW02 and FN04',
  },
  {
    title: 'African Bath Sponge',
    meta: 'Product video · POV hook',
  },
  {
    title: 'Enigma Skintroduction, FN04 Fair',
    meta: 'Product video · unboxing',
  },
  {
    title: 'Cassiel Pet Immune Booster',
    meta: 'Product video · POV with a dog',
  },
  {
    title: 'Cassiel Pet Probiotics',
    meta: 'Product video · close-up demo',
  },
].map((v, i) => ({
  ...v,
  src: asset(`videos/video-${i + 1}.mp4`),
  poster: asset(`videos/poster-${i + 1}.jpg`),
}));

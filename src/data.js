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
  { href: '#designs', label: 'Designs' },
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

// Canva designs. For each one, use ONE of these:
//   image:    path to an exported PNG/JPG, e.g. '/designs/poster-1.png'
//             (put the file in the public/designs folder)
//   embedUrl: a public Canva view link ending in /view?embed
//             (in Canva: Share > More > Embed, or Share > Public view link)
// Optional: href opens the design in Canva when the card is clicked.
export const designs = Array.from({ length: 3 }, (_, i) => ({
  id: i + 1,
  title: '[DESIGN TITLE]',
  meta: '[POSTER / THUMBNAIL / SOCIAL POST] · Canva',
  tone: i,
}));

// TikTok videos shown in the Work section.
// `id` is the number at the end of the video link.
// Add a `title: '...'` to a video to show a heading above its "Watch on TikTok" link.
const videoIds = [
  '7629226255962967314',
  '7650019343681490194',
  '7642199117980110088',
  '7631448948347129095',
  '7635231005682552071',
  '7634027491748842759',
];

export const videos = videoIds.map((id) => ({
  id,
  url: `https://www.tiktok.com/@cranky_i/video/${id}`,
}));

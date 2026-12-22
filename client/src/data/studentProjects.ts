export type ProjectCategory = 'AI' | 'CODING' | 'VIDEO' | 'FREELANCING';

export interface StudentProject {
  id: number;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  grade: string;
  student: string;
  school: string;
  duration: string;
  thumbnail: string;
  description: string;
  highlights: string[];
  tools: string[];
  outcome: string;
  featuredOnHome?: boolean;
}

export const studentProjects: StudentProject[] = [
  {
    id: 1,
    title: 'AI Smart Study & Debate Assistant',
    category: 'AI',
    categoryLabel: 'AI Tools',
    grade: 'Class 9',
    student: 'Aarav Sharma',
    school: 'Delhi Public School, Jaipur',
    duration: '2 Weeks',
    thumbnail:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=900',
    description:
      'A structured prompting toolkit designed to help classmates summarize chapters, prepare debate rebuttals, generate practice quizzes, and fact-check AI responses responsibly.',
    highlights: [
      'Built 12 reusable study & quiz prompt templates for Science and Social Studies',
      'Added a 3-step fact-verification checklist to avoid AI hallucinations',
      'Adopted by 30+ classmates during term exam revision',
    ],
    tools: ['Prompt Engineering', 'ChatGPT / Claude', 'Responsible AI Framework'],
    outcome: 'Cut revision prep time by nearly half while improving answer clarity.',
    featuredOnHome: true,
  },
  {
    id: 2,
    title: 'Cinematic School Fest Aftermovie',
    category: 'VIDEO',
    categoryLabel: 'Video Editing',
    grade: 'Class 11',
    student: 'Ananya Patel',
    school: 'Cambridge Court High School, Jaipur',
    duration: '10 Days',
    thumbnail:
      'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=900',
    description:
      'A high-energy 90-second promotional aftermovie combining beat-synced cuts, speed ramps, cinematic color grading, animated lower-thirds, and clean audio mastering.',
    highlights: [
      'Edited 40+ raw smartphone and DSLR clips into a tight 90-second story',
      'Applied custom LUT color grading and dynamic sound effects',
      'Delivered both 16:9 YouTube and 9:16 Instagram Reel versions',
    ],
    tools: ['Premiere Pro', 'DaVinci Resolve', 'Sound Design'],
    outcome: 'Screened in school assembly and reached 12K+ organic views.',
    featuredOnHome: true,
  },
  {
    id: 3,
    title: 'Interactive Solar System Web App',
    category: 'CODING',
    categoryLabel: 'Coding',
    grade: 'Class 8',
    student: 'Vihaan Verma',
    school: "St. Xavier's Senior Secondary School, Jaipur",
    duration: '3 Weeks',
    thumbnail:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=900',
    description:
      'An interactive browser-based space explorer where students click any planet to inspect orbit speed, distance from the Sun, surface temperature, and live scale comparisons.',
    highlights: [
      'Coded animated elliptical orbits using HTML5, CSS keyframes, and JavaScript',
      'Built clickable planet info cards with fun facts and quiz mode',
      'Responsive layout tested on laptops, tablets, and mobile phones',
    ],
    tools: ['HTML5 & CSS3', 'JavaScript', 'Responsive UI'],
    outcome: 'Showcased at the annual school science exhibition and won 1st prize.',
    featuredOnHome: true,
  },
  {
    id: 4,
    title: 'Local Café Brand & Freelance Portfolio',
    category: 'FREELANCING',
    categoryLabel: 'Freelancing',
    grade: 'Class 12',
    student: 'Diya Singhania',
    school: 'Maharaja Sawai Man Singh Vidyalaya, Jaipur',
    duration: '3 Weeks',
    thumbnail:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=900',
    description:
      'An end-to-end client-ready branding kit featuring a logo system, digital menu cards, Instagram launch templates, pricing proposal deck, and personal freelance portfolio.',
    highlights: [
      'Designed complete brand guidelines: typography, color palette, and logo marks',
      'Prepared a real freelance proposal, scope document, and revision policy',
      'Published a portfolio showcase structured to pitch local businesses',
    ],
    tools: ['Figma', 'Canva', 'Client Pitching Deck'],
    outcome: 'Used as a live sample to pitch two Jaipur cafés for social media design.',
    featuredOnHome: true,
  },
  {
    id: 5,
    title: 'Python Snake & Maze Builder Game',
    category: 'CODING',
    categoryLabel: 'Coding',
    grade: 'Class 10',
    student: 'Kabir Malhotra',
    school: 'Neerja Modi School, Jaipur',
    duration: '2 Weeks',
    thumbnail:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=900',
    description:
      'A custom 2D arcade game featuring collision detection, power-ups, persistent high-score tracking, and a built-in custom maze editor for friends to play.',
    highlights: [
      'Implemented smooth frame-rate game loop and keyboard controls in Pygame',
      'Saved high scores locally using JSON file handling',
      'Created 5 progressively harder maze levels',
    ],
    tools: ['Python 3', 'Pygame', 'Algorithmic Thinking'],
    outcome: 'Played by 50+ students during the inter-house coding showcase.',
  },
  {
    id: 6,
    title: 'AI Documentary: Life in the Indus Valley',
    category: 'AI',
    categoryLabel: 'AI Tools',
    grade: 'Class 9',
    student: 'Rohan Mehra',
    school: 'Bhartiya Vidya Bhavan Vidyashram, Jaipur',
    duration: '2 Weeks',
    thumbnail:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=900',
    description:
      'A short visual history documentary reconstructing ancient Mohenjo-Daro streets, drainage engineering, and trade using AI-assisted visuals, narration, and clean editing.',
    highlights: [
      'Researched NCERT history references before scripting every scene',
      'Combined consistent visual prompts with voiceover narration and subtitles',
      'Structured as a 2-minute classroom explainer video',
    ],
    tools: ['AI Image Tools', 'Voice Narration', 'Video Storytelling'],
    outcome: 'Used by the History department as a visual starter for Class 9 lessons.',
  },
  {
    id: 7,
    title: "Newton's Laws 60-Sec Reels Series",
    category: 'VIDEO',
    categoryLabel: 'Video Editing',
    grade: 'Class 7',
    student: 'Ishaan Gupta',
    school: 'Seedling Modern Public School, Jaipur',
    duration: '1 Week',
    thumbnail:
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=900',
    description:
      'A 3-part bite-sized educational reel series explaining all three laws of motion through everyday school experiments, kinetic captions, and crisp sound effects.',
    highlights: [
      'Scripted simple hooks so each concept is understood in under 60 seconds',
      'Added bold animated captions for sound-off mobile viewing',
      'Filmed and edited completely on a budget Android phone',
    ],
    tools: ['CapCut', 'Canva Video', 'Voiceover Editing'],
    outcome: 'Made revision engaging for junior classes before the Physics unit test.',
  },
  {
    id: 8,
    title: 'Freelance Digital Services Portfolio Site',
    category: 'FREELANCING',
    categoryLabel: 'Freelancing',
    grade: 'Class 12',
    student: 'Sneha Rao',
    school: 'Jayshree Periwal High School, Jaipur',
    duration: '2 Weeks',
    thumbnail:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=900',
    description:
      'A clean personal portfolio showcasing video editing, thumbnail design, and AI workflow services with structured packages, mock testimonials, and inquiry CTAs.',
    highlights: [
      'Organized service tiers (Basic, Standard, Pro) with realistic scope',
      'Built case-study cards explaining the problem, process, and final result',
      'Learned safe client communication and payment milestone basics',
    ],
    tools: ['Portfolio Builder', 'Upwork/Fiverr Awareness', 'Pitching Skills'],
    outcome: 'Gave Sneha a professional portfolio ready for college & freelance gigs.',
  },
];

export const featuredHomeProjects = studentProjects.filter((p) => p.featuredOnHome);

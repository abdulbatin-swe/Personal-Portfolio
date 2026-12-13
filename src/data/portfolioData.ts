export interface NavItem {
  id: string;
  label: string;
  href: string;
  zone: 'light' | 'dark';
}

export interface FocusArea {
  index: string;
  title: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  // Future-ready optional fields — kept null until verified details are provided.
  description: string | null;
  technologies: string[] | null;
  contributions: string[] | null;
  githubUrl: string | null;
  liveUrl: string | null;
  screenshotUrl: string | null;
}

export type SkillProficiencyTag = 'practical' | 'learning' | null;

export interface SkillBadge {
  name: string;
  iconKey: string;
  tag?: SkillProficiencyTag;
}

export interface SkillGroup {
  subtitle?: string;
  items: SkillBadge[];
}

export interface SkillCategory {
  code: string;
  title: string;
  groups: SkillGroup[];
}

export interface CvConfig {
  available: boolean;
  label: string;
  url: string | null;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home', zone: 'light' },
  { id: 'about', label: 'About', href: '#about', zone: 'dark' },
  { id: 'projects', label: 'Projects', href: '#projects', zone: 'dark' },
  { id: 'education', label: 'Education', href: '#education', zone: 'dark' },
  { id: 'skills', label: 'Skills', href: '#skills', zone: 'light' },
  { id: 'contact', label: 'Contact', href: '#contact', zone: 'light' },
];

export const PERSONAL_INFO = {
  fullName: 'Abdullah Al Batin',
  shortMark: 'Abdullah Al Batin',
  professionalTitle: 'Aspiring QA Engineer & AI-Powered Web Developer',
  universityLine: 'Software Engineering Student at Daffodil International University.',
  shortIntro: 'Passionate about software quality, testing, and building intelligent web experiences.',
  availabilityStatus: 'Open to Internship / Work Opportunities',
  location: 'Dhaka, Bangladesh',
  portraitAlt:
    'Portrait photograph of Abdullah Al Batin, Aspiring QA Engineer and AI-Powered Web Developer',
} as const;

export const CONTACT_INFO = {
  heading: "LET'S CONNECT.",
  supportingText:
    "I'm open to internship opportunities, professional connections, and conversations about software quality and modern web development.",
  email: 'aabatin4253@gmail.com',
  mailtoHref: 'mailto:aabatin4253@gmail.com',
  whatsappDisplay: '+8801521768171',
  whatsappUrl: 'https://wa.me/8801521768171',
  githubUrl: 'https://github.com/abdulbatin-swe',
  githubHandle: '@abdulbatin-swe',
  linkedinUrl: 'https://www.linkedin.com/in/abdullah-al-batin-57b93540b/',
  linkedinLabel: 'Abdullah Al Batin',
  facebookUrl: 'https://www.facebook.com/batin.the.nobody',
  facebookHandle: 'batin.the.nobody',
  instagramUrl: 'https://www.instagram.com/batin.the.nobody/',
  instagramHandle: '@batin.the.nobody',
} as const;

export const ABOUT_INFO = {
  heading: 'ABOUT ME',
  paragraphs: [
    "I'm a Software Engineering student at Daffodil International University with a strong interest in Software Quality Assurance and Testing. My career goal is to become a skilled QA Engineer, focusing on software quality, test automation, bug identification, and building reliable software systems.",
    "Alongside software testing, I'm also interested in AI-powered web development, where I enjoy exploring modern web technologies and integrating intelligent solutions into practical applications. I'm continuously learning, improving my technical skills, and working on projects that help me grow as a software professional.",
  ],
  philosophy:
    "I believe great software is not just about building features — it's about making sure everything works as expected.",
  focusHeading: 'Career Focus Areas',
  focusAreas: [
    { index: '01', title: 'Software Quality Assurance' },
    { index: '02', title: 'Manual & Automation Testing' },
    { index: '03', title: 'API Testing' },
    { index: '04', title: 'AI-Powered Web Development' },
  ] satisfies FocusArea[],
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'weatherfarm',
    number: 'Project 01',
    name: 'WeatherFarm',
    description: null,
    technologies: null,
    contributions: null,
    githubUrl: null,
    liveUrl: null,
    screenshotUrl: null,
  },
  {
    id: 'pethub',
    number: 'Project 02',
    name: 'PetHub',
    description: null,
    technologies: null,
    contributions: null,
    githubUrl: null,
    liveUrl: null,
    screenshotUrl: null,
  },
];

export const EDUCATION_AND_EXPERIENCE = {
  heading: 'EDUCATION & EXPERIENCE',
  education: {
    institution: 'Daffodil International University',
    location: 'Dhaka, Bangladesh',
    fields: [
      { label: 'Department', value: 'Software Engineering' },
      { label: 'Current Semester', value: '8th Semester' },
      { label: 'Batch', value: '42' },
      { label: 'CGPA', value: '3.00' },
      { label: 'Expected Graduation', value: '2027' },
    ],
  },
  experience: {
    heading: 'Experience',
    statusLabel: 'No Professional Experience Yet',
    statement:
      'Currently focused on academic projects, continuous learning, and developing practical skills in Software Quality Assurance and Web Development.',
  },
} as const;

export const SKILLS_INTRO = {
  heading: 'MY SKILLS',
  supportingText:
    'Exploring software quality, testing methodologies, modern web technologies, and intelligent development tools.',
  practicalTools: ['Postman', 'Jira', 'Thunder Client'],
  currentlyLearning: ['Playwright', 'Appium', 'Cypress'],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    code: 'A',
    title: 'Software Quality Assurance & Testing',
    groups: [
      {
        subtitle: 'Core QA Methodology',
        items: [
          { name: 'SDLC / STLC', iconKey: 'workflow' },
          { name: 'Manual Testing', iconKey: 'check-circle' },
          { name: 'Agile / Scrum', iconKey: 'layers' },
          { name: 'SQL / Database', iconKey: 'database' },
          { name: 'Linux', iconKey: 'terminal' },
        ],
      },
      {
        subtitle: 'Test Design Techniques',
        items: [
          { name: 'Boundary Value Analysis (BVA)', iconKey: 'sliders' },
          { name: 'Equivalence Class Partitioning (ECP)', iconKey: 'split' },
        ],
      },
      {
        subtitle: 'Test Documentation',
        items: [
          { name: 'Requirement Traceability Matrix (RTM)', iconKey: 'file-check' },
          { name: 'Test Plan', iconKey: 'clipboard-list' },
        ],
      },
      {
        subtitle: 'Bug Tracking',
        items: [{ name: 'Jira', iconKey: 'bug', tag: 'practical' }],
      },
      {
        subtitle: 'Programming',
        items: [
          { name: 'Java', iconKey: 'code' },
          { name: 'Python', iconKey: 'code' },
          { name: 'JavaScript', iconKey: 'code' },
        ],
      },
      {
        subtitle: 'Web Automation',
        items: [
          { name: 'Playwright', iconKey: 'bot', tag: 'learning' },
          { name: 'Selenium', iconKey: 'globe' },
          { name: 'Cypress', iconKey: 'zap', tag: 'learning' },
        ],
      },
      {
        subtitle: 'Mobile Automation',
        items: [{ name: 'Appium', iconKey: 'smartphone', tag: 'learning' }],
      },
      {
        subtitle: 'API Testing',
        items: [
          { name: 'Postman', iconKey: 'send', tag: 'practical' },
          { name: 'Thunder Client', iconKey: 'zap', tag: 'practical' },
          { name: 'RestAssured', iconKey: 'server' },
        ],
      },
      {
        subtitle: 'Performance Testing',
        items: [
          { name: 'JMeter', iconKey: 'gauge' },
          { name: 'k6', iconKey: 'activity' },
        ],
      },
      {
        subtitle: 'Security Testing',
        items: [{ name: 'OWASP', iconKey: 'shield' }],
      },
      {
        subtitle: 'CI/CD',
        items: [
          { name: 'Jenkins', iconKey: 'wrench' },
          { name: 'GitHub Actions', iconKey: 'play-circle' },
        ],
      },
      {
        subtitle: 'Version Control & AI',
        items: [
          { name: 'Git / GitHub', iconKey: 'git-branch' },
          { name: 'Prompt Engineering', iconKey: 'sparkles' },
        ],
      },
    ],
  },
  {
    code: 'B',
    title: 'Frontend Development',
    groups: [
      {
        items: [
          { name: 'React.js', iconKey: 'atom' },
          { name: 'HTML5', iconKey: 'code' },
          { name: 'CSS3', iconKey: 'palette' },
          { name: 'JavaScript', iconKey: 'braces' },
        ],
      },
    ],
  },
  {
    code: 'C',
    title: 'Backend Development',
    groups: [
      {
        items: [
          { name: 'Node.js', iconKey: 'server' },
          { name: 'Express.js', iconKey: 'route' },
        ],
      },
    ],
  },
  {
    code: 'D',
    title: 'Databases',
    groups: [
      {
        items: [
          { name: 'MongoDB', iconKey: 'database' },
          { name: 'MySQL', iconKey: 'table' },
        ],
      },
    ],
  },
  {
    code: 'E',
    title: 'Tools & Platforms',
    groups: [
      {
        items: [
          { name: 'Git', iconKey: 'git-branch' },
          { name: 'GitHub', iconKey: 'github' },
          { name: 'VS Code', iconKey: 'terminal' },
          { name: 'Figma', iconKey: 'figma' },
          { name: 'Vercel', iconKey: 'triangle' },
          { name: 'Firebase', iconKey: 'flame' },
          { name: 'Canva', iconKey: 'layout' },
          { name: 'Cisco Packet Tracer', iconKey: 'network' },
        ],
      },
    ],
  },
  {
    code: 'F',
    title: 'AI & Emerging Technologies',
    groups: [
      {
        items: [
          { name: 'Prompt Engineering', iconKey: 'sparkles' },
          { name: 'AI-Powered Development', iconKey: 'cpu' },
        ],
      },
    ],
  },
  {
    code: 'G',
    title: 'Soft Skills',
    groups: [
      {
        items: [
          { name: 'Communication', iconKey: 'message-circle' },
          { name: 'Teamwork', iconKey: 'users' },
          { name: 'Problem Solving', iconKey: 'lightbulb' },
          { name: 'Adaptability', iconKey: 'compass' },
          { name: 'Creativity', iconKey: 'pen-tool' },
          { name: 'Leadership', iconKey: 'flag' },
          { name: 'Time Management', iconKey: 'clock' },
        ],
      },
    ],
  },
];

// Keep CV config easy to enable once a real resume file or link is provided.
export const CV_CONFIG: CvConfig = {
  available: false,
  label: 'Resume / CV',
  url: null,
};

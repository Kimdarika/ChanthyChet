export type NavSectionId =
  | 'home'
  | 'about'
  | 'skills'
  | 'projects'
  | 'experience'
  | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
}

export interface EducationItem {
  institution: string;
  detail: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  summary: string;
  icon: 'fact_check' | 'web' | 'dns';
  highlightTags?: boolean;
  skills: string[];
}

export interface ProjectLink {
  label: string;
  url: string;
  variant: 'primary' | 'secondary';
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  tagStyle?: 'pale-blue' | 'neutral';
  image?: {
    src: string;
    alt: string;
  };
  sheetAssetUrl?: string;
  links?: ProjectLink[];
}

export const CV_URL = '/assets/aistudio/Chanthy_Chet_CV_6f14cd54.pdf';

export const HERO_PORTRAIT = {
  src: '/src/assets/images/hero_portrait_white_bg_1797412558278.jpg',
  alt: 'Portrait of Chanthy Chet, Quality Assurance tester and Web Programming student',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    institution: 'Passerelles Numériques Cambodia (PNC)',
    detail: 'Associate Degree in Web Programming, 2025–Present',
  },
  {
    institution: 'Santecho 317 High School, Siem Reap',
    detail: 'Graduated in 2024',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'qa',
    index: '01',
    title: 'Quality Assurance',
    summary: 'Structured verification of real user flows, edge cases, and defect tracking.',
    icon: 'fact_check',
    highlightTags: true,
    skills: [
      'Manual Testing',
      'Functional Testing',
      'Test Case Writing',
      'Test Case Execution',
      'Workflow Validation',
      'Bug Reporting',
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Development',
    summary: 'Responsive, accessible interfaces built with modern component frameworks.',
    icon: 'web',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Vue.js',
      'React',
      'Responsive Web Design',
    ],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend & Data',
    summary: 'Server-side application logic, relational data modeling, and RESTful APIs.',
    icon: 'dns',
    skills: ['PHP', 'Laravel', 'Node.js', 'REST APIs', 'MySQL', 'Redis'],
  },
];

export const FEATURED_PROJECT: ProjectItem = {
  id: 'prey-lang-coffee-pos',
  title: 'Prey Lang Coffee POS',
  description:
    'I helped develop and test a point-of-sale system for a coffee shop. I contributed to the frontend and checked that core workflows behaved as expected.',
  tags: ['React', 'Laravel 10', 'MySQL', 'Redis'],
  tagStyle: 'neutral',
  image: {
    src: '/assets/aistudio/image_04a01acc.png',
    alt: 'Prey Lang Coffee POS admin dashboard showing daily revenue, order counts, revenue trend chart, and category breakdown',
  },
  links: [
    {
      label: 'View Live Demo',
      url: 'https://preylang-coffee-pos.shop/',
      variant: 'primary',
    },
  ],
};

export const SECONDARY_PROJECTS: ProjectItem[] = [
  {
    id: 'slms',
    title: 'Student Leave Management System (SLMS)',
    description:
      'I worked on the dashboard for a team project that helps students submit leave requests and staff review them.',
    tags: ['Vue 3', 'Laravel 12', 'MySQL', 'Git', 'Postman'],
    tagStyle: 'neutral',
    image: {
      src: '/assets/aistudio/image_72185999.png',
      alt: 'Student Leave Management System (SLMS) portal sign-in page for Passerelles Numériques Cambodia',
    },
    links: [
      {
        label: 'Frontend Repository',
        url: 'https://github.com/G10-SLMS/G10-SLMS-FRONT',
        variant: 'secondary',
      },
      {
        label: 'Backend Repository',
        url: 'https://github.com/G10-SLMS/G10-SLMS-BACK',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'qa-testing-practice',
    title: 'QA Testing Practice',
    description:
      'I wrote manual test cases, checked user flows on websites and applications, and documented the issues I found.',
    tags: [
      'Manual Testing',
      'Test Cases',
      'Workflow Validation',
      'Bug Reporting',
    ],
    tagStyle: 'pale-blue',
    sheetAssetUrl: '/assets/aistudio/BIKS_bbb13cf5',
  },
];

export const COMPACT_PROJECTS: ProjectItem[] = [
  {
    id: 'product-management',
    title: 'Product Management System',
    description:
      'I built a full-stack practice application for creating, viewing, updating, and deleting product records.',
    tags: ['Laravel', 'Vue.js', 'MySQL'],
    tagStyle: 'neutral',
    links: [
      {
        label: 'Frontend Repository',
        url: 'https://github.com/CHANthy-thy/fronted-product',
        variant: 'secondary',
      },
      {
        label: 'Backend Repository',
        url: 'https://github.com/CHANthy-thy/backend-product',
        variant: 'secondary',
      },
    ],
  },
  {
    id: 'restaurant-management',
    title: 'Restaurant Management System',
    description:
      'I developed a restaurant management application to practice backend logic and working with a database.',
    tags: ['Node.js', 'MySQL'],
    tagStyle: 'neutral',
  },
  {
    id: 'task-management',
    title: 'Task Management System',
    description:
      'I built a task management interface to practice JavaScript logic and user interactions.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    tagStyle: 'neutral',
  },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'softcreative-full-time',
    role: 'QA Tester',
    company: 'SoftCreative · Phnom Penh, Cambodia',
    period: 'December 2026 – Present · Full-Time',
    highlights: [
      'Perform full-time manual UI and functional testing across school management, delivery, point-of-sale, and loan systems.',
      'Review system functionality and execute regression test cases prior to production releases.',
      'Verify bug fixes, document test results, and collaborate closely with developers to maintain software quality.',
    ],
  },
  {
    id: 'softcreative-intern',
    role: 'QA Tester Intern',
    company: 'SoftCreative · Phnom Penh, Cambodia',
    period: 'September 2026 – December 2026',
    highlights: [
      'Tested core workflows in delivery, school management, point-of-sale, and loan applications.',
      'Executed manual test cases to verify that features behaved as expected.',
      'Documented bugs and reported them to developers through Telegram.',
    ],
  },
];

export const CONTACT_INFO = {
  email: 'cthy4313@gmail.com',
  phoneDisplay: '+855 86 663 272',
  phoneHref: 'tel:+85586663272',
  linkedinUrl: 'https://www.linkedin.com/in/chanthy-chet-0b4408387',
  linkedinDisplay: 'linkedin.com/in/chanthy-chet-0b4408387',
};

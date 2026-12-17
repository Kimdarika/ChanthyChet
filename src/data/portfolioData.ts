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
  links?: ProjectLink[];
}

export const CV_URL =
  'https://chetchanthyy-portfolio.vercel.app/assets/images/CHANTHY_CHET_CV.pdf';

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
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBNFh8opqqjkTNzPK_awMDYDz25FqEtuMI8g5fUfTYj9RwdUoQ2zvywz4_pX9pA1_xO2gPNolGcTJdq5_3QKO3pKEZUdcemt0xcCGBMrf60NWknfWQMNI6gbG_oATHOANErXlPzQWGe7LrBND3NTln6TMuXBvw1LdxcUk0zPlMmyGs3Mfvqm35CpgSL08YS5T5R-ioJO_CudEAFnc6yazAEFePYz6Oc3qnFtElNQjSlrzBJctGOC1O8faIGIsjf',
    alt: 'Prey Lang Coffee POS web application interface showing drink menu grid and order cart',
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
      src: 'https://lh3.googleusercontent.com/aida/ALJJyrBQfuhdyT4b5Q53t3xRIZeyj2_AH8TUkinMXCHhT9L2ACcRE_Geu3hWHfAXAoTIE-f0zIyILy7-u2wbGNx54gTfwaF8U8Ezs6jIweAxnB_ZC_XGFkUDfiPxK1DMPFaQZfBs0UKPMjnWGRhEI1L89QvVyBfZxX0KbPxKxxl109Tzj0KrltyDa--UDU9mXIr8e-aMRVcZCXxDBFuZ0WCLvCJmohS1-Yc8G1HHQ7NxM3xpo8_JfOTi-ys',
      alt: 'Student Leave Management System dashboard showing leave requests and approval statuses',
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
    image: {
      src: 'https://lh3.googleusercontent.com/aida/ALJJyrCO1yotke03eLiIGYLipuVEaqsRfRL3kGVZStcoNfE6yXXBCbsjC1zeIQHXW-mDoGnnB8Qp57M1IGW9dO9CZZ5BEpqXGVTxX5sYkoFvkZJkhtzR8EfFNTMhMmXww6-njfTR5xJUWJu8rXowqn184ffLtIBS1xX_kTOOvyOU-7AgGvVrsmAYeU1Ui8HfrAdtO1JezcKfzo44rItzGewgH83g0Eo3SZ0TDyPI51r847vkn7awa-NHjPMOpG2RbQ',
      alt: 'QA test case and bug report documentation sheet showing workflow validation results',
    },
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

export const EXPERIENCE_ITEM = {
  role: 'QA Tester Intern',
  company: 'SoftCreative · Phnom Penh, Cambodia',
  period: 'September 2026 – December 2026',
  highlights: [
    'Tested core workflows in delivery, school management, point-of-sale, and loan applications.',
    'Executed manual test cases to verify that features behaved as expected.',
    'Documented bugs and reported them to developers through Telegram.',
  ],
};

export const CONTACT_INFO = {
  email: 'cthy4313@gmail.com',
  phoneDisplay: '+855 86 663 272',
  phoneHref: 'tel:+85586663272',
  linkedinUrl: 'https://www.linkedin.com/in/chanthy-chet-0b4408387',
  linkedinDisplay: 'linkedin.com/in/chanthy-chet-0b4408387',
};

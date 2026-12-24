export interface Project {
  name: string;
  description: string;
  href: string;
  status?: string;
}

export const PROJECTS: Project[] = [
  {
    name: 'Kids Do Vegas',
    description: 'A guide to family activities in Las Vegas',
    href: 'https://kidsdovegas.com',
    status: 'In progress',
  },
  {
    name: 'JobLens',
    description: 'An API that turns job postings into structured JSON',
    href: 'https://github.com/bradtaylorcodes/joblens',
  },
  {
    name: 'SmoothSail',
    description: 'Open-source feature flags with real-time updates',
    href: 'https://smooth-sail.github.io/',
  },
];

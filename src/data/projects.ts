export interface Project {
  name: string;
  description: string;
  href: string;
}

export const PROJECTS: Project[] = [
  {
    name: 'JobLens',
    description:
      'An LLM-backed API that turns job postings into structured JSON',
    href: 'https://github.com/bradtaylorcodes/joblens',
  },
  {
    name: 'SmoothSail',
    description: 'An open-source feature-flag platform',
    href: 'https://smooth-sail.github.io/',
  },
];

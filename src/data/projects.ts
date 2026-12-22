export interface Project {
  name: string;
  description: string;
  href: string;
  status?: string;
}

export const PROJECTS: Project[] = [
  {
    name: 'Kids Do Vegas',
    description:
      "A searchable directory of kids' activities and family resources across Las Vegas",
    href: 'https://github.com/bradtaylorcodes/kids-do-vegas',
    status: 'In progress',
  },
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

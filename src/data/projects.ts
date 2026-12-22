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
    href: 'https://kidsdovegas.com',
    status: 'In progress',
  },
  {
    name: 'JobLens',
    description:
      'An LLM-backed API that turns job postings into structured JSON, with 100% accuracy on an 8-posting eval suite at about $0.007 a request',
    href: 'https://github.com/bradtaylorcodes/joblens',
  },
  {
    name: 'SmoothSail',
    description:
      'An open-source, self-hosted feature-flag platform I co-created, with real-time updates over NATS and Server-Sent Events',
    href: 'https://smooth-sail.github.io/',
  },
];

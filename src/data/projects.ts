export interface Project {
  title: string;
  description: string;
  technologies: string[];
  status: "live" | "in-development" | "completed";
  repository?: string;
  website?: string;
}

export const projects: Project[] = [
  {
    title: "Vulnerability Assistant",
    description:
      "An AI-assisted system for source code vulnerability detection and remediation, developed as a final-year research project.",
    technologies: ["Python", "FastAPI", "Next.js", "RAG"],
    status: "in-development",
  },
  {
    title: "Personal Portfolio",
    description:
      "A minimal personal website documenting my projects, technical interests, research, and engineering journey.",
    technologies: ["Astro", "TypeScript", "CSS", "GitHub Actions"],
    status: "live",
    repository: "https://github.com/ayubarslaan/ayubarslaan.github.io",
    website: "https://ayubarslaan.github.io/",
  },
];

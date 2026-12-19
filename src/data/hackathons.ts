export interface Challenge {
  month: string;
  theme: string;
  project: string;
  participation: "Team" | "Solo";
  description: string;
  contribution?: string;
  technologies: string[];
  repository: string;
  additionalRepository?: string;
}

export interface Hackathon {
  slug: string;
  name: string;
  organizer: string;
  date: string;
  eventUrl: string;
  challenges: Challenge[];
}

export const hackathons: Hackathon[] = [
  {
    slug: "ibm-techxchange-2026",
    name: "IBM TechXchange 2026 Pre Dev Day Hackathon",
    organizer: "IBM",
    date: "August 2026",
    eventUrl:
      "https://developer.ibm.com/events/ibm-techxchange-2026-pre-conference-dev-day-hackathon/",
    challenges: [
      {
        month: "August 2026",
        theme: "Build with IBM Bob 2.0",
        project: "BobGuard",
        participation: "Solo",
        description:
          "A governance-first agentic security maintenance system designed to investigate vulnerabilities, enforce deterministic policies, and support bounded remediation with human approval and verification.",
        contribution:
          "Developed a local-first security workflow after cloud account-mapping issues prevented the intended watsonx and orchestration integrations.",
        technologies: [
          "Python",
          "FastAPI",
          "IBM Bob 2.0",
          "Policy Engine",
          "Agentic AI",
        ],
        repository:
          "https://github.com/ayubarslaan/BobGuard",
      },
    ],
  },
  {
    slug: "ibm-ai-builders-challenge",
    name: "AI Builders Challenge with IBM Bob",
    organizer: "IBM SkillsBuild · BeMyApp",
    date: "July – August 2026",
    eventUrl:
      "https://aibuilderschallenge-bob.bemyapp.com/",
    challenges: [
      {
        month: "August 2026",
        theme: "Advance Space Exploration with AI",
        project: "RedSite AI",
        participation: "Solo",
        description:
          "An explainable AI decision-support system designed to identify safe and resource-rich landing sites on Mars through mission-aware suitability scoring.",
        technologies: [
          "Python",
          "FastAPI",
          "Next.js",
          "IBM Granite",
        ],
        repository:
          "https://github.com/ayubarslaan/redsite-ai",
      },
      {
        month: "July 2026",
        theme: "AI for Creative Industries and Human-AI Collaboration",
        project: "VERSE",
        participation: "Team",
        description:
          "Visual & Explainable Reasoning for Semantic Evolution — an AI-powered continuity intelligence platform for filmmaking.",
        contribution:
          "Contributed to Script Intelligence and end-to-end integration across project modules.",
        technologies: [
          "Python",
          "FastAPI",
          "IBM Granite",
          "LangChain",
          "Ollama",
        ],
        repository:
          "https://github.com/ACJ08/VERSE",
        additionalRepository:
          "https://github.com/ayubarslaan/Continuity-script-intelligence",
      },
    ],
  },
];

import { IconType } from "react-icons";
import {
  LuBrainCircuit,
  LuHandshake,
  LuLayers,
  LuServer,
} from "react-icons/lu";

export interface WhatIDoCta {
  primaryLabel: string;
  secondaryLabel: string;
  targetHref: string;
}

export interface WhatIDoService {
  id: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  expandedDescription: string;
  tagsLabel: string;
  technologies?: string[];
  services?: string[];
  icon: IconType;
  availability?: string;
  cta?: WhatIDoCta;
}

export const DEFAULT_WHAT_I_DO_ID = "build";

export const whatIDoServices: WhatIDoService[] = [
  {
    id: "build",
    title: "BUILD",
    subtitle: "Software & Backend Engineering",
    shortDescription:
      "I build backend services and scalable software solutions using Java, Spring Boot, REST APIs, microservices, and event-driven architecture.",
    expandedDescription:
      "My focus is on designing reliable backend applications, developing RESTful APIs, integrating databases, and building maintainable software systems. I work with modern Java technologies and distributed application concepts to solve practical engineering problems.",
    tagsLabel: "Skillset & tools",
    technologies: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "Microservices",
      "Apache Kafka",
      "Redis",
      "PostgreSQL",
      "MySQL",
      "Docker",
    ],
    icon: LuServer,
  },
  {
    id: "develop",
    title: "DEVELOP",
    subtitle: "Full-Stack Development",
    shortDescription:
      "I develop modern, responsive web applications by combining polished frontend experiences with reliable backend services and databases.",
    expandedDescription:
      "I work across the complete application development lifecycle, from responsive user interfaces and component architecture to backend APIs, authentication, database integration, and e-commerce functionality.",
    tagsLabel: "Skillset & tools",
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "PostgreSQL",
      "MongoDB",
      "Shopify",
    ],
    icon: LuLayers,
  },
  {
    id: "explore",
    title: "EXPLORE",
    subtitle: "AI, LLM & Blockchain Development",
    shortDescription:
      "I explore intelligent software solutions using Spring AI, RAG, LLM integration, and decentralized blockchain technologies.",
    expandedDescription:
      "I am expanding my expertise in AI-powered applications, document-based question answering (including my in-progress AskDocs RAG platform), Retrieval-Augmented Generation, and LLM integration. My blockchain development experience also includes decentralized applications, smart contracts, DAO governance systems, and decentralized storage.",
    tagsLabel: "Skillset & tools",
    technologies: [
      "Spring AI",
      "RAG",
      "LLM Integration",
      "PostgreSQL",
      "pgvector",
      "Solidity",
      "ethers.js",
      "IPFS",
      "Nervos CKB",
    ],
    icon: LuBrainCircuit,
  },
  {
    id: "collaborate",
    title: "COLLABORATE",
    subtitle: "Freelance Development & Collaboration",
    availability: "Available for Freelance Projects",
    shortDescription:
      "I help individuals, startups, and businesses build modern websites, web applications, and custom software solutions through freelance development.",
    expandedDescription:
      "I am available for suitable freelance projects and technical collaborations involving website development, full-stack applications, backend APIs, e-commerce solutions, and responsive user interfaces. My approach focuses on understanding project requirements, building maintainable solutions, and delivering a professional user experience.",
    tagsLabel: "Freelance services",
    services: [
      "Custom Website Development",
      "Full-Stack Web Applications",
      "Backend Development & REST APIs",
      "E-commerce Development",
      "Responsive Landing Pages",
      "Portfolio Website Development",
      "API Integration",
      "Website Maintenance & Optimization",
    ],
    icon: LuHandshake,
    cta: {
      primaryLabel: "Discuss a Project",
      secondaryLabel: "Let's Collaborate",
      targetHref: "#contact",
    },
  },
];

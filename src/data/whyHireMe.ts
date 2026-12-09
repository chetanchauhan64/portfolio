import { IconType } from "react-icons";
import {
  LuBrainCircuit,
  LuCode,
  LuGitBranch,
  LuLayers,
  LuRocket,
  LuServer,
} from "react-icons/lu";

export interface WhyHireMeItem {
  id: string;
  title: string;
  description: string;
  icon: IconType;
}

export const whyHireMeHeader = {
  headingPrefix: "Why",
  headingAccent: "Hire Me",
  description:
    "I combine strong software engineering fundamentals with hands-on development experience to build reliable, scalable, and user-focused applications.",
} as const;

export const whyHireMeItems: WhyHireMeItem[] = [
  {
    id: "backend-engineering",
    title: "Backend Engineering",
    description:
      "Building backend services using Java, Spring Boot, REST APIs, microservices, and Apache Kafka.",
    icon: LuServer,
  },
  {
    id: "full-stack-development",
    title: "Full-Stack Development",
    description:
      "Developing end-to-end applications with React.js, Next.js, TypeScript, Node.js, and modern databases.",
    icon: LuLayers,
  },
  {
    id: "ai-emerging-technologies",
    title: "AI & Emerging Technologies",
    description:
      "Exploring Spring AI, RAG, LLM integration, and practical blockchain development.",
    icon: LuBrainCircuit,
  },
  {
    id: "problem-solving-mindset",
    title: "Problem-Solving Mindset",
    description:
      "Applying DSA, OOP, debugging, and structured problem-solving to software development.",
    icon: LuCode,
  },
  {
    id: "hands-on-project-experience",
    title: "Hands-on Project Experience",
    description:
      "Practical experience in e-commerce, backend systems, and decentralized applications.",
    icon: LuRocket,
  },
  {
    id: "engineering-collaboration",
    title: "Engineering & Collaboration",
    description:
      "Focused on clean code, Git workflows, API testing, Docker, maintainability, and continuous learning.",
    icon: LuGitBranch,
  },
];

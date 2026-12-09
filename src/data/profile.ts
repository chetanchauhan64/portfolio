import { IconType } from "react-icons";
import {
  LuBrainCircuit,
  LuBriefcase,
  LuLayers,
  LuServer,
} from "react-icons/lu";

export { enabledSocialProfiles as socialLinks } from "./contact";
export type { SocialLinkConfig as SocialLinkItem } from "./contact";

export interface AboutHighlight {
  id: string;
  title: string;
  description: string;
  icon: IconType;
}

export const heroProfile = {
  greeting: "HELLO, I'M",
  firstName: "Chetan",
  lastName: "Chauhan.",
  freelanceAvailability: {
    enabled: true,
    label: "Available for freelance projects",
  },
  roles: [
    "Software Development Engineer",
    "Java Backend Developer",
    "Full-Stack Developer",
    "Freelance Software Developer",
  ] as const,
  description:
    "Building scalable backend systems, modern web applications, and custom digital solutions for businesses and startups.",
  techLine: "Java · Spring Boot · React.js · Next.js · Microservices",
  primaryCtaLabel: "Explore My Work",
  hireCtaLabel: "Hire Me",
} as const;

export const aboutProfile = {
  sectionLabel: "ABOUT ME",
  heading: "Building software that solves real-world problems.",
  paragraphs: [
    "I'm Chetan Chauhan, a Computer Science and Engineering graduate, software developer, and freelancer with a passion for building reliable, scalable, and user-focused digital solutions.",
    "I work across backend engineering and full-stack development, using Java, Spring Boot, React.js, and Next.js to build modern web applications, REST APIs, e-commerce platforms, and database-driven systems.",
    "As a freelance developer, I help individuals, startups, and businesses turn their ideas into functional websites and custom software solutions. I'm also exploring AI-powered applications, LLM integration, and distributed systems.",
  ],
  highlights: [
    {
      id: "software-engineering",
      title: "Software Engineering",
      description:
        "Backend systems, REST APIs, microservices, and maintainable software architecture.",
      icon: LuServer,
    },
    {
      id: "full-stack-development",
      title: "Full-Stack Development",
      description:
        "Modern, responsive, and database-driven applications using React.js, Next.js, and backend technologies.",
      icon: LuLayers,
    },
    {
      id: "ai-innovation",
      title: "AI & Innovation",
      description:
        "Exploring Spring AI, RAG, LLM integration, and practical blockchain development.",
      icon: LuBrainCircuit,
    },
    {
      id: "freelance-development",
      title: "Freelance Development",
      description:
        "Custom websites, e-commerce platforms, web applications, and business-focused digital solutions.",
      icon: LuBriefcase,
    },
  ] as AboutHighlight[],
  cta: {
    availabilityStatement: "Open to full-time opportunities & freelance projects.",
    primaryLabel: "Let's Work Together",
    primaryTarget: "#contact",
    secondaryLabel: "View My Work",
    secondaryTarget: "#work",
  },
};

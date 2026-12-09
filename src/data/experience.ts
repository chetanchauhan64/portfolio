export interface ExperienceLink {
  label: string;
  url: string;
  variant?: "primary" | "secondary";
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  program?: string;
  experienceType: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  logo?: string;
  expectedLogoPath?: string;
  logoAlt: string;
  fallbackMonogram?: string;
  iconType?: "laptop";
  achievement?: string;
  website?: string;
  websiteLabel?: string;
  websiteAriaLabel?: string;
  secondaryLink?: ExperienceLink;
}

export const experienceItems: ExperienceItem[] = [
  {
    id: "impulse-coffees",
    role: "Full Stack Developer Intern",
    organization: "IMPULSE COFFEES",
    experienceType: "Internship",
    startDate: "September 2025",
    endDate: "November 2025",
    location: "Remote",
    description:
      "Contributed to the development and optimization of e-commerce functionality for a coffee and functional-beverage brand, working across frontend development, backend functionality, product management, customer authentication, and online payment processing.",
    responsibilities: [
      "Built full-stack e-commerce features for a coffee and functional-beverage brand using React.js, Next.js, Node.js, Express.js, and Shopify.",
      "Implemented product and catalog management functionality for the online store using Shopify.",
      "Implemented user authentication (login and signup) and integrated online payment processing for customer orders.",
      "Optimized application performance and debugged issues across the frontend and backend.",
    ],
    technologies: ["React.js", "Next.js", "Node.js", "Express.js", "Shopify"],
    expectedLogoPath: "/images/experience/impulse-coffees.webp",
    logoAlt: "IMPULSE COFFEES logo",
    fallbackMonogram: "IC",
    website: "https://www.implse.co/",
    websiteLabel: "Visit Website",
  },
  {
    id: "nervos-network",
    role: "Blockchain Developer — Builder Track",
    organization: "Nervos Network",
    program: "Community Keeps Building (CKBuilders) — Builder Track",
    experienceType: "Blockchain Development / Builder Program",
    description:
      "Participated in the Nervos CKB builder ecosystem, focusing on blockchain development, decentralized applications, on-chain data storage, and practical implementation of CKB ecosystem technologies.",
    responsibilities: [
      "Participated in the Community Keeps Building (CKBuilders) Builder Track and worked through CKB Academy modules.",
      "Explored the CKB development environment, CCC (Common Chain Connector) SDK, wallet connectivity, and transaction workflows.",
      "Built ChainPress, a decentralized publishing prototype on the CKB testnet leveraging CKBFS for on-chain content storage.",
      "Implemented append-only post versioning in transaction witnesses and maintained weekly progress documentation in CKB-Academy-Progress.",
    ],
    technologies: [
      "Nervos CKB",
      "CKBFS",
      "CCC SDK",
      "TypeScript",
      "JavaScript",
      "Git",
    ],
    expectedLogoPath: "/images/experience/nervos-network.svg",
    logoAlt: "Nervos Network logo",
    fallbackMonogram: "NN",
    website: "https://www.nervos.org/",
    websiteLabel: "Visit Website",
    secondaryLink: {
      label: "CKB Academy",
      url: "https://academy.ckb.dev/",
      variant: "secondary",
    },
  },
  {
    id: "daotown-hackquest",
    role: "Blockchain & Full Stack Developer — Hackathon",
    organization: "DAOTown — HackQuest Neo X Grind Hackathon",
    experienceType: "Hackathon / Collaborative Project",
    startDate: "October 2025",
    endDate: "November 2025",
    achievement: "Top 10 Project",
    description:
      "Developed DAOTown, a decentralized DAO management platform that simplifies DAO creation, governance-token deployment, proposal management, voting, polling, and member management through an accessible Web3 interface.",
    responsibilities: [
      "Built a DAO management platform with customizable governance using Solidity, ethers.js, and Next.js/React.",
      "Wrote smart contracts for DAO creation, governance-token deployment, proposals, polling, and member management, supporting both new tokens and existing ERC-20 tokens.",
      "Integrated wallet connection, proposal voting, polling, and private file sharing using IPFS.",
      "Deployed contracts on Neo X and verified them on the blockchain explorer, earning a Top 10 project placement.",
    ],
    technologies: [
      "Solidity",
      "Next.js",
      "React.js",
      "ethers.js",
      "IPFS",
      "Neo X",
      "Smart Contracts",
    ],
    expectedLogoPath: "/images/experience/hackquest.svg",
    logoAlt: "HackQuest Neo X Grind Hackathon logo",
    fallbackMonogram: "HQ",
    website: "https://dao-town.vercel.app/",
    websiteLabel: "View Project",
  },
  {
    id: "freelance-development",
    role: "Freelance Full Stack Developer",
    organization: "Self-employed",
    experienceType: "Freelance",
    description:
      "Worked on web development projects involving responsive user interfaces, reusable frontend components, modern full-stack workflows, and application deployment.",
    responsibilities: [
      "Developed responsive websites and reusable UI components using React.js, Next.js, TypeScript, and Tailwind CSS.",
      "Implemented REST API integrations and backend application functionality with Node.js and Express.js.",
      "Debugged cross-device layout issues and improved interface responsiveness across desktop and mobile screens.",
      "Managed source control and web application deployments with Git.",
    ],
    technologies: [
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "REST APIs",
      "Cloud APIs",
      "JWT",
      "RBAC",
      "Git",
    ],
    logoAlt: "Freelance Full Stack Developer icon",
    iconType: "laptop",
    website: "https://jobsrow.com/",
    websiteLabel: "View Project — JobsRow",
    websiteAriaLabel: "View JobsRow project (opens in new tab)",
  },
];

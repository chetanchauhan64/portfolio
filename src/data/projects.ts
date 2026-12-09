export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  contextNote?: {
    label: string;
    text: string;
    tone?: "accent" | "subtle";
  };
  tech: string[];
  features: string[];
  liveUrl: string;
  liveLabel: string;
  githubUrl?: string;
  showGithub?: boolean;
  /**
   * Local WebP cover asset path once captured via browser tools
   * (e.g. "/images/projects/impulse-coffees.webp").
   */
  coverImage?: string;
  previewVideo?: string;
  expectedCoverPath: string;
  coverAlt: string;
}

export const featuredProjects: ProjectItem[] = [
  {
    id: "impulse-coffees",
    number: "01",
    title: "IMPULSE COFFEES",
    category: "E-Commerce / Full Stack Development",
    description:
      "Coffee and functional-beverage e-commerce storefront supporting product discovery, catalog browsing, customer authentication, online payments, and responsive shopping workflows.",
    contextNote: {
      label: "Internship Contributions",
      text: "Contributed to e-commerce functionality, product & catalog management, customer authentication, payment integration, performance optimization, and debugging on the commercial platform.",
      tone: "accent",
    },
    tech: ["React.js", "Next.js", "Node.js", "Express.js", "Shopify"],
    features: [
      "Product discovery and collection catalog management",
      "Customer authentication and online payment flows",
      "Performance optimization and production debugging",
    ],
    liveUrl: "https://www.implse.co/",
    liveLabel: "Visit Website",
    coverImage: "/images/projects/impulse-coffees.webp",
    previewVideo: "/videos/projects/impulse-coffees.mp4",
    expectedCoverPath: "/images/projects/impulse-coffees.webp",
    coverAlt: "IMPULSE COFFEES e-commerce storefront cover",
  },
  {
    id: "jobsrow",
    number: "02",
    title: "JobsRow",
    category: "Job Portal / Recruitment Platform",
    description:
      "Skill-based hiring and recruitment platform connecting candidates and employers through practical role tryouts, structured rubric evaluations, and a verified Talent Vault rather than keyword-only resume screening.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    features: [
      "Role-specific skill tryouts replacing resume-only filtering",
      "Verified Talent Vault for practical assessment outcomes",
      "Structured rubric scoring and employer talent matching",
    ],
    liveUrl: "https://jobsrow.com/",
    liveLabel: "Visit Website",
    coverImage: "/images/projects/jobsrow.webp",
    previewVideo: "/videos/projects/jobsrow.mp4",
    expectedCoverPath: "/images/projects/jobsrow.webp",
    coverAlt: "JobsRow skill-based recruitment platform cover",
  },
  {
    id: "daotown",
    number: "03",
    title: "DAOTown — Create DAOs in Minutes!",
    category: "Blockchain / Web3 / Decentralized Governance",
    description:
      "Decentralized DAO management platform simplifying DAO creation, ERC-20 governance-token deployment, proposal management, on-chain voting, polling, and member administration through an intuitive Web3 interface.",
    contextNote: {
      label: "Achievement",
      text: "Top 10 project at the HackQuest Neo X Grind Hackathon.",
      tone: "accent",
    },
    tech: ["Next.js", "React.js", "Solidity", "ethers.js", "IPFS", "Neo X"],
    features: [
      "Customizable DAO creation & smart contract proposal workflows",
      "ERC-20 governance-token deployment, voting & polling",
      "Wallet connectivity and private file sharing via IPFS",
    ],
    liveUrl: "https://dao-town.vercel.app/",
    liveLabel: "Visit Project",
    githubUrl: "https://github.com/chetanchauhan64/DAO-Town",
    showGithub: false,
    coverImage: "/images/projects/daotown.webp",
    previewVideo: "/videos/projects/daotown.mp4",
    expectedCoverPath: "/images/projects/daotown.webp",
    coverAlt: "DAOTown Web3 decentralized governance platform cover",
  },
  {
    id: "news-portal",
    number: "04",
    title: "News Portal — Next.js 16 Enterprise Edition",
    category: "News Platform / Modern Web Application",
    description:
      "Web-based news publishing platform hosted on Vercel featuring category-organized editorial coverage (Technology, Politics, Sports, Entertainment), search, and responsive navigation.",
    tech: ["Next.js 16"],
    features: [
      "Multi-category news browsing and editorial presentation",
      "Article search and structured section navigation",
      "Responsive layout across desktop and mobile screens",
    ],
    liveUrl: "https://news-portal-xi-livid.vercel.app/",
    liveLabel: "Visit Project",
    coverImage: "/images/projects/news-portal.webp",
    previewVideo: "/videos/projects/news-portal.mp4",
    expectedCoverPath: "/images/projects/news-portal.webp",
    coverAlt: "News Portal Next.js 16 web application cover",
  },
  {
    id: "fitlife",
    number: "05",
    title: "Fitlife — Fitness Website",
    category: "Fitness / Responsive Frontend Development",
    description:
      "Responsive fitness and gym landing page featuring hero, about, workout classes, service highlights, fitness blog, and footer sections with interactive mobile navigation.",
    contextNote: {
      label: "Attribution",
      text: "Adapted / reference frontend project originally created by codewithsadee.",
      tone: "subtle",
    },
    tech: ["HTML5", "CSS3", "JavaScript"],
    features: [
      "Hero, About, Services, Fitness Classes & Blog sections",
      "Responsive grid and flexbox layout across viewports",
      "Interactive mobile navigation toggle and CTA links",
    ],
    liveUrl: "https://codewithsadee.github.io/fitlife/",
    liveLabel: "Visit Project",
    githubUrl: "https://github.com/codewithsadee/fitlife",
    showGithub: false,
    coverImage: "/images/projects/fitlife.webp",
    previewVideo: "/videos/projects/fitlife.mp4",
    expectedCoverPath: "/images/projects/fitlife.webp",
    coverAlt: "Fitlife responsive fitness website cover",
  },
];

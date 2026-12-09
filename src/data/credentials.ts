export interface EducationItem {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  location: string;
  startYear: string;
  endYear: string;
  description: string;
  focusAreas?: string[];
  logo?: string;
  expectedLogoPath: string;
  logoAlt: string;
  fallbackMonogram: string;
  website?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  description: string;
  issueDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  certificateAsset?: string;
  issuerWebsite?: string;
  logo?: string;
  expectedLogoPath: string;
  logoAlt: string;
  fallbackMonogram: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  badge: string;
  organization: string;
  category: string;
  project: string;
  date: string;
  description: string;
  technologies: string[];
  logo?: string;
  expectedLogoPath: string;
  logoAlt: string;
  fallbackMonogram: string;
  projectUrl?: string;
  verificationUrl?: string;
}

export const educationItems: EducationItem[] = [
  {
    id: "btech-srmu",
    degree: "Bachelor of Technology (B.Tech)",
    specialization: "Computer Science and Engineering",
    institution: "Shri Ramswaroop Memorial University",
    location: "Lucknow, Uttar Pradesh, India",
    startYear: "2023",
    endYear: "2026",
    description:
      "Academic background in computer science and engineering, with a focus on software development, programming fundamentals, data structures, algorithms, database systems, and modern web technologies.",
    focusAreas: [
      "Software Engineering",
      "Data Structures & Algorithms",
      "Object-Oriented Programming",
      "Database Management Systems",
      "Web Development",
    ],
    expectedLogoPath: "/images/education/srmu-logo.webp",
    logoAlt: "Shri Ramswaroop Memorial University logo",
    fallbackMonogram: "SRMU",
    website: "https://srmu.ac.in/",
  },
  {
    id: "diploma-invertis",
    degree: "Diploma in Computer Science Engineering",
    institution: "Invertis University",
    location: "Bareilly, Uttar Pradesh, India",
    startYear: "2021",
    endYear: "2023",
    description:
      "Developed foundational knowledge of computer science, programming, software development, database concepts, and problem-solving.",
    expectedLogoPath: "/images/education/invertis-university-logo.webp",
    logoAlt: "Invertis University logo",
    fallbackMonogram: "IU",
    website: "https://www.invertisuniversity.ac.in/",
  },
];

export const certificationItems: CertificationItem[] = [
  {
    id: "lnt-web-cms",
    title: "Web Development and Content Management System",
    issuer: "L&T EduTech",
    category: "Web Development",
    description:
      "Professional certification covering web development and content management system concepts.",
    issuerWebsite: "https://lntedutech.com/",
    expectedLogoPath: "/images/certifications/lnt-edutech-logo.webp",
    logoAlt: "L&T EduTech logo",
    fallbackMonogram: "L&T",
  },
];

export const achievementItems: AchievementItem[] = [
  {
    id: "hackquest-daotown",
    title: "Top 10 Project — HackQuest Neo X Grind Hackathon",
    badge: "Top 10 Project",
    organization: "HackQuest · Neo X Grind Hackathon",
    category: "Hackathon / Technical Achievement",
    project: "DAOTown — Create DAOs in Minutes!",
    date: "October 2025 – November 2025",
    description:
      "Secured a Top 10 project position at the HackQuest Neo X Grind Hackathon with DAOTown, a decentralized DAO management platform supporting DAO creation, governance-token deployment, proposal management, voting, polling, and member management.",
    technologies: [
      "Solidity",
      "Next.js",
      "React.js",
      "ethers.js",
      "IPFS",
      "Neo X",
    ],
    expectedLogoPath: "/images/achievements/hackquest-logo.webp",
    logoAlt: "HackQuest Neo X Grind Hackathon logo",
    fallbackMonogram: "HQ",
    projectUrl: "https://dao-town.vercel.app/",
  },
];

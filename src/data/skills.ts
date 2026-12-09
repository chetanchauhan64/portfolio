import { IconType } from "react-icons";
import {
  FaCodeBranch,
  FaDatabase,
  FaFileContract,
  FaJava,
  FaServer,
} from "react-icons/fa6";
import {
  LuBlocks,
  LuBookOpen,
  LuBoxes,
  LuBraces,
  LuCode,
  LuCpu,
  LuDatabase,
  LuLayers,
  LuMonitorSmartphone,
  LuNetwork,
  LuShoppingBag,
  LuSparkles,
  LuWorkflow,
} from "react-icons/lu";
import {
  SiApachekafka,
  SiApachemaven,
  SiDocker,
  SiEthereum,
  SiExpress,
  SiGit,
  SiIpfs,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiReact,
  SiRedis,
  SiShopify,
  SiSolidity,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import { TbApi, TbBinaryTree2, TbCube, TbSql } from "react-icons/tb";

export interface Technology {
  id: string;
  name: string;
  icon: IconType;
  optionalDescription?: string;
  featured?: boolean;
}

export interface TechnologyCategory {
  id: string;
  title: string;
  icon: IconType;
  badge?: string;
  technologies: Technology[];
}

export const skillCategories: TechnologyCategory[] = [
  {
    id: "languages-core",
    title: "Languages & Core",
    icon: LuCode,
    technologies: [
      {
        id: "java",
        name: "Java",
        icon: FaJava,
        optionalDescription: "Java 21",
        featured: true,
      },
      {
        id: "javascript",
        name: "JavaScript",
        icon: SiJavascript,
      },
      {
        id: "typescript",
        name: "TypeScript",
        icon: SiTypescript,
      },
      {
        id: "sql",
        name: "SQL",
        icon: TbSql,
      },
      {
        id: "dsa",
        name: "Data Structures & Algorithms (DSA)",
        icon: TbBinaryTree2,
      },
      {
        id: "oop",
        name: "Object-Oriented Programming (OOP)",
        icon: LuBoxes,
      },
    ],
  },
  {
    id: "backend-development",
    title: "Backend Development",
    icon: FaServer,
    technologies: [
      {
        id: "spring-boot",
        name: "Spring Boot",
        icon: SiSpringboot,
        featured: true,
      },
      {
        id: "spring-security",
        name: "Spring Security",
        icon: SiSpringsecurity,
      },
      {
        id: "jwt",
        name: "JWT",
        icon: SiJsonwebtokens,
      },
      {
        id: "nodejs",
        name: "Node.js",
        icon: SiNodedotjs,
      },
      {
        id: "expressjs",
        name: "Express.js",
        icon: SiExpress,
      },
      {
        id: "rest-apis",
        name: "REST APIs",
        icon: TbApi,
      },
      {
        id: "microservices",
        name: "Microservices",
        icon: LuNetwork,
      },
    ],
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    icon: LuMonitorSmartphone,
    technologies: [
      {
        id: "react",
        name: "React.js",
        icon: SiReact,
      },
      {
        id: "nextjs",
        name: "Next.js",
        icon: SiNextdotjs,
      },
      {
        id: "tailwind-css",
        name: "Tailwind CSS",
        icon: SiTailwindcss,
      },
      {
        id: "responsive-design",
        name: "Responsive Web Design",
        icon: LuMonitorSmartphone,
      },
    ],
  },
  {
    id: "databases-caching",
    title: "Databases & Caching",
    icon: FaDatabase,
    technologies: [
      {
        id: "postgresql",
        name: "PostgreSQL",
        icon: SiPostgresql,
        optionalDescription: "incl. pgvector",
      },
      {
        id: "mysql",
        name: "MySQL",
        icon: SiMysql,
      },
      {
        id: "mongodb",
        name: "MongoDB",
        icon: SiMongodb,
      },
      {
        id: "redis",
        name: "Redis",
        icon: SiRedis,
        optionalDescription: "Caching & Geospatial",
      },
      {
        id: "dbms",
        name: "Database Management Systems (DBMS)",
        icon: LuDatabase,
      },
    ],
  },
  {
    id: "tools-devops-streaming",
    title: "Tools, DevOps & Event Streaming",
    icon: LuWorkflow,
    technologies: [
      {
        id: "apache-kafka",
        name: "Apache Kafka",
        icon: SiApachekafka,
        featured: true,
      },
      {
        id: "docker",
        name: "Docker",
        icon: SiDocker,
      },
      {
        id: "maven",
        name: "Maven",
        icon: SiApachemaven,
      },
      {
        id: "git",
        name: "Git",
        icon: SiGit,
      },
      {
        id: "postman",
        name: "Postman",
        icon: SiPostman,
      },
      {
        id: "cicd",
        name: "CI/CD",
        icon: FaCodeBranch,
      },
    ],
  },
  {
    id: "ai-llm-engineering",
    title: "AI & LLM Engineering",
    icon: LuSparkles,
    badge: "In Progress · AskDocs",
    technologies: [
      {
        id: "spring-ai",
        name: "Spring AI",
        icon: SiSpring,
      },
      {
        id: "rag",
        name: "Retrieval-Augmented Generation (RAG)",
        icon: LuBookOpen,
      },
      {
        id: "llm-integration",
        name: "LLM Integration",
        icon: LuCpu,
      },
    ],
  },
  {
    id: "blockchain-web3",
    title: "Blockchain & Web3",
    icon: LuBlocks,
    technologies: [
      {
        id: "solidity",
        name: "Solidity",
        icon: SiSolidity,
      },
      {
        id: "ethersjs",
        name: "ethers.js",
        icon: SiEthereum,
      },
      {
        id: "smart-contracts",
        name: "Smart Contracts",
        icon: FaFileContract,
      },
      {
        id: "ipfs",
        name: "IPFS",
        icon: SiIpfs,
      },
      {
        id: "nervos-ckb",
        name: "Nervos CKB",
        icon: TbCube,
      },
      {
        id: "ckbfs",
        name: "CKBFS",
        icon: LuLayers,
      },
      {
        id: "ccc-sdk",
        name: "CCC SDK",
        icon: LuBraces,
      },
    ],
  },
  {
    id: "ecommerce-platform",
    title: "E-Commerce & Platform Development",
    icon: LuShoppingBag,
    technologies: [
      {
        id: "shopify",
        name: "Shopify",
        icon: SiShopify,
        optionalDescription: "Catalog & Storefront",
      },
    ],
  },
];

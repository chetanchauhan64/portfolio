import { resumeConfig } from "./resume";

export type SocialPlatformId = "github" | "linkedin" | "twitter" | "email";

export interface SocialLinkConfig {
  id: SocialPlatformId;
  platform: string;
  label: string;
  url: string;
  ariaLabel: string;
  external: boolean;
  enabled: boolean;
}

export interface FooterNavItem {
  id: string;
  label: string;
  href: string;
  isResume?: boolean;
}

export const contactConfig = {
  name: "Chetan Chauhan",
  brandName: "Chetan Chauhan.",
  professionalTitle: "Software Development Engineer",
  sectionLabel: "GET IN TOUCH",
  heading: "Let's Build Something Together.",
  description:
    "I'm open to Software Development Engineer, Java Backend Developer, and Full Stack Developer opportunities, as well as freelance projects and technical collaborations.",
  footerDescription:
    "Building reliable software, scalable backend systems, and modern web experiences.",
  email: "thakurchetan7275@gmail.com",
  phone: "+91 7275498076",
  showPhone: false,
  location: "Lucknow, Uttar Pradesh, India",
  primaryCtaLabel: "Get In Touch",
  alternativeCtaLabel: "Send Me an Email",
} as const;

export const socialProfiles: SocialLinkConfig[] = [
  {
    id: "github",
    platform: "GitHub",
    label: "GitHub",
    url: "https://github.com/chetanchauhan64",
    ariaLabel: "Visit Chetan Chauhan's GitHub profile (opens in new tab)",
    external: true,
    enabled: true,
  },
  {
    id: "linkedin",
    platform: "LinkedIn",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/chetanchauhan64/",
    ariaLabel: "Visit Chetan Chauhan's LinkedIn profile (opens in new tab)",
    external: true,
    enabled: true,
  },
  {
    id: "twitter",
    platform: "X (Twitter)",
    label: "X (Twitter)",
    url: "https://x.com/ChetanChau17669",
    ariaLabel: "Visit Chetan Chauhan's X (Twitter) profile (opens in new tab)",
    external: true,
    enabled: true,
  },
  {
    id: "email",
    platform: "Email",
    label: "Email",
    url: `mailto:${contactConfig.email}`,
    ariaLabel: `Send an email to ${contactConfig.email}`,
    external: false,
    enabled: true,
  },
];

export const enabledSocialProfiles = socialProfiles.filter(
  (item) => item.enabled
);

export const footerQuickLinks: FooterNavItem[] = [
  { id: "home", label: "Home", href: "#landingDiv" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#work" },
  { id: "skills", label: "Technical Skills", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "education", label: "Education", href: "#education" },
  { id: "contact", label: "Contact", href: "#contact" },
  {
    id: "resume",
    label: "Resume",
    href: resumeConfig.resumeUrl,
    isResume: true,
  },
];

import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { TbNotes } from "react-icons/tb";
import { enabledSocialProfiles } from "../data/contact";
import { resumeConfig } from "../data/resume";
import HoverLinks from "./HoverLinks";
import "./styles/SocialIcons.css";

const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  twitter: FaXTwitter,
  email: MdEmail,
} as const;

const SocialIcons = () => {
  return (
    <div className="icons-section">
      <nav
        className="social-icons"
        data-cursor="icons"
        id="social"
        aria-label="Social links"
      >
        {enabledSocialProfiles.map((link) => {
          const Icon = SOCIAL_ICONS[link.id];
          return (
            <span key={link.id}>
              <a
                href={link.url}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                aria-label={link.ariaLabel}
                title={link.label}
                data-cursor="disable"
              >
                <Icon aria-hidden="true" />
              </a>
            </span>
          );
        })}
      </nav>

      <a
        className="resume-button"
        href={resumeConfig.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="disable"
        aria-label={resumeConfig.viewAriaLabel}
        title={resumeConfig.viewLabel}
      >
        <HoverLinks text="RESUME" />
        <span>
          <TbNotes aria-hidden="true" />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;

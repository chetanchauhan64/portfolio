import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { LuFileText } from "react-icons/lu";
import { MdArrowOutward, MdEmail } from "react-icons/md";
import { contactConfig, enabledSocialProfiles } from "../data/contact";
import { resumeConfig } from "../data/resume";
import BackToTopButton from "./BackToTopButton";
import BrandLogo from "./BrandLogo";
import FooterNavigation from "./FooterNavigation";

const FOOTER_SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  twitter: FaXTwitter,
  email: MdEmail,
} as const;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" aria-label="Site footer">
      <div className="footer-grid">
        {/* Column 1: Brand Identity */}
        <div className="footer-brand-col">
          <div className="footer-brand-lockup">
            <BrandLogo className="footer-brand-logo" />
            <p className="footer-brand-name">{contactConfig.brandName}</p>
          </div>
          <p className="footer-brand-role">{contactConfig.professionalTitle}</p>
          <p className="footer-brand-desc">{contactConfig.footerDescription}</p>
        </div>

        {/* Column 2: Quick Links */}
        <FooterNavigation />

        {/* Column 3: Connect / Follow Me */}
        <div className="footer-connect-col">
          <h4 className="footer-col-title">Connect</h4>
          <ul className="footer-connect-list">
            {enabledSocialProfiles.map((profile) => {
              const Icon = FOOTER_SOCIAL_ICONS[profile.id];
              return (
                <li key={profile.id}>
                  <a
                    href={profile.url}
                    target={profile.external ? "_blank" : undefined}
                    rel={profile.external ? "noopener noreferrer" : undefined}
                    data-cursor="disable"
                    aria-label={profile.ariaLabel}
                    className="footer-social-link"
                  >
                    <Icon aria-hidden="true" />
                    <span>{profile.platform}</span>
                    {profile.external && (
                      <MdArrowOutward
                        className="footer-ext-arrow"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href={resumeConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                aria-label={resumeConfig.viewAriaLabel}
                className="footer-social-link"
              >
                <LuFileText aria-hidden="true" />
                <span>Resume</span>
                <MdArrowOutward
                  className="footer-ext-arrow"
                  aria-hidden="true"
                />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="footer-copyright-group">
          <p className="footer-copyright">
            &copy; {currentYear} {contactConfig.name}. All rights reserved.
          </p>
          <p className="footer-credit">
            Designed &amp; Developed by <span>{contactConfig.name}</span>.
          </p>
        </div>

        <BackToTopButton />
      </div>
    </footer>
  );
};

export default Footer;

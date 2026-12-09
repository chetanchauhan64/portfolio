import { PropsWithChildren, useEffect, useRef } from "react";
import { FaGithub, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { LuArrowRight, LuSend } from "react-icons/lu";
import { MdEmail } from "react-icons/md";
import { enabledSocialProfiles } from "../data/contact";
import { heroProfile } from "../data/profile";
import { handleSectionLink } from "./utils/scrollSmoother";
import ResumeActions from "./ResumeActions";
import "./styles/Landing.css";
import "./styles/LandingCTA.css";

const HERO_SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  twitter: FaXTwitter,
  email: MdEmail,
} as const;

const Landing = ({ children }: PropsWithChildren) => {
  const roleTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const trackEl = roleTrackRef.current;
    if (!trackEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const roleItems = trackEl.querySelectorAll<HTMLElement>(".landing-role-item");
    if (roleItems.length <= 1) return;

    let currentIndex = 0;
    let timerId: ReturnType<typeof setInterval> | undefined;

    const advanceRole = () => {
      roleItems[currentIndex]?.classList.remove("is-active");
      currentIndex = (currentIndex + 1) % roleItems.length;
      roleItems[currentIndex]?.classList.add("is-active");
    };

    const startCycle = () => {
      if (timerId || document.hidden) return;
      timerId = setInterval(advanceRole, 3200);
    };

    const stopCycle = () => {
      if (timerId) {
        clearInterval(timerId);
        timerId = undefined;
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopCycle();
      } else {
        startCycle();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    startCycle();

    return () => {
      stopCycle();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <section
      className="landing-section"
      id="landingDiv"
      aria-label="Hero introduction"
    >
      {children && (
        <div className="landing-portrait" aria-hidden="true">
          {children}
          <img
            className="landing-portrait-still"
            src="/images/character-portrait.webp"
            alt=""
            width={322}
            height={340}
          />
        </div>
      )}
      <div className="landing-container">
        <div className="landing-intro">
          <p className="landing-greeting">{heroProfile.greeting}</p>
          <h1>
            {heroProfile.firstName}
            <br />
            <span>{heroProfile.lastName}</span>
          </h1>
        </div>

        <div className="landing-info">
          {heroProfile.freelanceAvailability.enabled && (
            <p className="landing-availability">
              <span className="landing-availability-dot" aria-hidden="true" />
              <span>{heroProfile.freelanceAvailability.label}</span>
            </p>
          )}

          <h2
            className="landing-role-rotator"
            aria-label={heroProfile.roles[0]}
            ref={roleTrackRef}
          >
            {heroProfile.roles.map((role, index) => (
              <span
                key={role}
                className={`landing-role-item${index === 0 ? " is-active" : ""}`}
                aria-hidden={index !== 0}
              >
                {role}
              </span>
            ))}
          </h2>

          <p className="landing-desc">{heroProfile.description}</p>
          <p className="landing-tech-line">{heroProfile.techLine}</p>

          <div className="landing-cta">
            <div className="landing-cta-primary-row">
              <a
                className="cta-primary"
                href="#work"
                onClick={handleSectionLink}
                data-cursor="disable"
              >
                <span>{heroProfile.primaryCtaLabel}</span>
                <LuArrowRight className="cta-icon" aria-hidden="true" />
              </a>
              <a
                className="cta-hire"
                href="#contact"
                onClick={handleSectionLink}
                data-cursor="disable"
              >
                <LuSend className="cta-icon" aria-hidden="true" />
                <span>{heroProfile.hireCtaLabel}</span>
              </a>
            </div>
            <div className="landing-cta-secondary-row">
              <ResumeActions variant="hero" />
            </div>
          </div>

          <nav
            className="landing-socials-mobile"
            aria-label="Social links"
          >
            {enabledSocialProfiles.map((link) => {
              const Icon = HERO_SOCIAL_ICONS[link.id];
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  aria-label={link.ariaLabel}
                  className="landing-social-pill"
                >
                  <Icon aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default Landing;

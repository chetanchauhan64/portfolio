import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contactConfig } from "../data/contact";
import BrandLogo from "./BrandLogo";
import HoverLinks from "./HoverLinks";
import { handleSectionLink, setSmootherInstance } from "./utils/scrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

const Navbar = ({ isDesktopView }: { isDesktopView: boolean }) => {
  useEffect(() => {
    if (!isDesktopView) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: prefersReducedMotion ? 0 : 1.35,
      speed: 1.4,
      effects: !prefersReducedMotion,
      autoResize: true,
      ignoreMobileResize: true,
      onFocusIn: (_self, event) => {
        const focusTarget = event.target as HTMLElement | null;
        if (
          (focusTarget?.closest("#work") &&
            ScrollTrigger.getById("work")?.isActive) ||
          focusTarget?.closest("#what-i-do")
        ) {
          return false;
        }
        return true;
      },
    });

    setSmootherInstance(smoother);

    return () => {
      setSmootherInstance(null);
      smoother.kill();
    };
  }, [isDesktopView]);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <header className="header">
        <a
          href="#landingDiv"
          onClick={handleSectionLink}
          className="navbar-title"
          data-cursor="disable"
          aria-label="Chetan Chauhan — Home"
        >
          <BrandLogo className="navbar-brand-logo" />
        </a>
        <a
          href={`mailto:${contactConfig.email}`}
          className="navbar-connect"
          data-cursor="disable"
          aria-label={`Email ${contactConfig.email}`}
        >
          {contactConfig.email}
        </a>
        <nav aria-label="Primary navigation">
          <ul>
            <li>
              <a href="#about" onClick={handleSectionLink}>
                <HoverLinks text="ABOUT" />
              </a>
            </li>
            <li>
              <a href="#work" onClick={handleSectionLink}>
                <HoverLinks text="WORK" />
              </a>
            </li>
            <li>
              <a href="#experience" onClick={handleSectionLink}>
                <HoverLinks text="EXPERIENCE" />
              </a>
            </li>
            <li>
              <a href="#contact" onClick={handleSectionLink}>
                <HoverLinks text="CONTACT" />
              </a>
            </li>
          </ul>
        </nav>
      </header>

      <div className="landing-circle1" aria-hidden="true"></div>
      <div className="landing-circle2" aria-hidden="true"></div>
      <div className="nav-fade" aria-hidden="true"></div>
    </>
  );
};

export default Navbar;

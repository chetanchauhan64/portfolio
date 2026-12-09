import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { contactConfig } from "../data/contact";
import BrandLogo from "./BrandLogo";
import HoverLinks from "./HoverLinks";
import { scrollToSection, setSmootherInstance } from "./utils/scrollSmoother";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollSmoother, ScrollTrigger);

const Navbar = () => {
  useEffect(() => {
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
    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll<HTMLAnchorElement>(
      ".header a[data-href]"
    );

    const handleNavClick = (e: Event) => {
      const target = e.currentTarget as HTMLAnchorElement;
      const section = target.getAttribute("data-href");
      if (section) {
        e.preventDefault();
        scrollToSection(section);
      }
    };

    links.forEach((elem) => {
      elem.addEventListener("click", handleNavClick);
    });

    return () => {
      links.forEach((elem) => {
        elem.removeEventListener("click", handleNavClick);
      });
      setSmootherInstance(null);
      smoother.kill();
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <header className="header">
        <a
          href="#landingDiv"
          data-href="#landingDiv"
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
              <a data-href="#about" href="#about">
                <HoverLinks text="ABOUT" />
              </a>
            </li>
            <li>
              <a data-href="#work" href="#work">
                <HoverLinks text="WORK" />
              </a>
            </li>
            <li>
              <a data-href="#experience" href="#experience">
                <HoverLinks text="EXPERIENCE" />
              </a>
            </li>
            <li>
              <a data-href="#contact" href="#contact">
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

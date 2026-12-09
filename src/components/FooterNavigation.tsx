import { MouseEvent } from "react";
import { MdArrowOutward } from "react-icons/md";
import { footerQuickLinks } from "../data/contact";
import { getSmootherInstance } from "./utils/scrollSmoother";

const FooterNavigation = () => {
  const handleSectionClick = (
    e: MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const smoother = getSmootherInstance();
    if (window.innerWidth > 1024 && smoother) {
      e.preventDefault();
      smoother.scrollTo(href, !prefersReducedMotion, "top top");
      return;
    }

    const targetId = href.replace("#", "");
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "start",
      });
    }
  };

  return (
    <nav className="footer-nav" aria-label="Quick Links">
      <h4 className="footer-col-title">Quick Links</h4>
      <ul className="footer-links-list">
        {footerQuickLinks.map((item) => (
          <li key={item.id}>
            {item.isResume ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                className="footer-nav-link"
                aria-label="View Chetan Chauhan resume PDF (opens in new tab)"
              >
                <span>{item.label}</span>
                <MdArrowOutward aria-hidden="true" />
              </a>
            ) : (
              <a
                href={item.href}
                onClick={(e) => handleSectionClick(e, item.href)}
                data-cursor="disable"
                className="footer-nav-link"
              >
                <span>{item.label}</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default FooterNavigation;

import { MdArrowOutward } from "react-icons/md";
import { footerQuickLinks } from "../data/contact";
import { handleSectionLink } from "./utils/scrollSmoother";

const FooterNavigation = () => {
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
                onClick={handleSectionLink}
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

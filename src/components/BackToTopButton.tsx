import { LuArrowUp } from "react-icons/lu";
import { getSmootherInstance } from "./utils/scrollSmoother";

const BackToTopButton = () => {
  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const smoother = getSmootherInstance();
    if (window.innerWidth > 1024 && smoother) {
      if (smoother.paused()) {
        smoother.paused(false);
      }
      smoother.scrollTo(0, !prefersReducedMotion);
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      className="footer-back-to-top"
      onClick={handleBackToTop}
      data-cursor="disable"
      aria-label="Back to top"
    >
      <span>Back to top</span>
      <LuArrowUp aria-hidden="true" />
    </button>
  );
};

export default BackToTopButton;

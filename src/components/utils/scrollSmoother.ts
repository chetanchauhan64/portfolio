import { ScrollSmoother } from "gsap/ScrollSmoother";

let smootherInstance: ScrollSmoother | null = null;

export const setSmootherInstance = (instance: ScrollSmoother | null) => {
  smootherInstance = instance;
};

export const getSmootherInstance = () => smootherInstance;

export const scrollToSection = (href: string) => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const targetId = href.replace(/^#/, "");
  const targetEl = document.getElementById(targetId);

  const smoother = getSmootherInstance();
  if (smoother && smoother.paused()) {
    smoother.paused(false);
  }

  if (window.innerWidth > 1024 && smoother && targetEl) {
    const scrollTarget =
      targetId === "work" &&
      targetEl.parentElement?.classList.contains("pin-spacer")
        ? targetEl.parentElement
        : targetEl;

    smoother.scrollTo(scrollTarget, !prefersReducedMotion, "top top");
    return;
  }

  if (targetEl) {
    targetEl.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }
};

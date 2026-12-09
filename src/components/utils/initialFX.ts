import gsap from "gsap";
import { getSmootherInstance } from "./scrollSmoother";

export function initialFX() {
  document.body.style.overflowY = "auto";
  const smoother = getSmootherInstance();
  if (smoother) {
    smoother.paused(false);
  }
  const mainEl = document.getElementsByTagName("main")[0];
  if (mainEl) {
    mainEl.classList.add("main-active");
  }

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    gsap.set("body", { backgroundColor: "#0b080c" });
    gsap.set([".header", ".icons-section", ".nav-fade"], { opacity: 1 });
    return;
  }

  gsap.to("body", {
    backgroundColor: "#0b080c",
    duration: 0.5,
    delay: 0.2,
  });

  gsap.fromTo(
    [".landing-intro", ".landing-info"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.55,
      ease: "power2.out",
      stagger: 0.06,
      clearProps: "opacity",
    }
  );

  gsap.fromTo(
    [".header", ".icons-section", ".nav-fade"],
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.75,
      ease: "power2.out",
      delay: 0.08,
      clearProps: "opacity",
    }
  );
}

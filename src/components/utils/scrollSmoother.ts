import type { ScrollSmoother } from "gsap/ScrollSmoother";
import type { MouseEvent } from "react";

let smootherInstance: ScrollSmoother | null = null;

export const setSmootherInstance = (instance: ScrollSmoother | null) => {
  smootherInstance = instance;
};

export const getSmootherInstance = () => smootherInstance;

const getScrollTarget = (target: HTMLElement) =>
  target.id === "work" && target.parentElement?.classList.contains("pin-spacer")
    ? target.parentElement
    : target;

export const scrollToInitialSection = (hash: string) => {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;

  if (smootherInstance) {
    smootherInstance.scrollTo(getScrollTarget(target), false, "top top");
    return;
  }

  target.scrollIntoView({ behavior: "instant", block: "start" });
};

export const handleSectionLink = (event: MouseEvent<HTMLAnchorElement>) => {
  if (
    !smootherInstance ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  const targetId = event.currentTarget.hash.slice(1);
  const target = document.getElementById(targetId);
  if (!target) return;

  event.preventDefault();
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  smootherInstance.scrollTo(
    getScrollTarget(target),
    !prefersReducedMotion,
    "top top"
  );
};

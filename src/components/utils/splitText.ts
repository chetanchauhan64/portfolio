import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";

interface ParaElement extends HTMLElement {
  anim?: gsap.core.Animation;
  split?: SplitText;
}

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

export default function setSplitText() {
  ScrollTrigger.config({ ignoreMobileResize: true });

  const paras: NodeListOf<ParaElement> = document.querySelectorAll(".para");
  const titles: NodeListOf<ParaElement> = document.querySelectorAll(".title");

  paras.forEach((para: ParaElement) => {
    para.anim?.scrollTrigger?.kill();
    para.anim?.kill();
    para.split?.revert();
    para.anim = undefined;
    para.split = undefined;
    gsap.set(para, { clearProps: "opacity,visibility,transform" });
  });

  titles.forEach((title: ParaElement) => {
    title.anim?.scrollTrigger?.kill();
    title.anim?.kill();
    title.split?.revert();
    title.anim = undefined;
    title.split = undefined;
    gsap.set(title, { clearProps: "opacity,visibility,transform" });
  });

  if (
    window.innerWidth < 900 ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const triggerStart = "top 86%";

  paras.forEach((para: ParaElement) => {
    para.classList.add("visible");
    para.split = new SplitText(para, {
      type: "lines,words",
      linesClass: "split-line",
    });

    para.anim = gsap.fromTo(
      para.split.words,
      { autoAlpha: 0, y: 24 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.015,
        clearProps: "transform",
        scrollTrigger: {
          trigger: para.parentElement?.parentElement ?? para,
          start: triggerStart,
          once: true,
          invalidateOnRefresh: true,
        },
      }
    );
  });

  titles.forEach((title: ParaElement) => {
    title.split = new SplitText(title, {
      type: "chars,lines",
      linesClass: "split-line",
    });
    title.anim = gsap.fromTo(
      title.split.chars,
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.65,
        ease: "power2.out",
        stagger: 0.025,
        clearProps: "transform",
        scrollTrigger: {
          trigger: title.parentElement?.parentElement ?? title,
          start: triggerStart,
          once: true,
          invalidateOnRefresh: true,
        },
      }
    );
  });
}

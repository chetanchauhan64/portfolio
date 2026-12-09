import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let screenLightInterval: ReturnType<typeof setInterval> | undefined;
let screenLightTween: gsap.core.Timeline | undefined;

const CHAR_AND_CAREER_TRIGGER_IDS = [
  "char-tl1",
  "char-tl2",
  "char-tl3",
  "career-tl",
];

export function cleanupCharTimeline() {
  if (screenLightInterval) {
    clearInterval(screenLightInterval);
    screenLightInterval = undefined;
  }
  if (screenLightTween) {
    screenLightTween.kill();
    screenLightTween = undefined;
  }
  CHAR_AND_CAREER_TRIGGER_IDS.forEach((id) => {
    ScrollTrigger.getById(id)?.kill();
  });
}

export function setCharTimeline(
  character: THREE.Object3D<THREE.Object3DEventMap> | null,
  camera: THREE.PerspectiveCamera
) {
  cleanupCharTimeline();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.set(".character-model", { clearProps: "x,y,xPercent,transform" });
    if (character) {
      gsap.set(character.rotation, { x: 0, y: 0 });
    }
    gsap.set(camera.position, { x: 0, y: 13.1, z: 24.7 });
    return;
  }

  let intensity = 0;
  screenLightInterval = setInterval(() => {
    intensity = Math.random();
  }, 200);

  const tl1 = gsap.timeline({
    scrollTrigger: {
      id: "char-tl1",
      trigger: ".landing-section",
      start: "top top",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const tl2 = gsap.timeline({
    scrollTrigger: {
      id: "char-tl2",
      trigger: ".about-section",
      start: "center 38%",
      end: "bottom top",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  const tl3 = gsap.timeline({
    scrollTrigger: {
      id: "char-tl3",
      trigger: ".whatIDO",
      start: "bottom 92%",
      end: "bottom 15%",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  let screenLight: any;
  let monitor: any;
  character?.children.forEach((object: any) => {
    if (object.name === "Plane004") {
      object.children.forEach((child: any) => {
        if (!child.material) return;
        child.material.transparent = true;
        child.material.opacity = 0;
        if (child.material.name === "Material.027") {
          monitor = child;
          child.material.color.set("#FFFFFF");
        }
      });
    }
    if (object.name === "screenlight" && object.material) {
      object.material.transparent = true;
      object.material.opacity = 0;
      object.material.emissive.set("#C8BFFF");
      screenLightTween = gsap
        .timeline({ repeat: -1, repeatRefresh: true })
        .to(object.material, {
          emissiveIntensity: () => intensity * 8,
          duration: () => Math.random() * 0.6,
          delay: () => Math.random() * 0.1,
        });
      screenLight = object;
    }
  });

  const neckBone = character?.getObjectByName("spine005");
  if (window.innerWidth > 1024) {
    if (character) {
      // Ensure Hero loads with the 3D character strictly centered before any scroll/mouse input
      gsap.set(".character-model", {
        xPercent: 0,
        x: "0%",
        y: "0%",
      });
      gsap.set(character.rotation, { x: 0, y: 0 });
      gsap.set(camera.position, { x: 0, y: 13.1, z: 24.7 });

      tl1
        .fromTo(character.rotation, { y: 0 }, { y: 0.7, duration: 1 }, 0)
        .fromTo(
          camera.position,
          { z: 24.7, y: 13.1 },
          { z: 22, y: 13.1, duration: 1 },
          0
        )
        .fromTo(
          ".landing-container",
          { opacity: 1, y: 0 },
          { opacity: 0, y: "28%", duration: 0.45, ease: "power1.out" },
          0
        )
        .fromTo(
          ".character-model",
          { x: "0%" },
          { x: "-25%", delay: 0.12, duration: 0.88, ease: "none" },
          0
        )
        .fromTo(
          ".about-me",
          { y: 20, opacity: 1 },
          { y: 0, opacity: 1, duration: 0.85, ease: "power2.out" },
          0
        );

      tl2
        .to(
          camera.position,
          {
            z: 75,
            y: 8.4,
            duration: 6,
            delay: 2,
            ease: "power3.inOut",
            immediateRender: false,
          },
          0
        )
        .to(
          ".about-section",
          { y: "4%", duration: 6, immediateRender: false },
          0
        )
        .to(
          ".about-section",
          {
            opacity: 0,
            delay: 5.5,
            duration: 1.5,
            ease: "power1.in",
            immediateRender: false,
          },
          0
        )
        .fromTo(
          ".character-model",
          { x: "-25%" },
          { x: "-7%", delay: 2, duration: 5, immediateRender: false },
          0
        )
        .to(
          character.rotation,
          {
            y: 0.92,
            x: 0.12,
            delay: 3,
            duration: 3,
            immediateRender: false,
          },
          0
        );

      if (neckBone) {
        tl2.to(
          neckBone.rotation,
          { x: 0.6, delay: 2, duration: 3, immediateRender: false },
          0
        );
      }
      if (monitor?.material) {
        tl2.to(
          monitor.material,
          { opacity: 1, duration: 0.8, delay: 3.2, immediateRender: false },
          0
        );
        tl2.fromTo(
          monitor.position,
          { y: -10, z: 2 },
          { y: 0, z: 0, delay: 1.5, duration: 3, immediateRender: false },
          0
        );
      }
      if (screenLight?.material) {
        tl2.to(
          screenLight.material,
          { opacity: 1, duration: 0.8, delay: 4.5, immediateRender: false },
          0
        );
      }

      tl2.fromTo(
        ".character-rim",
        { opacity: 1, scaleX: 1.4 },
        { opacity: 0, scale: 0, y: "-70%", duration: 5, delay: 2 },
        0.3
      );

      tl3
        .fromTo(
          ".character-model",
          { y: "0%" },
          {
            y: "-100%",
            duration: 1,
            ease: "none",
            immediateRender: false,
          },
          0
        )
        .to(
          character.rotation,
          { x: -0.04, duration: 0.6, immediateRender: false },
          0
        );

      if (window.scrollY <= 1) {
        tl1.progress(0);
        gsap.set(".character-model", {
          xPercent: 0,
          x: "0%",
          y: "0%",
        });
      }

      window.dispatchEvent(new CustomEvent("portfolio:work-layout-sync"));
    }
  } else {
    gsap.set(".character-model", { clearProps: "x,y,xPercent,transform" });
    if (character) {
      gsap.set(character.rotation, { x: 0, y: 0 });
    }
    gsap.set(camera.position, { x: 0, y: 13.1, z: 24.7 });
  }
}

export function setAllTimeline() {
  ScrollTrigger.getById("career-tl")?.kill();
  const careerSection = document.querySelector(".career-section");
  if (!careerSection) return;

  const careerTimeline = gsap.timeline({
    scrollTrigger: {
      id: "career-tl",
      trigger: ".career-section",
      start: "top 60%",
      end: "bottom 75%",
      scrub: true,
      invalidateOnRefresh: true,
    },
  });
  careerTimeline
    .fromTo(
      ".career-timeline",
      { maxHeight: "10%", opacity: 0 },
      { maxHeight: "100%", opacity: 1, duration: 0.5 },
      0
    )
    .fromTo(
      ".career-info-box",
      { opacity: 0.2 },
      { opacity: 1, stagger: 0.1, duration: 0.5 },
      0
    );
}

const STABLE_SECTION_SELECTORS = [
  "#landingDiv .landing-container",
  "#about .about-me",
  "#what-i-do .what-box",
  "#work .work-container",
  "#skills .skills-container",
  "#experience .experience-container",
  "#education .credentials-container",
  "#whyhire .whyhire-container",
  "#contact .contact-hero-header",
  "#contact .contact-content-grid",
  ".site-footer .footer-grid",
  ".site-footer .footer-bottom-bar",
].join(", ");

export function setSectionTransitions(): () => void {
  const mm = gsap.matchMedia();

  // Ensure previously added global scrub wrappers never leave active sections,
  // horizontal project cards, accordions, or bottom Contact/Footer dimmed or shifted.
  gsap.set(STABLE_SECTION_SELECTORS, { clearProps: "opacity,transform" });

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    ScrollTrigger.refresh();

    const createdTweens: gsap.core.Tween[] = [];
    const whyHireTarget = document.querySelector<HTMLElement>(
      "#whyhire .whyhire-container"
    );

    if (whyHireTarget) {
      ScrollTrigger.getById("sec-transition-whyhire")?.kill();
      const tween = gsap.from(whyHireTarget, {
        opacity: 0,
        y: 16,
        duration: 0.45,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          id: "sec-transition-whyhire",
          trigger: "#whyhire",
          start: "top 90%",
          once: true,
          invalidateOnRefresh: true,
        },
      });
      createdTweens.push(tween);
    }

    return () => {
      createdTweens.forEach((tween) => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
      gsap.set(STABLE_SECTION_SELECTORS, { clearProps: "opacity,transform" });
    };
  });

  return () => {
    mm.revert();
  };
}

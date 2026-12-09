import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experienceItems } from "../data/experience";
import ExperienceCard from "./ExperienceCard";
import "./styles/Experience.css";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const timelineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const containerEl = timelineRef.current;
      if (!containerEl) return;

      const cards = containerEl.querySelectorAll<HTMLElement>(
        ".experience-timeline-item"
      );
      if (!cards.length) return;

      const tween = gsap.from(cards, {
        opacity: 0,
        y: 16,
        duration: 0.45,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: containerEl,
          start: "top 92%",
          once: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      className="experience-section section-container"
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
    >
      <div className="experience-container">
        <header className="experience-section-header">
          <h2 id="experience-heading">
            Career <span>&amp; Experience</span>
          </h2>
          <p className="experience-subtitle">
            My professional journey, hands-on development experience, and
            contributions across full-stack development, blockchain, and software
            engineering.
          </p>
        </header>

        <div className="experience-timeline" ref={timelineRef}>
          {experienceItems.map((item) => (
            <ExperienceCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

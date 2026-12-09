import { useEffect, useRef } from "react";
import { skillCategories } from "../data/skills";
import SkillCategory from "./SkillCategory";
import "./styles/TechnicalSkills.css";

const TechnicalSkills = () => {
  const categoriesRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const containerEl = categoriesRef.current;
    if (!containerEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const categoryElements =
      containerEl.querySelectorAll<HTMLElement>(".skill-category");
    if (!categoryElements.length) return;

    categoryElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.classList.add("skill-category--pending");
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight
          ) {
            entry.target.classList.remove("skill-category--pending");
            entry.target.classList.add("skill-category--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "80px 0px 80px 0px" }
    );

    categoryElements.forEach((el) => {
      if (el.classList.contains("skill-category--pending")) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
      categoryElements.forEach((el) => {
        el.classList.remove("skill-category--pending");
      });
    };
  }, []);

  return (
    <section
      className="technical-skills-section section-container"
      id="skills"
      aria-labelledby="skills-heading"
    >
      <div className="skills-container">
        <header className="skills-section-header">
          <h2 id="skills-heading">
            Technical <span>Skills</span>
          </h2>
          <p className="skills-subtitle">
            The technologies, frameworks, and engineering tools I use to build
            scalable backend systems, modern web applications, and intelligent
            software solutions.
          </p>
        </header>

        <div className="skills-categories" ref={categoriesRef}>
          {skillCategories.map((category, index) => (
            <SkillCategory
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechnicalSkills;

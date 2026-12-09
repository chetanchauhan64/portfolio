import { useEffect, useRef } from "react";
import {
  achievementItems,
  certificationItems,
  educationItems,
} from "../data/credentials";
import AchievementCard from "./AchievementCard";
import CertificationCard from "./CertificationCard";
import EducationCard from "./EducationCard";
import "./styles/EducationSection.css";

const EducationSection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const targets = sectionEl.querySelectorAll<HTMLElement>(
      ".credentials-subsection"
    );
    if (!targets.length) return;

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.classList.add("credentials-subsection--pending");
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight
          ) {
            entry.target.classList.remove("credentials-subsection--pending");
            entry.target.classList.add("credentials-subsection--visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "80px 0px 80px 0px" }
    );

    targets.forEach((el) => {
      if (el.classList.contains("credentials-subsection--pending")) {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
      targets.forEach((el) => {
        el.classList.remove("credentials-subsection--pending");
      });
    };
  }, []);

  return (
    <section
      className="credentials-section section-container"
      id="education"
      ref={sectionRef}
      aria-labelledby="education-section-heading"
    >
      <div className="credentials-container">
        {/* 1. Education */}
        <div className="credentials-subsection">
          <header className="credentials-header">
            <h2 id="education-section-heading">
              Academic <span>Education</span>
            </h2>
            <p className="credentials-subtitle">
              Computer science foundation across degree and diploma engineering
              programs.
            </p>
          </header>

          <div className="edu-timeline">
            {educationItems.map((item) => (
              <EducationCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* 2. Certifications */}
        <div
          className="credentials-subsection"
          id="certifications"
          aria-labelledby="certifications-heading"
        >
          <header className="credentials-header">
            <h3 id="certifications-heading" className="credentials-subheading">
              Certifications
            </h3>
            <p className="credentials-subtitle">
              Professional certifications and continuous learning in software
              development and modern technologies.
            </p>
          </header>

          <div className="credentials-grid">
            {certificationItems.map((item) => (
              <CertificationCard key={item.id} item={item} />
            ))}
          </div>
        </div>

        {/* 3. Achievements */}
        <div
          className="credentials-subsection"
          id="achievements"
          aria-labelledby="achievements-heading"
        >
          <header className="credentials-header">
            <h3 id="achievements-heading" className="credentials-subheading">
              Achievements
            </h3>
            <p className="credentials-subtitle">
              Technical milestones, hackathon achievements, and recognition for
              hands-on software development.
            </p>
          </header>

          <div className="credentials-grid">
            {achievementItems.map((item) => (
              <AchievementCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;

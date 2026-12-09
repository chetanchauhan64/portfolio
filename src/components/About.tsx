import { MouseEvent } from "react";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { aboutProfile } from "../data/profile";
import { scrollToSection } from "./utils/scrollSmoother";
import "./styles/About.css";

const About = () => {
  const handleCtaClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToSection(href);
  };

  return (
    <section
      className="about-section section-container"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="about-me">
        <p className="about-heading">{aboutProfile.sectionLabel}</p>
        <h2 id="about-heading" className="about-title">
          {aboutProfile.heading}
        </h2>

        <div className="about-copy">
          {aboutProfile.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={index === 0 ? "about-lead" : "about-paragraph"}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="about-details">
          <div className="about-highlights-grid" aria-label="Core focus areas">
            {aboutProfile.highlights.map((highlight) => {
              const Icon = highlight.icon;
              return (
                <article className="about-highlight-card" key={highlight.id}>
                  <div className="about-card-head">
                    <span className="about-card-icon-box" aria-hidden="true">
                      <Icon className="about-card-icon" />
                    </span>
                    <h3>{highlight.title}</h3>
                  </div>
                  <p>{highlight.description}</p>
                </article>
              );
            })}
          </div>

          <div className="about-cta-block">
            <p className="about-availability">
              <span className="about-availability-dot" aria-hidden="true" />
              <span>{aboutProfile.cta.availabilityStatement}</span>
            </p>
            <div className="about-cta-row">
              <a
                href={aboutProfile.cta.primaryTarget}
                onClick={(e) =>
                  handleCtaClick(e, aboutProfile.cta.primaryTarget)
                }
                className="about-cta-primary"
                data-cursor="disable"
              >
                <span>{aboutProfile.cta.primaryLabel}</span>
                <LuArrowUpRight aria-hidden="true" />
              </a>
              <a
                href={aboutProfile.cta.secondaryTarget}
                onClick={(e) =>
                  handleCtaClick(e, aboutProfile.cta.secondaryTarget)
                }
                className="about-cta-secondary"
                data-cursor="disable"
              >
                <span>{aboutProfile.cta.secondaryLabel}</span>
                <LuArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

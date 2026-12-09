import { useState } from "react";
import { FaLaptopCode, FaTrophy } from "react-icons/fa6";
import { MdArrowOutward } from "react-icons/md";
import { ExperienceItem } from "../data/experience";

interface ExperienceCardProps {
  item: ExperienceItem;
}

const ExperienceCard = ({ item }: ExperienceCardProps) => {
  const [logoError, setLogoError] = useState(false);
  const showLogoImage = Boolean(item.logo) && !logoError;
  const hasDateRange = Boolean(item.startDate && item.endDate);

  return (
    <article className="experience-timeline-item">
      <div className="experience-node" aria-hidden="true" />

      <div className="experience-card">
        <header className="experience-header">
          <div className="experience-identity">
            <div className="experience-logo-box">
              {showLogoImage ? (
                <img
                  src={item.logo}
                  alt={item.logoAlt}
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  onError={() => setLogoError(true)}
                />
              ) : item.iconType === "laptop" ? (
                <FaLaptopCode
                  className="experience-logo-icon"
                  aria-label={item.logoAlt}
                />
              ) : (
                <span
                  className="experience-logo-fallback"
                  role="img"
                  aria-label={item.logoAlt}
                >
                  {item.fallbackMonogram}
                </span>
              )}
            </div>

            <div className="experience-heading-group">
              <h3>{item.role}</h3>
              <p className="experience-org">{item.organization}</p>
              {item.program && (
                <p className="experience-program">{item.program}</p>
              )}
            </div>
          </div>

          <div className="experience-meta">
            {hasDateRange && (
              <span className="experience-year">
                {item.startDate} – {item.endDate}
              </span>
            )}
            <div className="experience-meta-tags">
              <span className="experience-type">{item.experienceType}</span>
              {item.location && (
                <span className="experience-location">{item.location}</span>
              )}
            </div>
          </div>
        </header>

        {item.achievement && (
          <div className="experience-achievement">
            <FaTrophy aria-hidden="true" />
            <span>{item.achievement}</span>
          </div>
        )}

        <p className="experience-description">{item.description}</p>

        <ul className="experience-points">
          {item.responsibilities.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>

        <div className="experience-tech-wrap" aria-label="Technologies used">
          {item.technologies.map((tech) => (
            <span className="experience-tech-badge" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        {(item.website || item.secondaryLink) && (
          <footer className="experience-actions">
            {item.website && (
              <a
                className="experience-link-primary"
                href={item.website}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                aria-label={
                  item.websiteAriaLabel ??
                  `${item.websiteLabel ?? "Visit Website"} for ${item.organization} (opens in new tab)`
                }
              >
                <span>{item.websiteLabel ?? "Visit Website"}</span>
                <MdArrowOutward aria-hidden="true" />
              </a>
            )}
            {item.secondaryLink && (
              <a
                className="experience-link-secondary"
                href={item.secondaryLink.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="disable"
                aria-label={`${item.secondaryLink.label} for ${item.organization} (opens in new tab)`}
              >
                <span>{item.secondaryLink.label}</span>
                <MdArrowOutward aria-hidden="true" />
              </a>
            )}
          </footer>
        )}
      </div>
    </article>
  );
};

export default ExperienceCard;

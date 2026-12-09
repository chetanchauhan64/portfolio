import { useState } from "react";
import { LuCalendar, LuGraduationCap, LuMapPin } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import { EducationItem } from "../data/credentials";

interface EducationCardProps {
  item: EducationItem;
}

const EducationCard = ({ item }: EducationCardProps) => {
  const [logoError, setLogoError] = useState(false);
  const showLogo = Boolean(item.logo) && !logoError;

  return (
    <article className="edu-timeline-item">
      <div className="edu-timeline-node" aria-hidden="true" />

      <div className="credential-card">
        <header className="credential-card-header">
          <div className="credential-identity">
            <div className="credential-logo-box">
              {showLogo ? (
                <img
                  src={item.logo}
                  alt={item.logoAlt}
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span
                  className="credential-logo-fallback"
                  role="img"
                  aria-label={item.logoAlt}
                >
                  <LuGraduationCap aria-hidden="true" />
                  <span>{item.fallbackMonogram}</span>
                </span>
              )}
            </div>

            <div className="credential-heading-group">
              <h4>{item.degree}</h4>
              {item.specialization && (
                <p className="credential-specialization">
                  {item.specialization}
                </p>
              )}
              <p className="credential-org">{item.institution}</p>
            </div>
          </div>

          <div className="credential-meta">
            <span className="credential-duration">
              <LuCalendar aria-hidden="true" />
              <span>
                {item.startYear} – {item.endYear}
              </span>
            </span>
            <span className="credential-location">
              <LuMapPin aria-hidden="true" />
              <span>{item.location}</span>
            </span>
          </div>
        </header>

        <p className="credential-desc">{item.description}</p>

        {item.focusAreas && item.focusAreas.length > 0 && (
          <div className="credential-tags" aria-label="Academic focus areas">
            {item.focusAreas.map((area) => (
              <span className="credential-tag" key={area}>
                {area}
              </span>
            ))}
          </div>
        )}

        {item.website && (
          <footer className="credential-actions">
            <a
              className="credential-link"
              href={item.website}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              aria-label={`Visit ${item.institution} official website (opens in new tab)`}
            >
              <span>Visit Institution</span>
              <MdArrowOutward aria-hidden="true" />
            </a>
          </footer>
        )}
      </div>
    </article>
  );
};

export default EducationCard;

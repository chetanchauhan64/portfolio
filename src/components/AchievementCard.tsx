import { useState } from "react";
import { FaTrophy } from "react-icons/fa6";
import { LuAward, LuCalendar } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import { AchievementItem } from "../data/credentials";

interface AchievementCardProps {
  item: AchievementItem;
}

const AchievementCard = ({ item }: AchievementCardProps) => {
  const [logoError, setLogoError] = useState(false);
  const showLogo = Boolean(item.logo) && !logoError;

  return (
    <article className="credential-card">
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
                <LuAward aria-hidden="true" />
                <span>{item.fallbackMonogram}</span>
              </span>
            )}
          </div>

          <div className="credential-heading-group">
            <h4>{item.title}</h4>
            <p className="credential-org">{item.organization}</p>
            <p className="credential-project-name">Project: {item.project}</p>
          </div>
        </div>

        <div className="credential-meta">
          <span className="credential-achievement-badge">
            <FaTrophy aria-hidden="true" />
            <span>{item.badge}</span>
          </span>
          <span className="credential-duration">
            <LuCalendar aria-hidden="true" />
            <span>{item.date}</span>
          </span>
        </div>
      </header>

      <p className="credential-desc">{item.description}</p>

      {item.technologies.length > 0 && (
        <div className="credential-tags" aria-label="Relevant technologies">
          {item.technologies.map((tech) => (
            <span className="credential-tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>
      )}

      {(item.projectUrl || item.verificationUrl) && (
        <footer className="credential-actions">
          {item.projectUrl && (
            <a
              className="credential-link credential-link--primary"
              href={item.projectUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              aria-label={`View ${item.project} live project (opens in new tab)`}
            >
              <span>View Project</span>
              <MdArrowOutward aria-hidden="true" />
            </a>
          )}
          {item.verificationUrl && (
            <a
              className="credential-link"
              href={item.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              aria-label={`Verify ${item.title} (opens in new tab)`}
            >
              <span>Verify Achievement</span>
              <MdArrowOutward aria-hidden="true" />
            </a>
          )}
        </footer>
      )}
    </article>
  );
};

export default AchievementCard;

import { useState } from "react";
import { LuBadgeCheck } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import { CertificationItem } from "../data/credentials";

interface CertificationCardProps {
  item: CertificationItem;
}

const CertificationCard = ({ item }: CertificationCardProps) => {
  const [logoError, setLogoError] = useState(false);
  const showLogo = Boolean(item.logo) && !logoError;

  return (
    <article className="credential-card credential-card--compact">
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
                <LuBadgeCheck aria-hidden="true" />
                <span>{item.fallbackMonogram}</span>
              </span>
            )}
          </div>

          <div className="credential-heading-group">
            <h4>{item.title}</h4>
            <p className="credential-org">{item.issuer}</p>
          </div>
        </div>

        <div className="credential-meta">
          <span className="credential-pill">{item.category}</span>
          {item.issueDate && (
            <span className="credential-duration">{item.issueDate}</span>
          )}
        </div>
      </header>

      <p className="credential-desc">{item.description}</p>

      {(item.certificateAsset || item.credentialUrl || item.issuerWebsite) && (
        <footer className="credential-actions">
          {item.certificateAsset && (
            <a
              className="credential-link credential-link--primary"
              href={item.certificateAsset}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              aria-label={`View ${item.title} certificate (opens in new tab)`}
            >
              <span>View Certificate</span>
              <MdArrowOutward aria-hidden="true" />
            </a>
          )}
          {item.credentialUrl && (
            <a
              className="credential-link"
              href={item.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              aria-label={`Verify ${item.title} credential (opens in new tab)`}
            >
              <span>Verify Credential</span>
              <MdArrowOutward aria-hidden="true" />
            </a>
          )}
          {item.issuerWebsite && (
            <a
              className="credential-link"
              href={item.issuerWebsite}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              aria-label={`Visit ${item.issuer} official website (opens in new tab)`}
            >
              <span>Visit Issuer</span>
              <MdArrowOutward aria-hidden="true" />
            </a>
          )}
        </footer>
      )}
    </article>
  );
};

export default CertificationCard;

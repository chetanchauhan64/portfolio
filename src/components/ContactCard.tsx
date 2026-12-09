import { useEffect, useRef, useState } from "react";
import { FaLinkedinIn } from "react-icons/fa6";
import { LuCheck, LuCopy, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import { contactConfig, socialProfiles } from "../data/contact";

const ContactCards = () => {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(contactConfig.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    timerRef.current = setTimeout(() => {
      setCopyState("idle");
    }, 2500);
  };

  const linkedInProfile = socialProfiles.find((s) => s.id === "linkedin");

  return (
    <div className="contact-cards-grid">
      {/* Email Card */}
      <div className="contact-info-card contact-info-card--interactive">
        <div className="contact-card-icon" aria-hidden="true">
          <LuMail />
        </div>
        <div className="contact-card-body">
          <span className="contact-card-label">Email</span>
          <div className="contact-email-row">
            <a
              href={`mailto:${contactConfig.email}`}
              className="contact-card-value-link"
              data-cursor="disable"
            >
              {contactConfig.email}
            </a>
            <button
              type="button"
              className="contact-copy-btn"
              onClick={handleCopyEmail}
              data-cursor="disable"
              aria-label="Copy email address to clipboard"
              title="Copy email address"
            >
              {copyState === "copied" ? (
                <LuCheck aria-hidden="true" />
              ) : (
                <LuCopy aria-hidden="true" />
              )}
              <span>{copyState === "copied" ? "Copied" : "Copy"}</span>
            </button>
          </div>
          {copyState === "error" && (
            <span className="contact-copy-status" role="status" aria-live="polite">
              Copy unavailable — please select the email address manually.
            </span>
          )}
          {copyState === "copied" && (
            <span className="contact-copy-status sr-only" role="status" aria-live="polite">
              Email address copied to clipboard.
            </span>
          )}
        </div>
      </div>

      {/* Optional Phone Card (controlled by contactConfig.showPhone) */}
      {contactConfig.showPhone && (
        <div className="contact-info-card contact-info-card--interactive">
          <div className="contact-card-icon" aria-hidden="true">
            <LuPhone />
          </div>
          <div className="contact-card-body">
            <span className="contact-card-label">Phone</span>
            <a
              href={`tel:${contactConfig.phone.replace(/\s+/g, "")}`}
              className="contact-card-value-link"
              data-cursor="disable"
            >
              {contactConfig.phone}
            </a>
          </div>
        </div>
      )}

      {/* LinkedIn Card */}
      {linkedInProfile && linkedInProfile.enabled && (
        <div className="contact-info-card contact-info-card--interactive">
          <div className="contact-card-icon" aria-hidden="true">
            <FaLinkedinIn />
          </div>
          <div className="contact-card-body">
            <span className="contact-card-label">Professional Network</span>
            <a
              href={linkedInProfile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-card-value-link"
              data-cursor="disable"
              aria-label={linkedInProfile.ariaLabel}
            >
              <span>Connect on LinkedIn</span>
              <MdArrowOutward aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Location Card (strictly non-interactive) */}
      <div className="contact-info-card">
        <div className="contact-card-icon" aria-hidden="true">
          <LuMapPin />
        </div>
        <div className="contact-card-body">
          <span className="contact-card-label">Location</span>
          <address className="contact-card-value-static">
            {contactConfig.location}
          </address>
        </div>
      </div>
    </div>
  );
};

export default ContactCards;

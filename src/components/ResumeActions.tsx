import { LuDownload, LuEye } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import { resumeConfig } from "../data/resume";
import "./styles/ResumeActions.css";

interface ResumeActionsProps {
  variant: "hero" | "footer";
}

const ResumeActions = ({ variant }: ResumeActionsProps) => {
  return (
    <div className={`resume-actions resume-actions--${variant}`}>
      <a
        className={
          variant === "footer"
            ? "resume-btn resume-btn--primary"
            : "resume-btn resume-btn--outline-accent"
        }
        href={resumeConfig.resumeUrl}
        download={resumeConfig.resumeFilename}
        data-cursor="disable"
        aria-label={resumeConfig.downloadAriaLabel}
      >
        <LuDownload className="resume-btn-icon resume-btn-icon--download" aria-hidden="true" />
        <span>{resumeConfig.downloadLabel}</span>
      </a>

      <a
        className="resume-btn resume-btn--secondary"
        href={resumeConfig.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="disable"
        aria-label={resumeConfig.viewAriaLabel}
      >
        <LuEye className="resume-btn-icon" aria-hidden="true" />
        <span>{resumeConfig.viewLabel}</span>
        <MdArrowOutward className="resume-btn-icon resume-btn-icon--arrow" aria-hidden="true" />
      </a>
    </div>
  );
};

export default ResumeActions;

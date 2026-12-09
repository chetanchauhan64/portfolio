const rawBase = import.meta.env.BASE_URL || "/";
const baseUrl = rawBase.endsWith("/") ? rawBase : `${rawBase}/`;

export const resumeConfig = {
  resumeUrl: `${baseUrl}resume/Chetan_Chauhan_Resume.pdf`,
  resumeFilename: "Chetan_Chauhan_Resume.pdf",
  viewLabel: "View Resume",
  downloadLabel: "Download Resume",
  viewAriaLabel: "View Chetan Chauhan resume PDF in a new browser tab",
  downloadAriaLabel:
    "Download Chetan Chauhan resume PDF (Chetan_Chauhan_Resume.pdf)",
} as const;

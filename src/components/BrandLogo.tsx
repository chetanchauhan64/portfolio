interface BrandLogoProps {
  className?: string;
  variant?: "duotone" | "monochrome";
}

const BrandLogo = ({ className = "", variant = "duotone" }: BrandLogoProps) => {
  const isMonochrome = variant === "monochrome";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={`cc-brand-logo ${className}`.trim()}
    >
      <path
        className="cc-logo-primary"
        d="M40.5 11H20A9.5 9.5 0 0 0 10.5 20.5V31.5A9.5 9.5 0 0 0 20 41H21"
        stroke={isMonochrome ? "currentColor" : "#f5f3fa"}
        strokeWidth="6.4"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      <path
        className="cc-logo-primary"
        d="M32 41H40.5"
        stroke={isMonochrome ? "currentColor" : "#f5f3fa"}
        strokeWidth="6.4"
        strokeLinecap="butt"
      />
      <path
        className="cc-logo-accent"
        d="M56.5 23H36A9.5 9.5 0 0 0 26.5 32.5V43.5A9.5 9.5 0 0 0 36 53H56.5"
        stroke={isMonochrome ? "currentColor" : "var(--accentColor)"}
        strokeWidth="6.4"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export default BrandLogo;

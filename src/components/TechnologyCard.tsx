import { Technology } from "../data/skills";

interface TechnologyCardProps {
  technology: Technology;
}

const TechnologyCard = ({ technology }: TechnologyCardProps) => {
  const Icon = technology.icon;

  return (
    <li
      className={`skill-card${
        technology.featured ? " skill-card--featured" : ""
      }`}
    >
      <span className="skill-card-icon" aria-hidden="true">
        <Icon />
      </span>
      <span className="skill-card-text">
        <span className="skill-card-name">{technology.name}</span>
        {technology.optionalDescription && (
          <span className="skill-card-meta">
            {technology.optionalDescription}
          </span>
        )}
      </span>
    </li>
  );
};

export default TechnologyCard;

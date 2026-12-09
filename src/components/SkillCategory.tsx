import { TechnologyCategory } from "../data/skills";
import TechnologyCard from "./TechnologyCard";

interface SkillCategoryProps {
  category: TechnologyCategory;
  index: number;
}

const SECONDARY_CATEGORY_IDS = new Set([
  "blockchain-web3",
  "ecommerce-platform",
]);

const SkillCategory = ({ category, index }: SkillCategoryProps) => {
  const CategoryIcon = category.icon;
  const isSecondary = SECONDARY_CATEGORY_IDS.has(category.id);

  return (
    <article
      className={`skill-category${
        isSecondary ? " skill-category--secondary" : ""
      }`}
      style={{ "--category-index": index } as React.CSSProperties}
    >
      <header className="skill-category-header">
        <div className="skill-category-title-wrap">
          <span className="skill-category-icon" aria-hidden="true">
            <CategoryIcon />
          </span>
          <h3>{category.title}</h3>
        </div>
        {category.badge && (
          <span className="skill-category-badge">{category.badge}</span>
        )}
      </header>

      <ul className="skill-grid">
        {category.technologies.map((tech) => (
          <TechnologyCard key={tech.id} technology={tech} />
        ))}
      </ul>
    </article>
  );
};

export default SkillCategory;

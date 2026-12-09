import { WhyHireMeItem } from "../data/whyHireMe";

interface WhyHireMeCardProps {
  item: WhyHireMeItem;
}

const WhyHireMeCard = ({ item }: WhyHireMeCardProps) => {
  const Icon = item.icon;

  return (
    <article className="whyhire-card">
      <div className="whyhire-icon-box" aria-hidden="true">
        <Icon className="whyhire-icon" />
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
    </article>
  );
};

export default WhyHireMeCard;

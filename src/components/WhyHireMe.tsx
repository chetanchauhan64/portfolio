import WhyHireMeCard from "./WhyHireMeCard";
import { whyHireMeHeader, whyHireMeItems } from "../data/whyHireMe";
import "./styles/WhyHireMe.css";

const WhyHireMe = () => {
  return (
    <section
      className="whyhire-section section-container"
      id="whyhire"
      aria-labelledby="whyhire-heading"
    >
      <div className="whyhire-container">
        <div className="whyhire-header">
          <h2 id="whyhire-heading">
            {whyHireMeHeader.headingPrefix}{" "}
            <span>{whyHireMeHeader.headingAccent}</span>
          </h2>
          <p className="whyhire-sub">{whyHireMeHeader.description}</p>
        </div>

        <div className="whyhire-grid">
          {whyHireMeItems.map((item) => (
            <WhyHireMeCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyHireMe;

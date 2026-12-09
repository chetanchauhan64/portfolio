import "./styles/Career.css";

const Career = () => {
  return (
    <section
      className="career-section section-container"
      aria-labelledby="education-heading"
    >
      <div className="career-container">
        <h2 id="education-heading">
          Education <span>&amp;</span>
          <br />
          foundations
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech – Computer Science</h4>
                <h5>University</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently pursuing B.Tech in Computer Science, building a strong
              foundation in data structures, algorithms, system design, and
              modern web development. Actively working on open-source and
              personal projects to deepen practical skills.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Career;

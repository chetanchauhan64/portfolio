import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br />
          experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Blockchain Developer</h4>
                <h5>Nervos Network – Builder Track</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Studied the Nervos CKB Cell Model and CKB-VM architecture.
              Implemented RISC-V lock scripts and worked with ckb-cli for
              transaction building. Explored blockchain transaction validation,
              scripting, and on-chain storage using CKBFS.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full Stack Developer</h4>
                <h5>Personal Projects</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Built full-stack applications including a DAO governance platform
              and a Fiverr-style freelance marketplace. Gained hands-on
              experience with React, Next.js, Node.js, PostgreSQL, and REST API
              design using JWT authentication.
            </p>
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
    </div>
  );
};

export default Career;

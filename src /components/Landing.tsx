import { PropsWithChildren } from "react";
import "./styles/Landing.css";
import "./styles/LandingCTA.css";

const Landing = ({ children }: PropsWithChildren) => {
  const handleScrollToWork = () => {
    const workEl = document.getElementById("work");
    if (workEl) workEl.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hi, I'm</h2>
            <h1>
              CHETAN
              <br />
              <span>CHAUHAN</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>Full Stack Developer &</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Blockchain</div>
              <div className="landing-h2-2">Enthusiast</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Blockchain</div>
              <div className="landing-h2-info-1">Enthusiast</div>
            </h2>
            <p className="landing-desc">
              I build scalable web applications and decentralized systems using
              modern technologies like React, Next.js, and Web3.
            </p>
            <div className="landing-cta">
              <button
                className="cta-primary"
                onClick={handleScrollToWork}
                data-cursor="disable"
              >
                View Projects
              </button>
              <a
                className="cta-secondary"
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                Download Resume ↗
              </a>
            </div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;

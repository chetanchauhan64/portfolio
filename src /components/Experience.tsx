import "./styles/Experience.css";

const experiences = [
  {
    role: "Blockchain Developer",
    org: "Nervos Network – Builder Track",
    year: "2024",
    points: [
      "Studied the CKB Cell Model and CKB-VM architecture for on-chain data management",
      "Implemented RISC-V lock scripts for transaction-level security",
      "Worked with ckb-cli for building and submitting CKB transactions",
      "Explored blockchain transaction validation, witness encoding, and script scripting",
      "Built ChainPress: a decentralized publishing platform with CKBFS on-chain storage",
    ],
  },
  {
    role: "Full Stack Developer",
    org: "Self-Initiated Projects",
    year: "2023 – Present",
    points: [
      "Built DAO Town — a Web3 governance platform with wallet integration and proposal voting",
      "Developed a Fiverr-style marketplace with buyer/seller dashboards and JWT auth",
      "Designed and deployed REST APIs using Node.js, Express.js, and PostgreSQL",
      "Integrated Vercel Analytics and managed deployments on Vercel and AWS",
    ],
  },
];

const Experience = () => {
  return (
    <div className="experience-section section-container" id="experience">
      <div className="experience-container">
        <h2>
          My <span>Experience</span>
        </h2>
        <div className="experience-list">
          {experiences.map((exp, i) => (
            <div className="experience-card" key={i}>
              <div className="experience-header">
                <div>
                  <h3>{exp.role}</h3>
                  <h4>{exp.org}</h4>
                </div>
                <span className="experience-year">{exp.year}</span>
              </div>
              <ul className="experience-points">
                {exp.points.map((pt, j) => (
                  <li key={j}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;

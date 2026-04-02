import "./styles/WhyHireMe.css";

const reasons = [
  {
    icon: "🧩",
    title: "Full-Stack Foundation",
    desc: "Strong grasp of both frontend and backend — React, Next.js, Node.js, PostgreSQL, MongoDB.",
  },
  {
    icon: "🔗",
    title: "Blockchain Experience",
    desc: "Hands-on with Nervos CKB, Solidity, ethers.js, IPFS, and CKBFS — not just theory.",
  },
  {
    icon: "🚀",
    title: "Ships Real Projects",
    desc: "Built and deployed production-quality apps: a DAO platform, a freelance marketplace, and a decentralized blog.",
  },
  {
    icon: "📈",
    title: "Fast Learner",
    desc: "Picked up Nervos CKB's Cell Model, RISC-V scripting, and CKBFS from scratch during a builder program.",
  },
  {
    icon: "🛠️",
    title: "Problem-Solver",
    desc: "Approaches every feature with a clear problem → solution → impact mindset.",
  },
  {
    icon: "🤝",
    title: "Team-Ready",
    desc: "Familiar with Git workflows, code reviews, clean API design, and readable, maintainable code.",
  },
];

const WhyHireMe = () => {
  return (
    <div className="whyhire-section section-container" id="whyhire">
      <div className="whyhire-container">
        <h2>
          Why <span>Hire Me</span>
        </h2>
        <p className="whyhire-sub">
          I don't just write code — I build solutions with a clear focus on
          quality, scalability, and real-world impact.
        </p>
        <div className="whyhire-grid">
          {reasons.map((r, i) => (
            <div className="whyhire-card" key={i}>
              <span className="whyhire-icon">{r.icon}</span>
              <h4>{r.title}</h4>
              <p>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyHireMe;

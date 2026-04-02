import "./styles/Achievements.css";

const achievements = [
  {
    icon: "🏗️",
    text: "Built multiple full-stack projects — DAO governance platform and Fiverr-style marketplace",
  },
  {
    icon: "⛓️",
    text: "Hands-on experience with Blockchain development on Nervos CKB (Builder Track)",
  },
  {
    icon: "📜",
    text: "Experience writing Solidity smart contracts and working with decentralized storage (IPFS, CKBFS)",
  },
  {
    icon: "☁️",
    text: "Familiar with cloud deployment workflows using Vercel and AWS",
  },
  {
    icon: "🔐",
    text: "Strong understanding of REST APIs, JWT authentication, and secure backend architecture",
  },
  {
    icon: "⚡",
    text: "Built real-world DApps with wallet integration, on-chain voting, and data integrity verification",
  },
];

const Achievements = () => {
  return (
    <div className="achievements-section section-container" id="achievements">
      <div className="achievements-container">
        <h2>
          Key <span>Achievements</span>
        </h2>
        <div className="achievements-grid">
          {achievements.map((item, i) => (
            <div className="achievement-card" key={i}>
              <span className="achievement-icon">{item.icon}</span>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Achievements;

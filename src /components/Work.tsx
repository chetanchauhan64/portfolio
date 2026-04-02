import "./styles/Work.css";
import WorkImage from "./WorkImage";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Project {
  number: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  tech: string[];
  highlights: string[];
  image: string;
  link?: string;
}

const projects: Project[] = [
  {
    number: "01",
    title: "DAO Town",
    category: "Blockchain · Web3",
    problem: "Managing DAOs is complex for non-technical users.",
    solution:
      "Built a decentralized platform to simplify DAO creation and governance, making on-chain voting accessible to everyone.",
    tech: ["React", "Next.js", "Solidity", "ethers.js", "IPFS"],
    highlights: [
      "Wallet integration (MetaMask)",
      "Proposal & voting system",
      "Decentralized storage via IPFS",
    ],
    image: "/images/placeholder.webp",
    link: "https://github.com",
  },
  {
    number: "02",
    title: "Fiverr Clone",
    category: "Full Stack · Marketplace",
    problem: "Freelancers need secure platforms with role-based systems.",
    solution:
      "Developed a full-stack freelance marketplace with buyer/seller dashboards and a secure order workflow.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "JWT"],
    highlights: [
      "Buyer & Seller dashboards",
      "Secure JWT authentication",
      "Order & payment workflow",
    ],
    image: "/images/placeholder.webp",
    link: "https://github.com",
  },
  {
    number: "03",
    title: "ChainPress",
    category: "Blockchain · Publishing",
    problem:
      "Blog content on centralized platforms is prone to censorship and tampering.",
    solution:
      "Built a decentralized publishing platform using Nervos CKB and CKBFS for immutable on-chain content storage.",
    tech: ["Next.js", "TypeScript", "Nervos CKB", "CKBFS", "IPFS"],
    highlights: [
      "On-chain content storage",
      "Adler32 integrity verification",
      "DAO-based content ranking",
    ],
    image: "/images/placeholder.webp",
    link: "https://github.com",
  },
];

const Work = () => {
  useEffect(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      if (!box.length) return;
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX =
        rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project) => (
            <div className="work-box" key={project.number}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.number}</h3>
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <div className="work-problem">
                  <span className="work-label">Problem</span>
                  <p>{project.problem}</p>
                </div>
                <div className="work-problem">
                  <span className="work-label">Solution</span>
                  <p>{project.solution}</p>
                </div>
                <div className="work-tech-wrap">
                  {project.tech.map((t) => (
                    <span className="work-badge" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                <ul className="work-highlights">
                  {project.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
              <WorkImage
                image={project.image}
                alt={project.title}
                link={project.link}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;

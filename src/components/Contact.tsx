import { LuMail } from "react-icons/lu";
import { MdArrowOutward } from "react-icons/md";
import { contactConfig } from "../data/contact";
import ContactCards from "./ContactCard";
import ContactForm from "./ContactForm";
import Footer from "./Footer";
import ResumeActions from "./ResumeActions";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <section
      className="contact-section section-container"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="contact-container">
        <header className="contact-hero-header">
          <span className="contact-eyebrow">{contactConfig.sectionLabel}</span>
          <h2 id="contact-heading">{contactConfig.heading}</h2>
          <p className="contact-description">{contactConfig.description}</p>

          <div className="contact-cta-row">
            <a
              href={`mailto:${contactConfig.email}`}
              className="contact-primary-cta"
              data-cursor="disable"
              aria-label={`${contactConfig.primaryCtaLabel} via email (${contactConfig.email})`}
            >
              <LuMail aria-hidden="true" />
              <span>{contactConfig.primaryCtaLabel}</span>
              <MdArrowOutward aria-hidden="true" />
            </a>
            <ResumeActions variant="footer" />
          </div>
        </header>

        <div className="contact-content-grid">
          <ContactCards />
          <ContactForm />
        </div>

        <Footer />
      </div>
    </section>
  );
};

export default Contact;

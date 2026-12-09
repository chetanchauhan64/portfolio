import { FormEvent, useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import { LuMail } from "react-icons/lu";
import { contactConfig } from "../data/contact";

const SUBJECT_OPTIONS = [
  "Job Opportunity",
  "Internship Opportunity",
  "Project Collaboration",
  "Freelance Inquiry",
  "General Inquiry",
] as const;

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string>(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [openedMailClient, setOpenedMailClient] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!name.trim()) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (message.trim().length < 10) {
      nextErrors.message = "Please enter a brief message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setOpenedMailClient(false);
      return;
    }

    const encodedSubject = encodeURIComponent(
      `[Portfolio] ${subject} — ${name.trim()}`
    );
    const encodedBody = encodeURIComponent(
      `Name: ${name.trim()}\nReply Email: ${email.trim()}\nSubject: ${subject}\n\n${message.trim()}`
    );

    const mailtoUrl = `mailto:${contactConfig.email}?subject=${encodedSubject}&body=${encodedBody}`;
    setOpenedMailClient(true);
    window.location.href = mailtoUrl;
  };

  return (
    <form
      className="contact-form-card"
      onSubmit={handleSubmit}
      noValidate
      aria-label="Compose an email message"
    >
      <div className="contact-form-header">
        <h3>Compose a Message</h3>
        <p>
          Fill out the details below to launch your default email app with a
          pre-filled draft.
        </p>
      </div>

      <div className="contact-form-row">
        <div className="contact-field">
          <label htmlFor="contact-name">Full Name</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            required
          />
          {errors.name && (
            <span id="contact-name-error" className="contact-field-error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="contact-field">
          <label htmlFor="contact-email">Email Address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            required
          />
          {errors.email && (
            <span id="contact-email-error" className="contact-field-error" role="alert">
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="contact-field">
        <label htmlFor="contact-subject">Subject</label>
        <select
          id="contact-subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        >
          {SUBJECT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="contact-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Tell me about the role, project, or collaboration..."
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) {
              setErrors((prev) => ({ ...prev, message: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          required
        />
        {errors.message && (
          <span id="contact-message-error" className="contact-field-error" role="alert">
            {errors.message}
          </span>
        )}
      </div>

      <div className="contact-form-footer">
        <button
          type="submit"
          className="contact-submit-btn"
          data-cursor="disable"
        >
          <LuMail aria-hidden="true" />
          <span>Open Email App</span>
          <MdArrowOutward aria-hidden="true" />
        </button>

        <p className="contact-form-note">
          Your email client will open to complete and send the message. Direct
          email fallback:{" "}
          <a href={`mailto:${contactConfig.email}`} data-cursor="disable">
            {contactConfig.email}
          </a>
          .
        </p>

        {openedMailClient && (
          <p className="contact-form-status" role="status" aria-live="polite">
            Launching your email client with the prepared message draft. If it
            does not open automatically, email{" "}
            <a href={`mailto:${contactConfig.email}`}>{contactConfig.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
};

export default ContactForm;

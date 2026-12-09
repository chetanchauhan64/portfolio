import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import { useRef, useState, type FormEvent } from "react";
import { LuSend } from "react-icons/lu";
import { contactConfig } from "../data/contact";

const SUBJECT_OPTIONS = [
  "Job Opportunity",
  "Freelance Project",
  "Project Collaboration",
  "Professional Networking",
  "General Enquiry",
  "Other",
] as const;

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionStatus = "idle" | "sending" | "success" | "error" | "throttled";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const emailServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
const emailTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
const emailPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
const SUBMISSION_INTERVAL = 10_000;

const ContactForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState<string>(SUBJECT_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const isSubmitting = useRef(false);
  const isSending = status === "sending";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting.current) return;

    // This field is left empty by visitors and is never sent to EmailJS.
    const website = new FormData(event.currentTarget).get("website");
    if (typeof website === "string" && website.trim()) return;

    const fields = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };
    const validationErrors: FormErrors = {};
    if (!fields.name) {
      validationErrors.name = "Please enter your full name.";
    }
    if (!fields.email) {
      validationErrors.email = "Please enter your email address.";
    } else if (!EMAIL_REGEX.test(fields.email)) {
      validationErrors.email = "Please enter a valid email address.";
    }
    if (!SUBJECT_OPTIONS.some((option) => option === fields.subject)) {
      validationErrors.subject = "Please select a subject.";
    }
    if (fields.message.length < 10) {
      validationErrors.message =
        "Please enter a brief message (at least 10 characters).";
    }
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("idle");
      return;
    }

    if (!emailServiceId || !emailTemplateId || !emailPublicKey) {
      setStatus("error");
      return;
    }

    isSubmitting.current = true;
    setStatus("sending");

    try {
      // The template keeps To Email fixed and uses {{email}} for Reply-To.
      await emailjs.send(emailServiceId, emailTemplateId, fields, {
        publicKey: emailPublicKey,
        limitRate: { id: "portfolio-contact-form", throttle: SUBMISSION_INTERVAL },
      });
      setName("");
      setEmail("");
      setSubject(SUBJECT_OPTIONS[0]);
      setMessage("");
      setStatus("success");
    } catch (error) {
      setStatus(
        error instanceof EmailJSResponseStatus && error.status === 429
          ? "throttled"
          : "error"
      );
    } finally {
      isSubmitting.current = false;
    }
  };

  return (
    <form
      className="contact-form-card"
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="contact-form-heading"
    >
      <div className="contact-form-header">
        <h3 id="contact-form-heading">Let's Connect</h3>
        <p>
          Have a job opportunity, project idea, or collaboration in mind? I'd
          love to hear from you.
        </p>
      </div>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="contact-website">Leave this field empty</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          autoComplete="off"
          tabIndex={-1}
        />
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
            readOnly={isSending}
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
            readOnly={isSending}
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
          onChange={(e) => {
            setSubject(e.target.value);
            if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
          }}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "contact-subject-error" : undefined}
          disabled={isSending}
          required
        >
          {SUBJECT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.subject && (
          <span id="contact-subject-error" className="contact-field-error" role="alert">
            {errors.subject}
          </span>
        )}
      </div>

      <div className="contact-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          placeholder="Tell me about the role, project, or collaboration..."
          value={message}
          readOnly={isSending}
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
          disabled={isSending}
        >
          <LuSend aria-hidden="true" />
          <span className="contact-submit-label">
            <span aria-hidden={isSending}>Send Message</span>
            <span aria-hidden={!isSending}>Sending...</span>
          </span>
        </button>

        <div>
          <div className="contact-form-feedback" role="status" aria-atomic="true">
            <p
              className="contact-form-note"
              aria-hidden={status !== "idle" && !isSending}
            >
              Your message will be delivered directly to my inbox.
            </p>
            <p className="contact-form-status" aria-hidden={status !== "success"}>
              <strong>Message Sent Successfully!</strong>{" "}
              Thank you for reaching out. I'll get back to you as soon as possible.
            </p>
            <p
              className="contact-form-status contact-form-error"
              aria-hidden={status !== "error"}
            >
              Unable to send your message. Please try again or contact me
              directly via email.
            </p>
            <p
              className="contact-form-status contact-form-error"
              aria-hidden={status !== "throttled"}
            >
              Please wait a few seconds before sending another message.
            </p>
          </div>
          <p className="contact-form-note">
            Direct email{" "}
            <a href={`mailto:${contactConfig.email}`} data-cursor="disable">
              {contactConfig.email}
            </a>
            .
          </p>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;

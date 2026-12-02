import React, { useId, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { GoldSeal, Microtext } from "./PrintMarks";
import "../styles/AuditForm.css";

const SERVICE_OPTIONS = [
  { value: "social-media", label: "Social Media Management" },
  { value: "branding-design", label: "Branding & Design" },
  { value: "paid-advertising", label: "Paid Advertising" },
  { value: "photo-video", label: "Photo & Video Production" },
  { value: "marketing-strategy", label: "Marketing Strategy" },
  { value: "marketing-consulting", label: "Marketing Consulting" },
  { value: "general", label: "General Inquiry" },
];

interface AuditFormProps {
  variant?: "compact" | "full";
  title?: string;
  description?: string;
  serial?: string;
  initialService?: string;
  headingLevel?: "h2" | "h3";
}

const empty = {
  name: "",
  email: "",
  businessName: "",
  position: "",
  contactNumber: "",
  preferredContact: "email",
  subject: "",
  message: "",
  consent: false,
};

const AuditForm: React.FC<AuditFormProps> = ({
  variant = "compact",
  title = "Free 1-Hour Marketing Audit",
  description = "Fill out the form below and we'll get back to you within 24 hours.",
  serial = "V-0001",
  initialService = "",
  headingLevel = "h2",
}) => {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const [form, setForm] = useState({ ...empty, subject: initialService });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const full = variant === "full";
  const Heading = headingLevel;

  const set = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    const serviceLabel =
      SERVICE_OPTIONS.find((o) => o.value === form.subject)?.label ?? "Free 1-Hour Marketing Audit";

    // The mail handler reads name, email, subject and message only,
    // so the optional details travel inside the message.
    const details = [
      form.businessName && `Business: ${form.businessName}`,
      form.position && `Position: ${form.position}`,
      form.contactNumber && `Contact number: ${form.contactNumber}`,
      full && `Preferred contact: ${form.preferredContact}`,
    ].filter(Boolean);

    const message = [form.message, details.length ? "\n" + details.join("\n") : ""]
      .join("")
      .replace(/\n/g, "<br>");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, subject: serviceLabel, message }),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm({ ...empty, subject: initialService });
    } catch {
      setStatus("error");
    }
  };

  const reserved = status === "success";

  return (
    <div className={`voucher voucher--${variant} ${reserved ? "is-reserved" : ""}`}>
      <Microtext className="voucher__micro voucher__micro--top" text={`Axis Marketing Solutions · Free audit · ${serial}`} />
      <div className="voucher__head">
        <Heading className="voucher__title">{title}</Heading>
        <span className="serial">Nº {serial}</span>
      </div>
      <p className="voucher__desc">{description}</p>

      {reserved ? (
        <div className="voucher__done" role="status">
          <span className="voucher__stamp" aria-hidden="true">
            Reserved
          </span>
          <p>
            <strong>Your audit is reserved.</strong> We'll be in touch soon, at
            the email you gave us.
          </p>
          <button type="button" className="link-arrow" onClick={() => setStatus("idle")}>
            Send another request
          </button>
        </div>
      ) : (
        <form className="voucher__form" onSubmit={submit}>
          <div className="voucher__row">
            <div className="field">
              <label htmlFor={id("name")}>Full name</label>
              <input id={id("name")} name="name" value={form.name} onChange={set} required autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor={id("email")}>Email</label>
              <input
                id={id("email")}
                name="email"
                type="email"
                value={form.email}
                onChange={set}
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className={full ? "voucher__row" : ""}>
            <div className="field">
              <label htmlFor={id("biz")}>
                Business name <span className="field__opt">optional</span>
              </label>
              <input
                id={id("biz")}
                name="businessName"
                value={form.businessName}
                onChange={set}
                autoComplete="organization"
              />
            </div>
            {full && (
              <div className="field">
                <label htmlFor={id("pos")}>
                  Position / role <span className="field__opt">optional</span>
                </label>
                <input
                  id={id("pos")}
                  name="position"
                  value={form.position}
                  onChange={set}
                  autoComplete="organization-title"
                />
              </div>
            )}
          </div>

          {full && (
            <>
              <div className="voucher__row">
                <div className="field">
                  <label htmlFor={id("tel")}>
                    Contact number <span className="field__opt">optional</span>
                  </label>
                  <input
                    id={id("tel")}
                    name="contactNumber"
                    type="tel"
                    value={form.contactNumber}
                    onChange={set}
                    placeholder="+63 9XX XXX XXXX"
                    autoComplete="tel"
                  />
                </div>
                <div className="field">
                  <label htmlFor={id("pref")}>Preferred contact</label>
                  <select id={id("pref")} name="preferredContact" value={form.preferredContact} onChange={set}>
                    <option value="email">Email</option>
                    <option value="phone">Phone call</option>
                    <option value="sms">SMS / Text</option>
                    <option value="whatsapp">WhatsApp</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label htmlFor={id("svc")}>Service interest</label>
                <select id={id("svc")} name="subject" value={form.subject} onChange={set} required>
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div className="field">
            <label htmlFor={id("msg")}>What should we look at?</label>
            <textarea
              id={id("msg")}
              name="message"
              rows={full ? 4 : 2}
              value={form.message}
              onChange={set}
              required
              placeholder="Your brand, your pages, what isn't working yet"
            />
          </div>

          <label className="consent">
            <input type="checkbox" name="consent" checked={form.consent} onChange={set} required />
            <span className="consent__box" aria-hidden="true">
              <Check size={13} strokeWidth={3} />
            </span>
            <span>
              I agree to be contacted by Axis Marketing Solutions for this promo
              and future updates.
            </span>
          </label>

          <button type="submit" className="btn btn--ink voucher__submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Book my free audit"}
            {status !== "sending" && <ArrowRight size={18} />}
          </button>

          {status === "error" && (
            <p className="voucher__error" role="alert">
              We couldn't send that. Check your connection and try again, or email{" "}
              <a href="mailto:axismarketing@astragroupph.com">axismarketing@astragroupph.com</a>.
            </p>
          )}
        </form>
      )}
      <GoldSeal className="voucher__seal" />
      <Microtext className="voucher__micro voucher__micro--bottom" text={`Strategy · Creativity · Execution · Results · ${serial}`} />
    </div>
  );
};

export default AuditForm;

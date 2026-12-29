"use client";

import { useState } from "react";
import { Icon } from "./icons";

const EMAIL = "info@sanmuktechnologies.com";
const services = [
  "Custom Software Development",
  "Web Application Development",
  "ERP & Business Solutions",
  "Enterprise Solutions",
  "Other / Not sure yet",
];

/**
 * Enquiry form for a static-export site.
 * Composes a structured email via mailto: — no server required.
 * Swap `handleSubmit` for a fetch() to a form endpoint (e.g. Formspree,
 * Cloudflare Pages Functions, or a Node.js API) when a backend is added.
 */
export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    service: services[0],
    message: "",
  });
  const [sent, setSent] = useState(false);

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website enquiry — ${form.service} — ${form.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Company: ${form.company || "—"}`,
        `Email: ${form.email}`,
        `Phone: ${form.phone || "—"}`,
        `Interested in: ${form.service}`,
        "",
        "Message:",
        form.message,
      ].join("\n")
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const input =
    "w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/60 outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20";

  if (sent) {
    return (
      <div className="card flex h-full min-h-[380px] flex-col items-center justify-center p-8 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-[#E4F3EA] text-[#2F7A49]">
          <Icon name="check" className="h-7 w-7" strokeWidth={2.5} />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold text-navy">Your email draft is ready</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
          We opened your email app with the enquiry details filled in. Just press send — or reach us
          directly at{" "}
          <a href={`mailto:${EMAIL}`} className="font-semibold text-accent-dark">
            {EMAIL}
          </a>
          .
        </p>
        <button type="button" onClick={() => setSent(false)} className="btn-outline mt-6">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
      <h3 className="font-display text-xl font-bold text-navy">Tell us about your project</h3>
      <p className="mt-1.5 text-sm text-muted">
        Share a few details and we&apos;ll get back to you within one business day.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-1.5 block text-xs font-bold text-navy">
            Full name *
          </label>
          <input id="cf-name" required value={form.name} onChange={update("name")} placeholder="Your name" className={input} />
        </div>
        <div>
          <label htmlFor="cf-company" className="mb-1.5 block text-xs font-bold text-navy">
            Company
          </label>
          <input id="cf-company" value={form.company} onChange={update("company")} placeholder="Company name" className={input} />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-xs font-bold text-navy">
            Work email *
          </label>
          <input id="cf-email" type="email" required value={form.email} onChange={update("email")} placeholder="you@company.com" className={input} />
        </div>
        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block text-xs font-bold text-navy">
            Phone
          </label>
          <input id="cf-phone" type="tel" value={form.phone} onChange={update("phone")} placeholder="+91 …" className={input} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-service" className="mb-1.5 block text-xs font-bold text-navy">
            What are you looking for?
          </label>
          <select id="cf-service" value={form.service} onChange={update("service")} className={input}>
            {services.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-message" className="mb-1.5 block text-xs font-bold text-navy">
            Project details *
          </label>
          <textarea
            id="cf-message"
            required
            rows={4}
            value={form.message}
            onChange={update("message")}
            placeholder="Briefly describe your challenge, goals or the system you'd like to build…"
            className={`${input} resize-none`}
          />
        </div>
      </div>

      <button type="submit" className="btn-primary mt-6 w-full sm:w-auto">
        Send enquiry
        <Icon name="arrow-up-right" className="h-4 w-4" />
      </button>
      <p className="mt-3 text-[11px] leading-relaxed text-muted">
        Submitting opens your email client with this enquiry pre-filled — nothing is stored on this
        website.
      </p>
    </form>
  );
}

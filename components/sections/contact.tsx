import ContactForm from "../contact-form";
import { Icon } from "../icons";

const details = [
  {
    icon: "mail" as const,
    label: "Email",
    value: "info@sanmuktechnologies.com",
    href: "mailto:info@sanmuktechnologies.com",
  },
  {
    icon: "pin" as const,
    label: "Location",
    value: "India · Serving clients worldwide",
  },
  {
    icon: "clock" as const,
    label: "Business hours",
    value: "Mon – Sat · 9:00 – 18:00 IST",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-peach">
      <div className="wrap py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          {/* info */}
          <div className="reveal">
            <p className="kicker">06 — Contact us</p>
            <h2 className="h2 mt-5">
              Let&apos;s build
              <br />
              <span className="text-accent-dark">what&apos;s next.</span>
            </h2>
            <p className="lead mt-5 max-w-md">
              Whether you need a custom application, an ERP platform or a full digital
              transformation — it starts with a conversation.
            </p>

            <ul className="mt-9 space-y-5">
              {details.map((d) => (
                <li key={d.label} className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white text-accent-dark shadow-card">
                    <Icon name={d.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
                      {d.label}
                    </div>
                    {d.href ? (
                      <a href={d.href} className="mt-0.5 block text-[15px] font-semibold text-navy hover:text-accent-dark">
                        {d.value}
                      </a>
                    ) : (
                      <div className="mt-0.5 text-[15px] font-semibold text-navy">{d.value}</div>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-9 rounded-2xl border border-dashed border-accent/50 bg-accent-soft p-5">
              <div className="flex items-start gap-3">
                <Icon name="spark" className="mt-0.5 h-5 w-5 shrink-0 text-accent-dark" />
                <p className="text-sm leading-relaxed text-ink/80">
                  <strong className="font-bold text-navy">Not sure where to start?</strong> Share a
                  short description of your challenge — we&apos;ll suggest a practical way forward,
                  with no obligation.
                </p>
              </div>
            </div>
          </div>

          {/* form */}
          <div className="reveal" data-delay="1">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

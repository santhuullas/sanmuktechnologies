import Image from "next/image";
import { Icon, type IconName } from "./icons";

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Careers", href: "#contact" },
      { label: "Contact Us", href: "#contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Custom Software Development", href: "#service-custom-software" },
      { label: "Web Application Development", href: "#service-web-apps" },
      { label: "Business Process Automation", href: "#service-enterprise" },
      { label: "Application Maintenance", href: "#service-web-apps" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "ERP Solutions", href: "#service-erp" },
      { label: "Workflow Automation", href: "#service-enterprise" },
      { label: "System Integration", href: "#service-custom-software" },
      { label: "Enterprise Applications", href: "#service-enterprise" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Aerospace & Defence", href: "#industries" },
      { label: "Manufacturing", href: "#industries" },
      { label: "Engineering & Projects", href: "#industries" },
      { label: "IT & ITES", href: "#industries" },
      { label: "Healthcare", href: "#industries" },
      { label: "Education", href: "#industries" },
    ],
  },
];

const socials: { icon: IconName; label: string; href: string }[] = [
  { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com" },
  { icon: "x-social", label: "X (Twitter)", href: "https://x.com" },
  { icon: "youtube", label: "YouTube", href: "https://www.youtube.com" },
];

export default function Footer() {
  return (
    <footer className="bg-[#081730] text-white">
      <div className="wrap grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1.3fr_1.2fr_1.3fr_1fr] lg:gap-8">
        {/* brand */}
        <div>
          <a href="#home" className="inline-flex items-center rounded-lg bg-white p-2">
            <Image
              src="/sanmuk-logo.png"
              alt="Sanmuk Technologies"
              width={170}
              height={57}
              className="h-9 w-auto"
            />
          </a>
          <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-white/55">
            A software development company delivering custom applications, ERP solutions and
            enterprise systems for modern businesses.
          </p>
        </div>

        {/* link columns */}
        {columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
              {col.title}
            </h3>
            <ul className="mt-5 space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-[13px] text-white/60 transition-colors hover:text-white"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* social */}
        <div>
          <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Connect With Us
          </h3>
          <div className="mt-5 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white/70 transition-all hover:border-accent hover:bg-accent hover:text-white"
              >
                <Icon name={s.icon} className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
          <a
            href="mailto:info@sanmuktechnologies.com"
            className="mt-5 inline-flex items-center gap-2 text-[13px] text-white/60 transition-colors hover:text-white"
          >
            <Icon name="mail" className="h-4 w-4 text-accent" />
            info@sanmuktechnologies.com
          </a>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="wrap flex flex-col items-center justify-between gap-3 py-5 text-[12px] text-white/40 sm:flex-row">
          <span>© {new Date().getFullYear()} Sanmuk Technologies. All rights reserved.</span>
          <div className="flex items-center gap-5">
            <a href="#home" className="transition-colors hover:text-white">Privacy Policy</a>
            <span className="text-white/20">|</span>
            <a href="#home" className="transition-colors hover:text-white">Terms of Use</a>
            <span className="text-white/20">|</span>
            <a href="#home" className="transition-colors hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
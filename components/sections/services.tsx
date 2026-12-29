import { Icon, CheckItem, type IconName } from "../icons";
import {
  TransformationIllustration,
  WebAppDashboard,
  ErpPlatformDiagram,
  WorkflowIllustration,
} from "../illustrations";

/* ============================================================ */
/* Services overview grid                                        */
/* ============================================================ */
const overview: { icon: IconName; title: string; desc: string; href: string }[] = [
  {
    icon: "code",
    title: "Custom Software Development",
    desc: "Tailored software solutions that fit your unique business needs.",
    href: "#service-custom-software",
  },
  {
    icon: "globe",
    title: "Web Application Development",
    desc: "Responsive, secure and scalable web applications for your business.",
    href: "#service-web-apps",
  },
  {
    icon: "layers",
    title: "ERP & Enterprise Solutions",
    desc: "Integrated platforms to streamline operations and improve efficiency.",
    href: "#service-erp",
  },
  {
    icon: "workflow",
    title: "Business Process Automation",
    desc: "Digitize and automate workflows to reduce effort and increase productivity.",
    href: "#service-enterprise",
  },
];

export function ServicesOverview() {
  return (
    <section id="services" className="bg-[#FAFAF7]">
      <div className="wrap py-24 lg:py-28">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="kicker justify-center">Our Services</p>
          <h2 className="h2 mt-5">What We Do</h2>
          <p className="lead mt-4">
            End-to-end software services to build, modernize, and scale your business applications.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {overview.map((s, i) => (
            <a
              key={s.title}
              href={s.href}
              className="reveal group flex flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
              data-delay={String(i + 1)}
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent-dark transition-colors group-hover:bg-accent group-hover:text-white">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-[15.5px] font-bold leading-snug text-navy">
                {s.title}
              </h3>
              <p className="mt-2 flex-1 text-[13px] leading-relaxed text-muted">{s.desc}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-bold text-accent-dark">
                Learn More
                <Icon
                  name="arrow-right"
                  className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ */
/* Reusable detail block                                         */
/* ============================================================ */
function DetailSection({
  id,
  index,
  kicker,
  title,
  description,
  challenge,
  helps,
  children,
  flip = false,
  dark = false,
}: {
  id: string;
  index: string;
  kicker: string;
  title: string;
  description: string;
  challenge: string;
  helps: string[];
  children: React.ReactNode;
  flip?: boolean;
  dark?: boolean;
}) {
  return (
    <section id={id} className={dark ? "bg-navy-deep" : "bg-white"}>
      <div className="wrap py-24 lg:py-28">
        <div className={`grid items-center gap-12 lg:grid-cols-2 lg:gap-16 ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
          {/* copy */}
          <div className="reveal">
            <div className="flex items-center gap-4">
              <span
                className={`grid h-12 w-12 place-items-center rounded-xl font-display text-base font-extrabold ${
                  dark ? "bg-accent text-white" : "bg-navy text-white"
                }`}
              >
                {index}
              </span>
              <p className={dark ? "kicker-light" : "kicker"}>{kicker}</p>
            </div>
            <h2 className={`mt-6 font-display text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl ${dark ? "text-white" : "text-navy"}`}>
              {title}
            </h2>
            <p className={`mt-5 text-[15px] leading-relaxed sm:text-base ${dark ? "text-white/70" : "text-muted"}`}>
              {description}
            </p>

            {/* business challenge */}
            <div className={`mt-7 rounded-xl border-l-4 p-5 ${dark ? "border-accent bg-white/5" : "border-accent bg-accent-soft"}`}>
              <div className={`text-[11px] font-bold uppercase tracking-[0.16em] ${dark ? "text-accent" : "text-accent-dark"}`}>
                The business challenge
              </div>
              <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/80" : "text-ink/80"}`}>{challenge}</p>
            </div>

            {/* how we help */}
            <div className={`mt-7 text-[11px] font-bold uppercase tracking-[0.16em] ${dark ? "text-white/60" : "text-navy"}`}>
              How we can help
            </div>
            <ul className="mt-4 space-y-3">
              {helps.map((h) => (
                <li key={h} className="check-item">
                  <span className={`check-dot ${dark ? "!bg-accent/25 !text-accent" : ""}`}>
                    <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className={dark ? "text-white/80" : ""}>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* illustration */}
          <div className="reveal" data-delay="1">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ */
/* Detailed service sections                                     */
/* ============================================================ */
export function ServiceCustomSoftware() {
  return (
    <DetailSection
      id="service-custom-software"
      index="02"
      kicker="Service"
      title="Custom Software Development"
      description="Build software solutions around the way your business operates. We develop customised applications that simplify business processes, improve productivity and support long-term growth."
      challenge="Businesses often depend on disconnected spreadsheets, manual processes and software tools that cannot adapt to their requirements."
      helps={[
        "Business and workflow applications",
        "Internal tools and operational systems",
        "API development and system integrations",
        "Custom business software",
        "Product engineering and enhancements",
      ]}
    >
      <TransformationIllustration />
    </DetailSection>
  );
}

export function ServiceWebApps() {
  return (
    <DetailSection
      id="service-web-apps"
      index="03"
      kicker="Service"
      title="Web Application Development"
      description="Create responsive, secure and scalable web applications that simplify complex business operations. From customer portals to enterprise dashboards, we develop applications that connect people, processes and information."
      challenge="Customers and employees need a simple digital platform to access information, complete tasks and manage business activities."
      helps={[
        "Customer, partner and employee portals",
        "Business dashboards and reporting interfaces",
        "Responsive web applications",
        "Authentication and role-based access",
        "API and third-party integrations",
        "Application maintenance and enhancements",
      ]}
      flip
    >
      <WebAppDashboard />
    </DetailSection>
  );
}

export function ServiceErp() {
  return (
    <DetailSection
      id="service-erp"
      index="04"
      kicker="Service"
      title="ERP & Business Solutions"
      description="Bring finance, sales, inventory, HR and operations onto a single, connected platform. Our ERP solutions give leadership a real-time view of the business and give every team the tools to do their best work."
      challenge="Departments run on separate systems and spreadsheets, so data is entered repeatedly, reports disagree and nobody sees the full picture."
      helps={[
        "Modular ERP platforms built around your operations",
        "Finance, sales, inventory, HR & procurement modules",
        "Real-time reporting and management dashboards",
        "Data migration from spreadsheets and legacy tools",
        "Ongoing support, training and enhancements",
      ]}
      dark
    >
      <ErpPlatformDiagram />
    </DetailSection>
  );
}

export function ServiceEnterprise() {
  return (
    <section id="service-enterprise" className="bg-peach">
      <div className="wrap py-24 lg:py-28">
        <div className="reveal mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy font-display text-base font-extrabold text-white">
              05
            </span>
            <p className="kicker">Service</p>
          </div>
          <h2 className="h2 mt-6">Enterprise Solutions</h2>
          <p className="lead mt-5">
            Connect business processes, people and systems through integrated enterprise
            applications. We develop digital solutions that improve operational efficiency, simplify
            workflows and provide better visibility across departments.
          </p>
        </div>

        <div className="reveal mx-auto mt-8 max-w-3xl rounded-xl border-l-4 border-accent bg-white p-5 shadow-card" data-delay="1">
          <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent-dark">
            The business challenge
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink/80">
            Businesses face fragmented systems, repeated data entry, disconnected departments and
            inefficient approval processes.
          </p>
        </div>

        <div className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:mx-auto lg:max-w-4xl">
          <ul className="reveal space-y-3" data-delay="1">
            <CheckItem>Enterprise Resource Planning (ERP) solutions</CheckItem>
            <CheckItem>Business process automation</CheckItem>
            <CheckItem>Role-based approval workflows</CheckItem>
          </ul>
          <ul className="reveal space-y-3" data-delay="2">
            <CheckItem>Enterprise management applications</CheckItem>
            <CheckItem>Integration with existing business systems</CheckItem>
            <CheckItem>Process digitalisation and modernisation</CheckItem>
          </ul>
        </div>

        <div className="mt-14">
          <p className="reveal text-center text-[11px] font-bold uppercase tracking-[0.22em] text-muted">
            From requirement to result — how business needs become connected software
          </p>
          <div className="reveal mt-8" data-delay="1">
            <WorkflowIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}

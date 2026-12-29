import { Icon, type IconName } from "../icons";
import { SolutionsLaptop } from "../illustrations";

/* ============================================================ */
/* Connected Solutions                                           */
/* ============================================================ */
const solutionChips: { icon: IconName; label: string }[] = [
  { icon: "layers", label: "ERP" },
  { icon: "workflow", label: "Workflow" },
  { icon: "puzzle", label: "Integration" },
  { icon: "building", label: "Enterprise Apps" },
];

export function ConnectedSolutions() {
  return (
    <section id="solutions" className="bg-white">
      <div className="wrap py-24 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* illustration */}
          <div className="reveal order-2 lg:order-1">
            <SolutionsLaptop />
          </div>

          {/* copy */}
          <div className="reveal order-1 lg:order-2" data-delay="1">
            <p className="kicker">Our Solutions</p>
            <h2 className="h2 mt-5">
              Connected Solutions for
              <br />
              <span className="text-accent-dark">Modern Businesses</span>
            </h2>
            <p className="lead mt-5">
              Industry-ready and customizable solutions that bring your people, processes and
              systems together.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {solutionChips.map((c) => (
                <span
                  key={c.label}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-[13px] font-bold text-navy shadow-card transition-colors hover:border-accent/50"
                >
                  <Icon name={c.icon} className="h-4 w-4 text-accent-dark" />
                  {c.label}
                </span>
              ))}
            </div>

            <a href="#contact" className="btn-outline mt-9 !border-accent !text-accent-dark hover:!bg-accent hover:!text-white">
              Explore Our Solutions
              <Icon name="arrow-right" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ */
/* Our approach — 5-step dashed timeline                         */
/* ============================================================ */
const steps: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: "search",
    title: "Discover",
    desc: "Understand your goals and requirements.",
  },
  {
    icon: "pen",
    title: "Design",
    desc: "Create solution architecture and user experience.",
  },
  {
    icon: "code",
    title: "Develop",
    desc: "Build secure and scalable software.",
  },
  {
    icon: "shield",
    title: "Test",
    desc: "Ensure quality, performance and security.",
  },
  {
    icon: "rocket",
    title: "Deploy & Support",
    desc: "Go live smoothly and provide ongoing support.",
  },
];

export function Approach() {
  return (
    <section id="approach" className="bg-peach">
      <div className="wrap py-24 lg:py-28">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="kicker justify-center">Our Approach</p>
          <h2 className="h2 mt-5">
            A Proven <span className="text-accent-dark">Development Process</span>
          </h2>
          <p className="lead mt-4">
            A simple, transparent and agile approach to deliver high-quality solutions on time.
          </p>
        </div>

        <div className="relative mt-16">
          {/* dashed connector */}
          <div
            className="absolute left-[10%] right-[10%] top-7 hidden border-t-2 border-dashed border-accent/40 lg:block"
            aria-hidden="true"
          />
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {steps.map((s, i) => (
              <article key={s.title} className="reveal relative text-center" data-delay={String(i + 1)}>
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-white text-accent-dark shadow-card ring-1 ring-line transition-transform duration-300 hover:-translate-y-1">
                  <Icon name={s.icon} className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-display text-[15px] font-bold text-navy">{s.title}</h3>
                <p className="mx-auto mt-1.5 max-w-[190px] text-[12.5px] leading-relaxed text-muted">
                  {s.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================ */
/* Industries                                                    */
/* ============================================================ */
const industries: { icon: IconName; title: string }[] = [
  { icon: "plane", title: "Aerospace & Defence" },
  { icon: "factory", title: "Manufacturing" },
  { icon: "building", title: "Engineering & Projects" },
  { icon: "code", title: "IT & ITES" },
  { icon: "heart", title: "Healthcare" },
  { icon: "graduation", title: "Education" },
];

export function Industries() {
  return (
    <section id="industries" className="bg-white">
      <div className="wrap py-24 lg:py-28">
        <div className="reveal flex items-end justify-between gap-8">
          <div className="flex items-start gap-4">
            <span className="mt-1.5 h-10 w-1.5 rounded-full bg-accent" />
            <div>
              <h2 className="h2">Industries We Serve</h2>
              <p className="lead mt-3">Delivering technology solutions across key industries.</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {industries.map((ind, i) => (
            <article
              key={ind.title}
              className="reveal group flex flex-col items-center gap-3 rounded-2xl border border-line bg-white px-4 py-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lift"
              data-delay={String((i % 3) + 1)}
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-peach text-accent-dark transition-colors group-hover:bg-accent group-hover:text-white">
                <Icon name={ind.icon} className="h-6 w-6" />
              </span>
              <h3 className="text-[13px] font-bold leading-tight text-navy">{ind.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ */
/* Why choose us — minimal icon row                              */
/* ============================================================ */
const reasons: { icon: IconName; title: string }[] = [
  { icon: "globe", title: "Client-Centric Approach" },
  { icon: "layers", title: "End-to-End Delivery" },
  { icon: "shield", title: "Secure & Reliable" },
  { icon: "chart", title: "Scalable for Growth" },
];

export function WhyUs() {
  return (
    <section id="why-us" className="bg-white pb-24 lg:pb-28">
      <div className="wrap">
        <div className="reveal flex items-start gap-4">
          <span className="mt-1.5 h-14 w-1.5 rounded-full bg-accent" />
          <div>
            <h2 className="h2">
              Why Choose
              <br />
              Sanmuk Technologies?
            </h2>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <article key={r.title} className="reveal group text-center" data-delay={String(i + 1)}>
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-accent-soft text-accent-dark transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-accent group-hover:text-white">
                <Icon name={r.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-[14px] font-bold text-navy">{r.title}</h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ */
/* CTA band — rounded navy panel                                 */
/* ============================================================ */
export function CtaBand() {
  return (
    <section className="bg-white pb-24 lg:pb-28">
      <div className="wrap">
        <div className="reveal relative overflow-hidden rounded-3xl bg-navy-deep px-8 py-12 sm:px-12 lg:px-16">
          <div className="grid-lines-light absolute inset-0" aria-hidden="true" />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(36rem 18rem at 85% 130%, rgba(232,131,12,0.3), transparent 60%), radial-gradient(30rem 16rem at 0% -20%, rgba(31,111,178,0.3), transparent 55%)",
            }}
            aria-hidden="true"
          />
          <div className="relative flex flex-col items-start gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
                Have a <span className="text-accent">Project</span> in Mind?
              </h2>
              <p className="mt-2.5 text-[15px] text-white/65">
                Let&apos;s build a solution that drives real business value.
              </p>
            </div>
            <a href="#contact" className="btn-primary shrink-0">
              <Icon name="chat" className="h-4 w-4" />
              Discuss Your Project
              <Icon name="arrow-right" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
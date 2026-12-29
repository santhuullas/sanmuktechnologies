import { Icon, type IconName } from "../icons";

const pillars: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "target",
    title: "Our Vision",
    body: "To be a trusted technology partner that helps businesses of every size work smarter through well-built, dependable software.",
  },
  {
    icon: "compass",
    title: "Our Mission",
    body: "To understand each client's business deeply and deliver software that simplifies processes, connects systems and creates measurable value.",
  },
  {
    icon: "handshake",
    title: "Our Values",
    body: "Clarity over complexity. Quality over shortcuts. Partnership over transactions — we build for the long term, not just the launch.",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-white">
      <div className="wrap py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <div className="reveal">
            <p className="kicker">01 — Who we are</p>
          </div>
          <div className="reveal" data-delay="1">
            <h2 className="h2 text-balance">
              Good technology should make <span className="text-accent-dark">complexity feel simple.</span>
            </h2>
            <p className="lead mt-6 max-w-3xl">
              Sanmuk Technologies is a software development and IT solutions company focused on
              building practical, well-engineered systems for modern businesses. We combine business
              understanding, thoughtful design and disciplined engineering to turn operational
              challenges into dependable digital products.
            </p>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted">
              From focused internal tools to connected enterprise platforms, our team works as an
              extension of yours — asking the right questions, communicating clearly and delivering
              software your people actually enjoy using.
            </p>
          </div>
        </div>

        {/* vision / mission / values */}
        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <article
              key={p.title}
              className="card reveal group p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
              data-delay={String(i + 1)}
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-peach text-accent-dark transition-colors group-hover:bg-accent group-hover:text-white">
                <Icon name={p.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-navy">{p.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{p.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

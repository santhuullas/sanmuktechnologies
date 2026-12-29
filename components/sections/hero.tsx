import { HeroDashboard } from "../illustrations";
import { Icon, type IconName } from "../icons";

const stats: { icon: IconName; value: string; label: string }[] = [
  { icon: "users", value: "50+", label: "Projects Delivered" },
  { icon: "building", value: "15+", label: "Business Solutions" },
  { icon: "target", value: "100%", label: "Client Focused" },
  { icon: "shield", value: "Secure &", label: "Scalable Solutions" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#081730]">
      {/* decorative curves */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 1440 640"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="curveA" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1F6FB2" stopOpacity="0" />
            <stop offset="55%" stopColor="#1F6FB2" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#E8830C" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="curveB" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E8830C" stopOpacity="0" />
            <stop offset="100%" stopColor="#E8830C" stopOpacity="0.28" />
          </linearGradient>
        </defs>
        <path d="M-60 700 C300 520 480 640 780 480 C1080 320 1180 460 1520 240" fill="none" stroke="url(#curveA)" strokeWidth="90" strokeLinecap="round" opacity="0.35" />
        <path d="M-60 760 C320 580 520 700 840 540 C1120 400 1220 520 1520 300" fill="none" stroke="#16406F" strokeWidth="2" opacity="0.5" />
        <path d="M-60 800 C360 640 560 760 880 600 C1160 460 1260 580 1520 360" fill="none" stroke="url(#curveB)" strokeWidth="60" strokeLinecap="round" opacity="0.4" />
        <circle cx="1250" cy="90" r="130" fill="none" stroke="#1F6FB2" strokeOpacity="0.25" strokeWidth="1.5" />
        <circle cx="1250" cy="90" r="90" fill="none" stroke="#1F6FB2" strokeOpacity="0.2" strokeWidth="1.5" />
        <circle cx="160" cy="120" r="60" fill="none" stroke="#E8830C" strokeOpacity="0.22" strokeWidth="1.5" />
      </svg>
      {/* glows */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(46rem 26rem at 88% 18%, rgba(31,111,178,0.28), transparent 60%), radial-gradient(40rem 24rem at 4% 95%, rgba(232,131,12,0.2), transparent 55%)",
        }}
        aria-hidden="true"
      />
      <div className="grid-lines-light pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="wrap relative pb-40 pt-36 lg:pb-48 lg:pt-44">
        <div className="grid items-center gap-14 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
          {/* copy */}
          <div className="reveal">
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-white/60">
              <span className="h-px w-9 bg-accent" />
              Software Development · ERP · Digital Solutions
            </p>
            <h1 className="mt-6 font-display text-[2.7rem] font-extrabold leading-[1.07] tracking-tight text-white sm:text-6xl lg:text-[4rem]">
              Custom Software
              <br />
              Solutions for
              <br />
              <span className="text-accent">Business Growth</span>
            </h1>
            <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/65 sm:text-base">
              We design and build web applications, enterprise platforms and ERP solutions that
              simplify operations, automate workflows and deliver measurable business value.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#services" className="btn-primary">
                Explore Our Services
                <Icon name="arrow-right" className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="btn border border-white/25 text-white hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10"
              >
                <Icon name="chat" className="h-4 w-4" />
                Discuss Your Project
              </a>
            </div>
          </div>

          {/* dashboard mockup */}
          <div className="reveal relative lg:pl-4" data-delay="1">
            <div className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-tr from-accent/15 via-transparent to-steel/20 blur-xl" aria-hidden="true" />
            <HeroDashboard />
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrustBar() {
  return (
    <div className="wrap relative z-10 -mt-24 lg:-mt-28">
      <div className="card reveal flex flex-col gap-6 !rounded-2xl bg-white px-7 py-6 shadow-lift lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div className="flex items-center gap-3">
          <span className="h-9 w-1.5 rounded-full bg-accent" />
          <span className="font-display text-lg font-extrabold text-navy">
            A Trusted Technology Partner
          </span>
        </div>
        <div className="grid flex-1 grid-cols-2 gap-5 sm:grid-cols-4 lg:max-w-3xl">
          {stats.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-peach text-accent-dark">
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              <div className="leading-tight">
                <div className="font-display text-[15px] font-extrabold text-navy">{s.value}</div>
                <div className="text-[11px] font-medium text-muted">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
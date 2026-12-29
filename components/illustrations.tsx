/**
 * Original JSX/CSS product illustrations for Sanmuk Technologies.
 * Built with divs + inline SVG so they render crisply at any size,
 * weigh almost nothing, and stay consistent with the brand palette.
 */
import { Icon, type IconName } from "./icons";

/* ============================================================= */
/* HERO — business dashboard mockup (sidebar + stats + charts)    */
/* ============================================================= */
const sideItems: { icon: IconName; label: string; active?: boolean }[] = [
  { icon: "gauge", label: "Dashboard", active: true },
  { icon: "folder", label: "Projects" },
  { icon: "inbox", label: "Requests" },
  { icon: "check-square", label: "Approvals" },
  { icon: "chart", label: "Reports" },
  { icon: "cog", label: "Settings" },
];

const heroStats = [
  { icon: "clipboard" as IconName, value: "1,284", label: "Total Requests", trend: "+12%", bg: "bg-navy" },
  { icon: "bolt" as IconName, value: "142", label: "In Progress", trend: "-6%", bg: "bg-steel" },
  { icon: "check-circle" as IconName, value: "1,106", label: "Completed", trend: "+18%", bg: "bg-[#3E9B5F]" },
];

const trendBars = [
  { h: 42, accent: false },
  { h: 68, accent: false },
  { h: 52, accent: true },
  { h: 88, accent: true },
  { h: 62, accent: false },
  { h: 95, accent: true },
  { h: 55, accent: false },
];
const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function HeroDashboard() {
  const donut = 2 * Math.PI * 30;
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-white shadow-mockup">
        <div className="flex">
          {/* sidebar */}
          <div className="flex w-[7.5rem] shrink-0 flex-col gap-1 bg-[#0A1830] p-3 sm:w-36">
            <div className="mb-3 flex items-center gap-2 px-1 pt-1">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-accent text-[12px] font-extrabold text-white">
                S
              </span>
              <div className="leading-tight">
                <div className="text-[10px] font-extrabold tracking-wide text-white">SANMUK</div>
                <div className="text-[7px] font-semibold tracking-[0.14em] text-white/40">TECHNOLOGIES</div>
              </div>
            </div>
            {sideItems.map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[10px] font-semibold ${
                  item.active ? "bg-accent text-white" : "text-white/55"
                }`}
              >
                <Icon name={item.icon} className="h-3.5 w-3.5" />
                {item.label}
              </div>
            ))}
            <div className="mt-auto rounded-lg bg-white/5 p-2.5">
              <div className="text-[8px] font-semibold text-white/60">System Health</div>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#5FC47B]" />
                <span className="text-[8px] font-bold text-white/80">All systems operational</span>
              </div>
            </div>
          </div>

          {/* main panel */}
          <div className="flex-1 bg-[#F5F6F8] p-3.5 sm:p-4">
            {/* topbar */}
            <div className="flex items-center justify-between gap-2">
              <div className="text-[12px] font-extrabold text-navy">Business Dashboard</div>
              <div className="flex items-center gap-1.5">
                <span className="hidden items-center gap-1 rounded-md border border-line bg-white px-2 py-1 text-[9px] font-semibold text-muted sm:flex">
                  This Month <Icon name="chevron-down" className="h-3 w-3" />
                </span>
                <span className="grid h-6 w-6 place-items-center rounded-md border border-line bg-white text-muted">
                  <Icon name="bell" className="h-3.5 w-3.5" />
                </span>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-navy text-[8px] font-bold text-white">
                  SR
                </span>
              </div>
            </div>

            {/* stat cards */}
            <div className="mt-3 grid grid-cols-3 gap-2">
              {heroStats.map((s) => (
                <div key={s.label} className="rounded-xl border border-line bg-white p-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className={`grid h-6 w-6 place-items-center rounded-md text-white ${s.bg}`}>
                      <Icon name={s.icon} className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-[13px] font-extrabold text-navy">{s.value}</span>
                  </div>
                  <div className="mt-1.5 text-[8px] font-semibold text-muted">{s.label}</div>
                  <div className={`text-[8px] font-bold ${s.trend.startsWith("-") ? "text-[#C0563F]" : "text-[#3E9B5F]"}`}>
                    {s.trend} this month
                  </div>
                </div>
              ))}
            </div>

            {/* charts */}
            <div className="mt-2 grid grid-cols-5 gap-2">
              {/* bar chart */}
              <div className="col-span-3 rounded-xl border border-line bg-white p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-navy">Request Trend</span>
                  <span className="text-[8px] font-medium text-muted">Weekly</span>
                </div>
                <div className="mt-2 flex h-20 items-end gap-[6px]">
                  {trendBars.map((b, i) => (
                    <div key={i} className="flex flex-1 flex-col items-center gap-1">
                      <div
                        className={`w-full rounded-t-sm ${b.accent ? "bg-accent" : "bg-navy"}`}
                        style={{ height: `${b.h}%` }}
                      />
                    </div>
                  ))}
                </div>
                <div className="mt-1 flex gap-[6px]">
                  {weekDays.map((d) => (
                    <span key={d} className="flex-1 text-center text-[6.5px] font-medium text-muted">
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              {/* donut */}
              <div className="col-span-2 rounded-xl border border-line bg-white p-3">
                <div className="text-[10px] font-bold text-navy">Approval Status</div>
                <div className="mt-1 flex items-center gap-3">
                  <svg viewBox="0 0 72 72" className="h-16 w-16 -rotate-90">
                    <circle cx="36" cy="36" r="30" fill="none" stroke="#ECEAE4" strokeWidth="9" />
                    <circle
                      cx="36" cy="36" r="30" fill="none" stroke="#3E9B5F" strokeWidth="9"
                      strokeLinecap="round"
                      strokeDasharray={`${donut * 0.96} ${donut}`}
                    />
                  </svg>
                  <div className="-ml-[3.4rem] w-8 text-center text-[11px] font-extrabold text-navy">96%</div>
                  <ul className="space-y-1">
                    {[
                      { c: "#3E9B5F", l: "Approved" },
                      { c: "#F4B84A", l: "In Review" },
                      { c: "#E0654A", l: "Rejected" },
                    ].map((x) => (
                      <li key={x.l} className="flex items-center gap-1.5 text-[7.5px] font-semibold text-muted">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: x.c }} />
                        {x.l}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================= */
/* SECTION 02 — disconnected tools → centralised application      */
/* ============================================================= */
function ScatteredCard({ icon, label, tone, className }: { icon: IconName; label: string; tone: string; className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 rounded-xl border border-line bg-white px-3.5 py-2.5 shadow-card ${className ?? ""}`}>
      <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${tone}`}>
        <Icon name={icon} className="h-4 w-4" />
      </span>
      <span className="text-[11px] font-semibold leading-tight text-ink/80">{label}</span>
    </div>
  );
}

export function TransformationIllustration() {
  return (
    <div className="relative rounded-2xl border border-line bg-gradient-to-br from-peach to-white p-5 sm:p-7">
      <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1.1fr]">
        {/* left — disconnected */}
        <div className="space-y-2.5">
          <div className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">Before — scattered work</div>
          <ScatteredCard icon="clipboard" label="Spreadsheets & Excel files" tone="bg-[#E4F3EA] text-[#2F7A49]" className="sm:-rotate-2" />
          <ScatteredCard icon="mail" label="Email threads & attachments" tone="bg-[#E7EEF8] text-steel" className="sm:translate-x-4 sm:rotate-1" />
          <ScatteredCard icon="users" label="Manual follow-ups" tone="bg-accent-soft text-accent-dark" className="sm:rotate-2" />
          <ScatteredCard icon="database" label="Disconnected tools" tone="bg-[#F3E9F7] text-[#8A5AA0]" className="sm:translate-x-3 sm:-rotate-1" />
        </div>

        {/* middle — flow arrow */}
        <div className="flex items-center justify-center">
          <svg viewBox="0 0 60 24" className="h-6 w-14 rotate-90 text-accent sm:rotate-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M2 12h48m0 0l-8-7m8 7l-8 7" className="flow-line" />
          </svg>
        </div>

        {/* right — centralised app */}
        <div>
          <div className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-accent-dark">After — one platform</div>
          <div className="card overflow-hidden !rounded-xl shadow-lift">
            <div className="flex items-center gap-1.5 bg-navy px-3 py-2">
              <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/50" />
              <span className="ml-2 text-[9px] font-bold tracking-wide text-white">SANMUK BUSINESS SUITE</span>
            </div>
            <div className="space-y-2 p-3">
              {[
                { label: "Orders", w: "w-11/12" },
                { label: "Inventory", w: "w-9/12" },
                { label: "Approvals", w: "w-10/12" },
                { label: "Reports", w: "w-8/12" },
              ].map((m) => (
                <div key={m.label} className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <div className={`h-2.5 rounded-full bg-navy/10 ${m.w}`} />
                  <span className="ml-auto text-[8px] font-semibold text-muted">{m.label}</span>
                </div>
              ))}
              <div className="mt-1 flex items-center justify-between rounded-lg bg-accent-soft px-3 py-2">
                <span className="text-[9px] font-bold text-accent-dark">Single source of truth</span>
                <Icon name="check" className="h-3.5 w-3.5 text-accent-dark" strokeWidth={3} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================= */
/* SECTION 03 — full web application dashboard mockup             */
/* ============================================================= */
export function WebAppDashboard() {
  const rows = [
    { user: "Ananya R.", role: "Manager", status: "Approved", ok: true },
    { user: "Vikram S.", role: "Analyst", status: "Pending", ok: false },
    { user: "Meera K.", role: "Admin", status: "Approved", ok: true },
    { user: "Arjun T.", role: "Viewer", status: "Review", ok: null },
  ];
  return (
    <div className="card overflow-hidden !rounded-2xl shadow-mockup">
      {/* browser chrome */}
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#F26D5B]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#F4B84A]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#5FC47B]" />
        <div className="ml-3 flex h-6 flex-1 items-center gap-2 rounded-md bg-peach px-3 text-[10px] font-medium text-muted">
          <Icon name="shield" className="h-3 w-3 text-[#3E9B5F]" /> portal.sanmuk.com
        </div>
      </div>

      <div className="flex">
        {/* sidebar */}
        <div className="hidden w-40 shrink-0 flex-col gap-1 bg-navy p-3 sm:flex">
          <div className="mb-2 flex items-center gap-2 px-1 pb-2">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-accent text-[11px] font-bold text-white">S</span>
            <div>
              <div className="text-[10px] font-bold text-white">Enterprise Portal</div>
              <div className="text-[8px] text-white/50">v4.2</div>
            </div>
          </div>
          {["Dashboard", "Customers", "Approvals", "Analytics", "User Management", "Integrations"].map((item, i) => (
            <div
              key={item}
              className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-[10px] font-medium ${
                i === 0 ? "bg-white/10 text-white" : "text-white/50 hover:text-white/80"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? "bg-accent" : "bg-white/30"}`} />
              {item}
            </div>
          ))}
          <div className="mt-auto rounded-lg bg-white/5 p-2.5">
            <div className="text-[8px] font-semibold text-white/70">Storage used</div>
            <div className="mt-1 h-1.5 rounded-full bg-white/15">
              <div className="h-full w-2/3 rounded-full bg-accent" />
            </div>
          </div>
        </div>

        {/* main */}
        <div className="flex-1 bg-[#FAFAF7] p-4">
          {/* topbar */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex h-8 flex-1 items-center gap-2 rounded-lg border border-line bg-white px-3 text-[10px] text-muted">
              <Icon name="search" className="h-3.5 w-3.5" /> Search records, users, reports…
            </div>
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-line bg-white text-muted">
                <Icon name="bell" className="h-4 w-4" />
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-navy text-[10px] font-bold text-white">SR</span>
            </div>
          </div>

          {/* stats */}
          <div className="mt-3 grid grid-cols-2 gap-2 lg:grid-cols-4">
            {[
              { label: "Total Users", value: "2,847", icon: "users" as IconName },
              { label: "Sessions", value: "9,312", icon: "globe" as IconName },
              { label: "Approvals", value: "142", icon: "check" as IconName },
              { label: "Uptime", value: "99.9%", icon: "chart" as IconName },
            ].map((s) => (
              <div key={s.label} className="rounded-lg border border-line bg-white p-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[8px] font-medium uppercase tracking-wide text-muted">{s.label}</span>
                  <Icon name={s.icon} className="h-3.5 w-3.5 text-accent" />
                </div>
                <div className="mt-1 text-sm font-bold text-navy">{s.value}</div>
              </div>
            ))}
          </div>

          {/* chart */}
          <div className="mt-2 rounded-lg border border-line bg-white p-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-navy">Activity Overview</span>
              <div className="flex gap-3 text-[8px] font-medium text-muted">
                <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-navy" /> Portal</span>
                <span className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-accent" /> API</span>
              </div>
            </div>
            <svg viewBox="0 0 300 70" className="mt-2 h-16 w-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#16406F" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#16406F" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 55 C30 45 45 20 75 28 C105 36 120 12 150 18 C180 24 195 40 225 32 C255 24 275 30 300 18 L300 70 L0 70 Z" fill="url(#areaFill)" />
              <path d="M0 55 C30 45 45 20 75 28 C105 36 120 12 150 18 C180 24 195 40 225 32 C255 24 275 30 300 18" fill="none" stroke="#16406F" strokeWidth="2" />
              <path d="M0 62 C40 58 70 50 110 54 C150 58 190 44 230 48 C260 51 285 44 300 42" fill="none" stroke="#E8830C" strokeWidth="2" strokeDasharray="4 3" />
            </svg>
          </div>

          {/* user table */}
          <div className="mt-2 overflow-hidden rounded-lg border border-line bg-white">
            <div className="flex items-center justify-between border-b border-line px-3 py-2">
              <span className="text-[10px] font-bold text-navy">User Management</span>
              <span className="rounded-md bg-navy px-2 py-1 text-[8px] font-bold text-white">+ Add user</span>
            </div>
            {rows.map((r) => (
              <div key={r.user} className="flex items-center gap-2 border-b border-line/60 px-3 py-1.5 last:border-0">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-peach-deep text-[8px] font-bold text-navy">
                  {r.user[0]}
                </span>
                <span className="w-16 truncate text-[9px] font-semibold text-ink sm:w-20">{r.user}</span>
                <span className="hidden text-[8px] text-muted sm:block">{r.role}</span>
                <span
                  className={`ml-auto rounded-full px-1.5 py-0.5 text-[7px] font-bold ${
                    r.ok === true
                      ? "bg-[#E4F3EA] text-[#2F7A49]"
                      : r.ok === false
                        ? "bg-accent-soft text-accent-dark"
                        : "bg-[#E7EEF8] text-steel"
                  }`}
                >
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================= */
/* SECTION 05 — Requirement → Process → Result workflow           */
/* ============================================================= */
export function WorkflowIllustration() {
  const columns = [
    {
      step: "Requirement",
      title: "What the client needs",
      tone: "border-line bg-white",
      chip: "bg-[#E7EEF8] text-steel",
      items: [
        "Replace manual, spreadsheet-driven work",
        "Connect departments on one system",
        "Faster, traceable approvals",
        "Reliable, real-time reports",
      ],
    },
    {
      step: "Process",
      title: "What Sanmuk does",
      tone: "border-accent/30 bg-accent-soft",
      chip: "bg-accent text-white",
      items: [
        "Map workflows & user roles",
        "Design integrated data model",
        "Build ERP modules & automations",
        "Integrate existing business tools",
      ],
    },
    {
      step: "Expected Result",
      title: "What the client gets",
      tone: "border-line bg-navy text-white",
      chip: "bg-white/15 text-white",
      items: [
        "One centralised enterprise platform",
        "Automated, auditable workflows",
        "Real-time visibility for leadership",
        "A system that scales with growth",
      ],
      dark: true,
    },
  ];

  return (
    <div className="relative grid gap-6 lg:grid-cols-3">
      {columns.map((col, i) => (
        <div key={col.step} className="relative">
          {i < columns.length - 1 && (
            <svg
              viewBox="0 0 40 24"
              className="absolute -right-5 top-1/2 z-10 hidden h-6 w-10 -translate-y-1/2 text-accent lg:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            >
              <path d="M2 12h30m0 0l-7-7m7 7l-7 7" className="flow-line" />
            </svg>
          )}
          <div className={`card h-full !rounded-2xl p-6 ${col.tone} ${col.dark ? "text-white" : ""}`}>
            <div className="flex items-center gap-3">
              <span className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${col.chip}`}>
                {String(i + 1).padStart(2, "0")} · {col.step}
              </span>
            </div>
            <h4 className={`mt-4 font-display text-lg font-bold ${col.dark ? "text-white" : "text-navy"}`}>
              {col.title}
            </h4>
            <ul className="mt-4 space-y-3">
              {col.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                      col.dark ? "bg-accent text-white" : "bg-accent/15 text-accent-dark"
                    }`}
                  >
                    <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                  </span>
                  <span className={`text-sm leading-relaxed ${col.dark ? "text-white/80" : "text-ink/75"}`}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ============================================================= */
/* ERP — modular platform diagram                                 */
/* ============================================================= */
export function ErpPlatformDiagram() {
  const modules = [
    { icon: "cart" as IconName, label: "Sales & Orders" },
    { icon: "database" as IconName, label: "Inventory" },
    { icon: "bank" as IconName, label: "Finance" },
    { icon: "users" as IconName, label: "HR & Payroll" },
    { icon: "truck" as IconName, label: "Procurement" },
    { icon: "chart" as IconName, label: "Reporting" },
  ];
  return (
    <div className="relative rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
      <div className="mx-auto grid max-w-sm place-items-center rounded-2xl bg-accent px-6 py-5 text-center shadow-lift">
        <div className="font-display text-lg font-bold text-white">Sanmuk ERP Core</div>
        <div className="mt-1 text-[11px] font-medium text-white/85">Central data · One source of truth</div>
      </div>
      <div className="mx-auto my-2 h-6 w-px bg-white/25" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {modules.map((m) => (
          <div
            key={m.label}
            className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-navy px-3.5 py-3 transition-colors hover:border-accent/50"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 text-accent">
              <Icon name={m.icon} className="h-4 w-4" />
            </span>
            <span className="text-[11px] font-semibold leading-tight text-white/85">{m.label}</span>
          </div>
        ))}
      </div>
      <p className="mt-5 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">
        Modules connect seamlessly · Add what you need, when you need it
      </p>
    </div>
  );
}

/* ============================================================= */
/* SOLUTIONS — laptop mockup with floating capability tiles        */
/* ============================================================= */
export function SolutionsLaptop() {
  const floatTiles: { icon: IconName; className: string; iconBg: string; delay?: string }[] = [
    { icon: "cog", className: "-left-4 top-6 sm:-left-8", iconBg: "bg-accent", delay: "0s" },
    { icon: "chart", className: "-right-4 top-2 sm:-right-7", iconBg: "bg-navy", delay: "1.2s" },
    { icon: "users", className: "-right-5 bottom-16 sm:-right-9", iconBg: "bg-steel", delay: "2s" },
    { icon: "database", className: "-left-5 bottom-10 sm:-left-9", iconBg: "bg-accent-dark", delay: "0.6s" },
  ];
  return (
    <div className="relative mx-auto max-w-lg">
      {/* ambient shapes */}
      <div className="absolute -left-10 -top-10 h-36 w-36 rounded-full bg-accent/15 blur-2xl" aria-hidden="true" />
      <div className="absolute -bottom-8 -right-8 h-44 w-44 rounded-full bg-steel/15 blur-2xl" aria-hidden="true" />
      <div className="absolute right-10 top-14 h-20 w-20 rounded-full border-[10px] border-peach-deep" aria-hidden="true" />

      {/* laptop */}
      <div className="relative">
        <div className="rounded-t-2xl border-[10px] border-b-0 border-navy-deep bg-white shadow-lift">
          <div className="bg-[#F6F7F9] p-4">
            {/* mini app: checklist + chart */}
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-line bg-white p-3">
                <div className="text-[9px] font-bold text-navy">Implementation Checklist</div>
                <ul className="mt-2 space-y-1.5">
                  {["Discovery complete", "ERP modules mapped", "Integrations live", "User training"].map((t, i) => (
                    <li key={t} className="flex items-center gap-1.5">
                      <span className={`grid h-3.5 w-3.5 place-items-center rounded-full ${i < 3 ? "bg-[#3E9B5F] text-white" : "bg-peach-deep text-muted"}`}>
                        <Icon name="check" className="h-2 w-2" strokeWidth={3.5} />
                      </span>
                      <span className="text-[8px] font-medium text-ink/70">{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-line bg-white p-3">
                <div className="text-[9px] font-bold text-navy">Efficiency Gains</div>
                <div className="mt-2 flex h-16 items-end gap-1.5">
                  {[35, 50, 45, 70, 85, 100].map((h, i) => (
                    <div key={i} className={`flex-1 rounded-t-sm ${i >= 3 ? "bg-accent" : "bg-navy/80"}`} style={{ height: `${h}%` }} />
                  ))}
                </div>
                <div className="mt-1.5 flex items-center justify-between">
                  <span className="text-[7px] font-semibold text-muted">Before → After</span>
                  <span className="rounded-full bg-[#E4F3EA] px-1.5 py-0.5 text-[7px] font-bold text-[#2F7A49]">+68%</span>
                </div>
              </div>
            </div>
            <div className="mt-3 rounded-xl border border-line bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="text-[9px] font-bold text-navy">Unified Operations</span>
                <div className="flex gap-1">
                  <span className="rounded bg-accent-soft px-1.5 py-0.5 text-[7px] font-bold text-accent-dark">ERP</span>
                  <span className="rounded bg-[#E7EEF8] px-1.5 py-0.5 text-[7px] font-bold text-steel">CRM</span>
                  <span className="rounded bg-[#E4F3EA] px-1.5 py-0.5 text-[7px] font-bold text-[#2F7A49]">HR</span>
                </div>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-peach-deep">
                <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-navy to-accent" />
              </div>
            </div>
          </div>
        </div>
        {/* laptop base */}
        <div className="relative h-3.5 rounded-b-2xl rounded-t-sm bg-navy-deep shadow-mockup">
          <div className="absolute left-1/2 top-0 h-1.5 w-16 -translate-x-1/2 rounded-b-md bg-navy" />
        </div>
      </div>

      {/* floating tiles */}
      {floatTiles.map((t) => (
        <span
          key={t.icon}
          className={`animate-float absolute z-10 grid h-12 w-12 place-items-center rounded-2xl ${t.iconBg} text-white shadow-lift ${t.className}`}
          style={{ animationDelay: t.delay }}
        >
          <Icon name={t.icon} className="h-6 w-6" />
        </span>
      ))}
    </div>
  );
}
const services = [
  { no: "01", title: "Custom Software Development", desc: "Purpose-built applications designed around your business processes, users and goals." },
  { no: "02", title: "ERP & Business Solutions", desc: "Connected business systems that help teams manage operations with clarity and control." },
  { no: "03", title: "Web Application Development", desc: "Secure, responsive and scalable web applications built with modern technologies." },
  { no: "04", title: "SaaS Product Engineering", desc: "From product concept to launch, build digital products ready to grow with customers." },
];

export default function Home() {
  return (
    <main>
      <header className="nav wrap">
        <a className="brand" href="#home"><span className="brand-mark">S</span><span>SANMUK<span className="brand-light"> TECHNOLOGIES</span></span></a>
        <nav><a href="#about">About</a><a href="#services">Services</a><a href="#approach">Approach</a><a className="nav-cta" href="#contact">Let's talk <span>↗</span></a></nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid"></div>
        <div className="wrap hero-inner">
          <p className="eyebrow"><span className="pulse"></span> SOFTWARE · SYSTEMS · SOLUTIONS</p>
          <h1>Technology that<br/><em>moves business</em><br/>forward.</h1>
          <p className="hero-copy">We design and develop thoughtful digital solutions that simplify work, connect operations and help businesses move confidently into what’s next.</p>
          <div className="hero-actions"><a className="button button-light" href="#services">Explore our services <span>↗</span></a><a className="text-link" href="#about">Discover Sanmuk <span>↓</span></a></div>
          <div className="hero-note"><span>01 / 04</span><span>BUILDING WHAT'S NEXT</span></div>
        </div>
        <div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
      </section>

      <section className="intro wrap" id="about">
        <div className="section-kicker">01 — WHO WE ARE</div>
        <div><h2>Good technology should make <span>complexity feel simple.</span></h2><p className="intro-copy">Sanmuk Technologies is a technology solutions company focused on building practical software for modern businesses. We bring together business understanding, thoughtful design and engineering to turn ideas and challenges into useful digital experiences.</p><a className="under-link" href="#contact">Get to know us <span>↗</span></a></div>
      </section>

      <section className="services-section" id="services">
        <div className="wrap">
          <div className="section-top"><div><div className="section-kicker">02 — WHAT WE DO</div><h2>Solutions built<br/>around <em>your business.</em></h2></div><p>From focused applications to connected enterprise platforms, we help turn business needs into dependable digital solutions.</p></div>
          <div className="service-grid">{services.map((s) => <article className="service-card" key={s.no}><div className="service-no">{s.no}</div><div><h3>{s.title}</h3><p>{s.desc}</p><span className="card-arrow">↗</span></div></article>)}</div>
        </div>
      </section>

      <section className="approach wrap" id="approach">
        <div className="section-kicker">03 — HOW WE WORK</div>
        <div className="approach-content"><h2>Clear thinking.<br/><em>Careful execution.</em></h2><div className="steps"><div><b>01</b><span><strong>Understand</strong><small>We learn your goals, users and business context.</small></span></div><div><b>02</b><span><strong>Design</strong><small>We shape a solution with clarity, usability and purpose.</small></span></div><div><b>03</b><span><strong>Build & improve</strong><small>We engineer, validate and refine for real-world use.</small></span></div></div></div>
      </section>

      <section className="contact" id="contact"><div className="wrap contact-inner"><div className="section-kicker">04 — START A CONVERSATION</div><h2>Have a challenge<br/>worth <em>solving?</em></h2><p>Tell us what you're working on. Let's explore how technology can help.</p><a className="button button-light" href="mailto:info@sanmuktechnologies.com">Email Sanmuk <span>↗</span></a><div className="contact-email">info@sanmuktechnologies.com</div></div></section>

      <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark">S</span><span>SANMUK<span className="brand-light"> TECHNOLOGIES</span></span></a><span>© {new Date().getFullYear()} Sanmuk Technologies. All rights reserved.</span><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}

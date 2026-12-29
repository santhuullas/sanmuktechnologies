import Navbar from "../components/navbar";
import Footer from "../components/footer";
import Reveal from "../components/reveal";
import Hero, { TrustBar } from "../components/sections/hero";
import About from "../components/sections/about";
import Contact from "../components/sections/contact";
import {
  ServicesOverview,
  ServiceCustomSoftware,
  ServiceWebApps,
  ServiceErp,
  ServiceEnterprise,
} from "../components/sections/services";
import { Industries, Approach, WhyUs, CtaBand, ConnectedSolutions } from "../components/sections/extras";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Sanmuk Technologies",
  url: "https://sanmuktechnologies.com",
  logo: "https://sanmuktechnologies.com/sanmuk-logo.png",
  email: "info@sanmuktechnologies.com",
  description:
    "Software development and IT solutions company delivering custom software, web applications, ERP platforms, business automation and enterprise software services.",
  knowsAbout: [
    "Custom Software Development",
    "Web Application Development",
    "ERP Solutions",
    "Enterprise Software",
    "Business Process Automation",
    "System Integration",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <ServicesOverview />
        <ServiceCustomSoftware />
        <ServiceWebApps />
        <ServiceErp />
        <ServiceEnterprise />
        <ConnectedSolutions />
        <Industries />
        <Approach />
        <WhyUs />
        <CtaBand />
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
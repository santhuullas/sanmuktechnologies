"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Icon } from "./icons";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About Us" },
  { href: "#services", label: "Services", dropdown: true },
  { href: "#solutions", label: "Solutions", dropdown: true },
  { href: "#industries", label: "Industries" },
  { href: "#approach", label: "Approach" },
  { href: "#why-us", label: "Insights" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled || open ? "shadow-[0_4px_24px_-12px_rgba(14,42,82,0.2)]" : ""
      }`}
    >
      <div className="wrap flex h-[80px] items-center justify-between lg:h-[92px]">
        <a href="#home" className="flex items-center" onClick={() => setOpen(false)}>
          <Image
            src="/sanmuk-logo.png"
            alt="Sanmuk Technologies"
            width={235}
            height={78}
            priority
            className="h-auto w-44 sm:w-52 lg:w-[235px]"
          />
        </a>

        {/* desktop nav */}
        <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Primary">
          {links.map((l, i) => (
            <a
              key={l.href + l.label}
              href={l.href}
              className={`flex h-[92px] items-center gap-1 border-b-[3px] text-[13.5px] font-semibold transition-colors ${
                i === 0
                  ? "border-accent text-accent-dark"
                  : "border-transparent text-ink/70 hover:text-accent-dark"
              }`}
            >
              {l.label}
              {l.dropdown && <Icon name="chevron-down" className="h-3.5 w-3.5 opacity-60" />}
            </a>
          ))}
          <a
            href="#contact"
            className="ml-2 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-[13.5px] font-bold text-white shadow-card transition-all hover:-translate-y-0.5 hover:bg-accent-dark"
          >
            Let&apos;s Talk
            <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
          </a>
        </nav>

        {/* mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-line bg-white text-navy lg:hidden"
        >
          <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </div>
      <div className="h-px bg-line/70" />

      {/* mobile menu */}
      <div
        className={`overflow-hidden bg-white transition-[max-height] duration-300 ease-in-out lg:hidden ${
          open ? "max-h-[480px] border-b border-line" : "max-h-0"
        }`}
      >
        <nav className="wrap flex flex-col gap-1 py-4" aria-label="Mobile">
          {links.map((l) => (
            <a
              key={l.href + l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-lg px-3 py-3 text-sm font-semibold text-ink/80 transition-colors hover:bg-peach hover:text-navy"
            >
              {l.label}
              {l.dropdown && <Icon name="chevron-down" className="h-4 w-4 opacity-50" />}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-2">
            Let&apos;s Talk
            <Icon name="arrow-up-right" className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}
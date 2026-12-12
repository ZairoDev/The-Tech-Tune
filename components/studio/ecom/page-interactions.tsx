"use client";

import { ArrowDownRight, ArrowUpRight, Menu } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { StudioBrand } from "../chrome";

const links = [
  { id: "interface", label: "What we build" },
  { id: "storefront", label: "Storefront" },
  { id: "admin", label: "Admin" },
  { id: "journey", label: "Order journey" },
  { id: "integrations", label: "Integrations" },
  { id: "faq", label: "FAQ" },
] as const;

export function ShopHeader() {
  const [active, setActive] = useState("");
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = links.map(({ id }) => document.getElementById(id)).filter((element) => element !== null);
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(() => {
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= window.innerHeight * 0.3);
      setActive(current?.id ?? "");
    }, { rootMargin: "-30% 0px -69% 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const nav = (mobile = false) => links.map(({ id, label }) => (
    <a key={id} href={`#${id}`} aria-current={id === active ? "location" : undefined} onClick={() => {
      if (mobile && menu.current) menu.current.open = false;
    }}>{label}{mobile && <ArrowDownRight size={17} aria-hidden="true" />}</a>
  ));

  return (
    <div className="shop-sticky">
      <header className="studio-header studio-frame">
        <StudioBrand />
        <nav className="studio-desktop-nav" aria-label="Commerce sections">{nav()}</nav>
        <a className="studio-button studio-header-cta" href="#contact">Build my shop <ArrowUpRight size={17} aria-hidden="true" /></a>
        <details ref={menu} className="studio-mobile-menu" onKeyDown={(event) => {
          if (event.key === "Escape" && menu.current?.open) {
            menu.current.open = false;
            toggle.current?.focus();
          }
        }}>
          <summary ref={(node) => { toggle.current = node; }}><Menu size={19} aria-hidden="true" /> Menu</summary>
          <nav aria-label="Mobile commerce sections">
            {nav(true)}
            <a href="#contact" onClick={() => { if (menu.current) menu.current.open = false; }}>Build my shop <ArrowUpRight size={18} aria-hidden="true" /></a>
          </nav>
        </details>
      </header>
    </div>
  );
}

export function HeroArtwork({ children }: { children: ReactNode }) {
  return (
    <div
      className="shop-hero-art"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || !window.matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
        const art = event.currentTarget;
        const bounds = art.getBoundingClientRect();
        art.style.setProperty("--shop-x", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 13}px`);
        art.style.setProperty("--shop-y", `${((event.clientY - bounds.top) / bounds.height - 0.5) * 13}px`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty("--shop-x");
        event.currentTarget.style.removeProperty("--shop-y");
      }}
    >
      {children}
    </div>
  );
}

"use client";

import { ArrowUpRight, Menu } from "lucide-react";
import { domAnimation, LazyMotion, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState, type ReactNode } from "react";
import { studioLinks } from "./content";

const curve = [0.22, 1, 0.36, 1] as const;

export function StudioMotion({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation} strict>{children}</LazyMotion>;
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <m.div
      className={className}
      initial={reduced ? false : { opacity: 0.92, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: curve }}
    >
      {children}
    </m.div>
  );
}

export function FloatingArtwork({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <m.div
      className="studio-floating"
      initial={false}
      animate={reduced ? { y: 0 } : { y: [0, -8, 0] }}
      whileHover={reduced ? undefined : { scale: 1.025 }}
      transition={{ y: { duration: 4.4, ease: "easeInOut" }, scale: { duration: 0.6, ease: curve } }}
    >
      {children}
    </m.div>
  );
}

export function MobileNav({ links = studioLinks, currentPath }: { links?: readonly { label: string; href: string }[]; currentPath?: string }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  function close() {
    if (menu.current) menu.current.open = false;
  }

  return (
    <details
      className="studio-mobile-menu"
      ref={menu}
      onToggle={(event) => setOpen(event.currentTarget.open)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menu.current?.open) {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <summary ref={(node) => { toggle.current = node; }}><Menu size={20} aria-hidden="true" /> Menu</summary>
      {open ? (
        <nav aria-label="Mobile navigation">
          {links.map((link) => <a key={link.label} href={link.href} aria-current={link.href === currentPath ? "page" : undefined} onClick={close}>{link.label}<ArrowUpRight size={19} aria-hidden="true" /></a>)}
        </nav>
      ) : null}
    </details>
  );
}

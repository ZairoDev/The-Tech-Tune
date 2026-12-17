"use client";

import Image from "next/image";
import {
  CalendarCheck,
  Check,
  Gauge,
  Globe,
  MessageSquare,
  PenTool,
  Search,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";
import { launchChecklist } from "./content";

type LayerId = "cms" | "leads" | "speed" | "seo" | "bookings";

const integrationIcons = [
  { name: "WhatsApp", src: "/images/ecom/integrations/whatsapp.svg" },
  { name: "Razorpay", src: "/images/ecom/integrations/razorpay.svg" },
  { name: "Stripe", src: "/images/ecom/integrations/stripe.svg" },
  { name: "Analytics", src: "/images/ecom/integrations/analytics.svg" },
  { name: "Mailchimp", src: "/images/ecom/integrations/mailchimp.svg" },
  { name: "Meta Pixel", src: "/images/ecom/integrations/meta.svg" },
] as const;

const layers: readonly {
  id: LayerId;
  label: string;
  tag: string;
  title: string;
  line: string;
  tools: readonly string[];
}[] = [
  {
    id: "cms",
    label: "CMS & editing",
    tag: "Self-serve updates",
    title: "Edit pages without breaking layouts.",
    line: "Swap headlines, publish case studies or add team members in a clean editor with spacing guardrails built in.",
    tools: ["Structured CMS", "Draft previews", "Image optimisation", "Instant publish"],
  },
  {
    id: "leads",
    label: "Forms, WhatsApp & CRM",
    tag: "Lead capture",
    title: "Every enquiry lands where your team works.",
    line: "Route form submissions straight to email, Slack, WhatsApp or your CRM — with spam protection included.",
    tools: ["Smart enquiry forms", "Click-to-WhatsApp", "CRM webhooks", "Auto-confirmations"],
  },
  {
    id: "speed",
    label: "Speed & performance",
    tag: "Core Web Vitals",
    title: "Built to feel instant on real phones.",
    line: "Next-gen image sizing, lean scripts and modern rendering so ad clicks and mobile visitors never bounce.",
    tools: ["WebP/AVIF media", "Edge caching", "Zero theme bloat", "Mobile-first CSS"],
  },
  {
    id: "seo",
    label: "SEO & search structure",
    tag: "Found organically",
    title: "Readable by people and search engines.",
    line: "Clean URLs, structured metadata, Open Graph cards, XML sitemaps and 301 redirect maps for redesigns.",
    tools: ["Semantic HTML", "Schema & metadata", "301 redirect map", "Search Console ready"],
  },
  {
    id: "bookings",
    label: "Payments & bookings",
    tag: "Take action online",
    title: "Let visitors book or pay in two taps.",
    line: "Embed live calendar booking, deposit checkout or multi-step estimators right inside your website.",
    tools: ["Razorpay & Stripe", "Calendar booking", "Quote calculators", "Email receipts"],
  },
] as const;

function LayerVisual({ id }: { id: LayerId }) {
  if (id === "cms") {
    return (
      <div className="web-hub-visual" aria-hidden="true">
        <div className="web-hub-chrome">
          <span><PenTool size={13} /> Page editor · Home</span>
          <small>Published</small>
        </div>
        <div className="web-cms-mock">
          <div className="web-cms-field">
            <span>HERO HEADLINE</span>
            <strong>Spaces shaped for natural light.</strong>
          </div>
          <div className="web-cms-row">
            <div className="web-cms-field">
              <span>PRIMARY BUTTON</span>
              <strong>Book a studio walk ↗</strong>
            </div>
            <div className="web-cms-field">
              <span>STATUS</span>
              <strong className="is-live">Live in 4s</strong>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "leads") {
    return (
      <div className="web-hub-visual" aria-hidden="true">
        <div className="web-hub-chrome">
          <span><Send size={13} /> Lead routing · Active</span>
          <small>200 OK</small>
        </div>
        <div className="web-flow-mock">
          <div className="web-flow-node">
            <MessageSquare size={16} />
            <div>
              <strong>Website form / WhatsApp</strong>
              <span>New project enquiry received</span>
            </div>
          </div>
          <div className="web-flow-arrow">↓ Instant webhook</div>
          <div className="web-flow-split">
            <div className="web-flow-chip">CRM pipeline</div>
            <div className="web-flow-chip">Team inbox</div>
            <div className="web-flow-chip">Client receipt</div>
          </div>
        </div>
      </div>
    );
  }

  if (id === "speed") {
    return (
      <div className="web-hub-visual" aria-hidden="true">
        <div className="web-hub-chrome">
          <span><Gauge size={13} /> Performance audit</span>
          <small>Mobile 4G</small>
        </div>
        <div className="web-speed-mock">
          {[
            ["First paint", "0.6s", "94%"],
            ["Image weight", "WebP · lazy", "90%"],
            ["Script bundle", "Lean JS", "96%"],
          ].map(([label, value, width]) => (
            <div key={label} className="web-speed-row">
              <div>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
              <div className="web-speed-track">
                <m.i
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ width, transformOrigin: "left" }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === "seo") {
    return (
      <div className="web-hub-visual" aria-hidden="true">
        <div className="web-hub-chrome">
          <span><Search size={13} /> Search & social preview</span>
          <small>Indexed</small>
        </div>
        <div className="web-seo-mock">
          <span className="web-seo-url"><Globe size={12} /> forma-studio.example/projects</span>
          <strong>Forma Studio — Residential Architecture & Interiors</strong>
          <p>Custom homes and hospitality spaces shaped around natural light, stone and climate.</p>
          <div className="web-seo-tags">
            <span>Sitemap.xml</span>
            <span>OG Card</span>
            <span>301 Safe</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="web-hub-visual" aria-hidden="true">
      <div className="web-hub-chrome">
        <span><CalendarCheck size={13} /> Booking & checkout</span>
        <small>Connected</small>
      </div>
      <div className="web-book-mock">
        <div className="web-book-slots">
          <span>Tue · 11:00</span>
          <span className="is-picked">Wed · 15:30</span>
          <span>Thu · 10:00</span>
        </div>
        <div className="web-book-bar">
          <div>
            <strong>Consultation confirmed</strong>
            <span>Calendar invite + payment link sent</span>
          </div>
          <ShieldCheck size={20} />
        </div>
      </div>
    </div>
  );
}

export function WebStackHub() {
  const [activeId, setActiveId] = useState<LayerId>("cms");
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 42%"],
  });
  const titleLift = useTransform(scrollYProgress, [0, 1], ["12%", "0%"]);

  const active = layers.find((layer) => layer.id === activeId) ?? layers[0];

  return (
    <section
      ref={sectionRef}
      id="connect"
      className="studio-section web-hub"
      aria-labelledby="web-hub-title"
    >
      <div className="studio-frame">
        <div className="studio-section-intro">
          <m.h2
            id="web-hub-title"
            style={reduced ? undefined : { y: titleLift }}
          >
            Wired into<br />your business.
          </m.h2>
          <p>
            A website isn’t just pages. Click any layer to see the editing, speed, SEO and tools built in underneath.
          </p>
        </div>

        <div className="web-hub-grid">
          <div className="web-hub-tabs" role="tablist" aria-label="Website capabilities">
            {layers.map((layer, index) => (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={layer.id === active.id}
                onClick={() => setActiveId(layer.id)}
              >
                <span>0{index + 1}</span>
                <strong>{layer.label}</strong>
              </button>
            ))}
          </div>

          <m.div
            key={active.id}
            className="web-hub-panel"
            role="tabpanel"
            initial={reduced ? undefined : { opacity: 0.72, y: 10 }}
            animate={reduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="web-hub-copy">
              <span className="web-hub-tag">{active.tag}</span>
              <h3>{active.title}</h3>
              <p>{active.line}</p>
              <ul className="web-hub-chips">
                {active.tools.map((tool) => (
                  <li key={tool}>
                    <Check size={14} aria-hidden="true" />
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="web-hub-right">
              <LayerVisual id={active.id} />
              <div className="web-logo-dock" aria-label="Supported tools and integrations">
                {integrationIcons.map((icon) => (
                  <span key={icon.name} className="web-logo-tile" title={icon.name}>
                    <Image src={icon.src} alt={icon.name} width={22} height={22} />
                  </span>
                ))}
              </div>
            </div>
          </m.div>
        </div>

        <div className="web-handoff-bar" aria-label="Included on every launch">
          <span className="web-handoff-label">Ships on launch day</span>
          <ul>
            {launchChecklist.map((item) => (
              <li key={item}>
                <Check size={14} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

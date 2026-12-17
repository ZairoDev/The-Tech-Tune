"use client";

import { ArrowUpRight, Code2, Eye, Grid2x2, Monitor, Smartphone, Tablet } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Reveal } from "../interactions";
import { architecturePillars, sampleProjects } from "./content";

type Lens = "visitor" | "grid" | "code";
type Device = "desktop" | "tablet" | "phone";

const lenses: readonly { id: Lens; label: string; Icon: typeof Eye }[] = [
  { id: "visitor", label: "Visitor view", Icon: Eye },
  { id: "grid", label: "Layout grid", Icon: Grid2x2 },
  { id: "code", label: "Under the hood", Icon: Code2 },
];

const devices: readonly { id: Device; label: string; width: string; cols: number; Icon: typeof Monitor }[] = [
  { id: "desktop", label: "Desktop", width: "1440px", cols: 12, Icon: Monitor },
  { id: "tablet", label: "Tablet", width: "768px", cols: 6, Icon: Tablet },
  { id: "phone", label: "Phone", width: "390px", cols: 4, Icon: Smartphone },
];

export function WebInspector() {
  const [lens, setLens] = useState<Lens>("visitor");
  const [device, setDevice] = useState<Device>("desktop");
  const [projectIndex, setProjectIndex] = useState(0);

  const project = sampleProjects[projectIndex];
  const currentDevice = devices.find((d) => d.id === device) ?? devices[0];

  return (
    <section id="anatomy" className="studio-section web-inspector" aria-labelledby="web-anatomy-title">
      <div className="studio-frame">
        <Reveal className="studio-section-intro">
          <div>
            <p className="web-dark-eyebrow"><span /> Interactive build preview</p>
            <h2 id="web-anatomy-title">
              Clean on the surface.<br />Solid underneath.
            </h2>
          </div>
          <p>
            Switch lenses and screen sizes on this sample site to see how layout, semantics and responsive code hold together.
          </p>
        </Reveal>

        <div className="web-inspector-toolbar">
          <div className="web-control-group" role="group" aria-label="Inspection lens">
            {lenses.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={lens === id}
                onClick={() => setLens(id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>

          <div className="web-control-group" role="group" aria-label="Viewport size">
            {devices.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={device === id}
                onClick={() => setDevice(id)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="web-inspector-stage">
          <div className={`web-canvas is-${device} lens-${lens}`}>
            <div className="web-canvas-chrome">
              <div className="web-canvas-dots" aria-hidden="true">
                <i /><i /><i />
              </div>
              <span className="web-canvas-address">
                https://forma.example/work/{project.id}
              </span>
              <span className="web-canvas-meta">
                {currentDevice.width} · Sample site
              </span>
            </div>

            <div className="web-canvas-viewport">
              {lens === "grid" && (
                <div
                  className="web-grid-overlay"
                  style={{ gridTemplateColumns: `repeat(${currentDevice.cols}, minmax(0, 1fr))` }}
                  aria-hidden="true"
                >
                  {Array.from({ length: currentDevice.cols }, (_, i) => (
                    <span key={i} />
                  ))}
                </div>
              )}

              <div className="web-site-shell">
                <header className="web-site-header">
                  {lens === "code" && <span className="web-code-tag">&lt;header&gt;</span>}
                  <strong className="web-site-brand">Forma<span>.</span></strong>
                  <div className="web-site-nav" aria-label="Sample site project switch">
                    {lens === "code" && <span className="web-code-tag">&lt;nav&gt;</span>}
                    {sampleProjects.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={projectIndex === idx}
                        onClick={() => setProjectIndex(idx)}
                      >
                        {item.name}
                      </button>
                    ))}
                  </div>
                </header>

                <div className="web-site-main">
                  {lens === "code" && <span className="web-code-tag">&lt;main&gt;</span>}
                  <div className="web-site-text">
                    <span className="web-site-kicker">
                      {project.location} · {project.year}
                    </span>
                    <div className="web-site-h1-wrap">
                      {lens === "code" && <span className="web-code-tag">&lt;h1&gt;</span>}
                      <h3>{project.name}</h3>
                    </div>
                    <p>{project.summary}</p>
                    <dl className="web-site-facts">
                      <div>
                        <dt>Area</dt>
                        <dd>{project.area}</dd>
                      </div>
                      <div>
                        <dt>Status</dt>
                        <dd>Completed</dd>
                      </div>
                    </dl>
                    <div className="web-site-cta-row">
                      <a href="#contact" className="web-site-btn">
                        Enquire <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                      {lens === "code" && (
                        <span className="web-code-chip">48px target · focus-visible</span>
                      )}
                    </div>
                  </div>

                  <figure className="web-site-photo">
                    <Image
                      key={project.id}
                      src={project.image}
                      alt={project.alt}
                      fill
                      sizes="(max-width: 760px) 92vw, 44vw"
                    />
                    {lens === "code" && (
                      <figcaption className="web-code-media-tag">
                        &lt;img src=&quot;{project.id}.webp&quot; sizes=&quot;responsive&quot; /&gt;
                      </figcaption>
                    )}
                  </figure>
                </div>
              </div>
            </div>

            <div className="web-canvas-status" aria-live="polite">
              <span>
                {lens === "visitor" &&
                  "Visitor view — click Pine House or Villa Solis in the sample header to switch content."}
                {lens === "grid" &&
                  `Layout grid — ${currentDevice.cols} fluid columns at ${currentDevice.width} with balanced margins.`}
                {lens === "code" &&
                  "Under the hood — semantic landmarks, logical heading hierarchy, responsive WebP media and keyboard focus."}
              </span>
            </div>
          </div>
        </div>

        <ul className="web-pillars">
          {architecturePillars.map((pillar, index) => (
            <li key={pillar.title}>
              <Reveal delay={index * 0.05}>
                <h3>{pillar.title}</h3>
                <p>{pillar.note}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

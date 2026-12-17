"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { Reveal } from "../interactions";
import { webFormats, type WebFormatId } from "./content";

function FormatBlueprint({ id }: { id: WebFormatId }) {
  if (id === "company") {
    return (
      <div className="web-bp web-bp-company" aria-hidden="true">
        <div className="web-bp-nav"><span /><span /><span /></div>
        <div className="web-bp-hero">
          <div className="web-bp-lines"><i /><i /><i /></div>
          <div className="web-bp-block" />
        </div>
        <div className="web-bp-cols">
          <span /><span /><span />
        </div>
      </div>
    );
  }
  if (id === "launch") {
    return (
      <div className="web-bp web-bp-launch" aria-hidden="true">
        <div className="web-bp-nav"><span /><span /></div>
        <div className="web-bp-statement">
          <i /><i />
          <b />
        </div>
        <div className="web-bp-split">
          <span /><span />
        </div>
      </div>
    );
  }
  if (id === "commerce") {
    return (
      <div className="web-bp web-bp-commerce" aria-hidden="true">
        <div className="web-bp-nav"><span /><span /><span /></div>
        <div className="web-bp-shelf">
          <div><i /><b /></div>
          <div><i /><b /></div>
          <div><i /><b /></div>
        </div>
      </div>
    );
  }
  if (id === "app") {
    return (
      <div className="web-bp web-bp-app" aria-hidden="true">
        <div className="web-bp-sidebar"><span /><span /><span /><span /></div>
        <div className="web-bp-main">
          <div className="web-bp-metrics"><i /><i /><i /></div>
          <div className="web-bp-rows"><span /><span /><span /></div>
        </div>
      </div>
    );
  }
  return (
    <div className="web-bp web-bp-redesign" aria-hidden="true">
      <div className="web-bp-old">
        <span>Before</span>
        <i /><i />
      </div>
      <div className="web-bp-arrow">→</div>
      <div className="web-bp-new">
        <span>After</span>
        <i /><i /><i />
      </div>
    </div>
  );
}

export function WebFormats() {
  const [activeId, setActiveId] = useState<WebFormatId>("company");
  const active = webFormats.find((item) => item.id === activeId) ?? webFormats[0];

  return (
    <section id="formats" className="studio-section web-formats" aria-labelledby="web-formats-title">
      <div className="studio-frame">
        <Reveal className="studio-section-intro">
          <h2 id="web-formats-title">
            Every site has a job.<br />Pick yours.
          </h2>
          <p>
            From sharp company websites and complete redesigns to storefronts and custom web apps — we shape the build around the outcome.
          </p>
        </Reveal>

        <div className="web-format-grid">
          <div className="web-format-tabs" role="tablist" aria-label="Website formats">
            {webFormats.map((format, index) => {
              const selected = format.id === active.id;
              return (
                <button
                  key={format.id}
                  type="button"
                  role="tab"
                  id={`web-tab-${format.id}`}
                  aria-selected={selected}
                  aria-controls={`web-panel-${format.id}`}
                  className={`web-format-tab is-${format.tone}`}
                  onClick={() => setActiveId(format.id)}
                >
                  <span className="web-format-num">0{index + 1}</span>
                  <span className="web-format-name">{format.label}</span>
                </button>
              );
            })}
          </div>

          <div
            key={active.id}
            id={`web-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`web-tab-${active.id}`}
            className={`web-format-panel is-${active.tone}`}
          >
            <div className="web-format-panel-top">
              <div className="web-format-copy">
                <p className="web-format-kicker">Best for · {active.bestFor}</p>
                <h3>{active.headline}</h3>
                <p>{active.summary}</p>
              </div>
              <FormatBlueprint id={active.id} />
            </div>

            <div className="web-format-bottom">
              <ul className="web-format-list">
                {active.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="web-format-foot">
                <p className="web-format-output">{active.output}</p>
                {active.relatedLinks && active.relatedLinks.length > 0 ? (
                  <div className="web-format-links">
                    {active.relatedLinks.map((link) => (
                      <a key={link.href} className="studio-text-link" href={link.href}>
                        {link.label} <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                ) : (
                  <a className="studio-text-link" href="#contact">
                    Scope this build <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

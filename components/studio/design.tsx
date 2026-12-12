"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/lib/site";
import { WaveMark } from "./art";
import { chips, phoneStill, practices, shippedStill } from "./design-content";
import { Reveal } from "./interactions";
import { StudioShell } from "./shell";
import { StudioShot } from "./shot";

const mailto = `${SITE.emailHref}?subject=Design%20project%20with%20The%20Tech%20Tune&body=Hi%20The%20Tech%20Tune%2C%0A%0AI%E2%80%99d%20like%20to%20talk%20about%20design.%0A%0AWhat%20we%20need%3A%0A`;

export default function DesignPage() {
  const [view, setView] = useState<"sketch" | "shipped">("sketch");

  return (
    <StudioShell className="lab-page" sharePath="/design">
      <section className="lab-hero studio-section" aria-labelledby="lab-title">
        <div className="studio-frame lab-hero-grid">
          <Reveal>
            <p className="studio-hero-label"><span /> Design lab</p>
            <h1 id="lab-title">Sketch it.<br />Then ship it.</h1>
            <p>Brand identities and digital experiences, from a wire you can argue with to a screen you can try.</p>
            <a className="studio-button studio-button-coral" href={mailto}>Design with us <ArrowUpRight aria-hidden="true" size={19} /></a>
          </Reveal>
          <div className="lab-bench">
            <div className="lab-switch" role="radiogroup" aria-label="Artboard">
              <label>
                <input type="radio" name="lab-view" checked={view === "sketch"} onChange={() => setView("sketch")} />
                Sketch
              </label>
              <label>
                <input type="radio" name="lab-view" checked={view === "shipped"} onChange={() => setView("shipped")} />
                Shipped
              </label>
            </div>
            <div className="lab-board">
              {view === "sketch" ? (
                <div className="lab-wire">
                  <div className="lab-wire-bar"><WaveMark /><span>Navigation</span><span>Talk</span></div>
                  <div className="lab-wire-hero"><b>Headline</b><i>Search</i></div>
                  <div className="lab-wire-row"><span>Listing</span><span>Listing</span><span>Listing</span></div>
                  <p>Wire of a stay homepage. Labels only.</p>
                </div>
              ) : (
                <StudioShot className="lab-shipped" still={{ ...shippedStill, fit: "contain" }} priority sizes="(min-width: 760px) 48vw, 100vw" />
              )}
              <p className="lab-board-caption">{view === "sketch" ? "The structure, before the photograph." : "Vacation Saga, as it shipped."}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="lab-shelf studio-section" aria-labelledby="lab-shelf-title">
        <div className="studio-frame">
          <div className="studio-section-intro">
            <h2 id="lab-shelf-title">Specimens<br />from our system.</h2>
            <p>Type, a button, the mark and the colours this studio actually uses. Not a client&apos;s brand kit.</p>
          </div>
          <ul className="lab-specimens">
            <li>
              <p className="lab-specimen-type" aria-hidden="true">Aa</p>
              <p>Manrope, extra bold. The only face.</p>
            </li>
            <li>
              <span className="studio-button studio-button-coral lab-specimen-button" aria-hidden="true">Let&apos;s talk <ArrowUpRight size={17} /></span>
              <p>Primary button. Coral, then lime on hover.</p>
            </li>
            <li className="lab-specimen-mark">
              <span aria-hidden="true"><WaveMark /></span>
              <p>The wave mark. Coral when it is a fill, coral-type on white.</p>
            </li>
            <li className="lab-chips">
              <div>
                {chips.map((chip) => (
                  <span key={chip.name} style={{ background: chip.token }} title={chip.name} />
                ))}
              </div>
              <p>{chips.map((chip) => chip.name).join(" · ")}</p>
            </li>
          </ul>
        </div>
      </section>

      <section className="lab-devices studio-section" aria-labelledby="lab-devices-title">
        <div className="studio-frame lab-devices-grid">
          <div className="lab-desktop">
            <StudioShot className="lab-desktop-shot" still={shippedStill} sizes="(min-width: 760px) 60vw, 100vw" />
          </div>
          <div className="lab-phone">
            <StudioShot className="lab-phone-shot" still={phoneStill} sizes="240px" />
          </div>
          <div>
            <h2 id="lab-devices-title">The same stay,<br />two sizes.</h2>
            <p>Vacation Saga on a wide screen and on a phone. The layout changes. The offer does not.</p>
            <Link className="studio-text-link" href="/#work">Explore our work <ArrowUpRight aria-hidden="true" size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="lab-practices studio-section" aria-labelledby="lab-practices-title">
        <div className="studio-frame">
          <h2 id="lab-practices-title" className="studio-sr">What digital design covers</h2>
          <ol>
            {practices.map((practice) => (
              <li key={practice.title}>
                <h3>{practice.title}</h3>
                <p>{practice.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="contact" className="lab-close studio-section" aria-labelledby="lab-close-title">
        <div className="studio-frame studio-contact-grid">
          <h2 id="lab-close-title">Have an idea<br />worth seeing?</h2>
          <div className="studio-contact-aside">
            <p>Bring the rough version. We&apos;ll give it a direction you can test.</p>
            <a className="studio-button studio-button-coral" href={mailto}>Design with us <ArrowUpRight aria-hidden="true" size={19} /></a>
          </div>
        </div>
      </section>
    </StudioShell>
  );
}

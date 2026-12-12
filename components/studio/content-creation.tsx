"use client";

import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { collage, formats, frames } from "./content-creation-content";
import { Reveal } from "./interactions";
import { StudioShell } from "./shell";
import { StudioShot } from "./shot";

const mailto = `${SITE.emailHref}?subject=Content%20with%20The%20Tech%20Tune&body=Hi%20The%20Tech%20Tune%2C%0A%0AI%E2%80%99d%20like%20help%20with%20content.%0A%0AWhat%20we%20need%20written%3A%0A`;

export default function ContentCreationPage() {
  return (
    <StudioShell className="campaign-page" sharePath="/cc">
      <section className="campaign-hero" aria-labelledby="campaign-title">
        <div className="studio-frame campaign-collage">
          <StudioShot className="campaign-main" still={collage.main} priority sizes="(min-width: 760px) 62vw, 100vw" />
          <StudioShot className="campaign-top" still={collage.top} sizes="(min-width: 760px) 34vw, 100vw" />
          <Reveal className="campaign-copy">
            <p className="studio-hero-label"><span /> Words</p>
            <h1 id="campaign-title">Say it so<br />they stay.</h1>
            <p>Copy, articles and product narratives in the brand&apos;s voice, written for the page they actually live on.</p>
            <a className="studio-button studio-button-coral" href={mailto}>Start with the words <ArrowUpRight aria-hidden="true" size={19} /></a>
          </Reveal>
          <StudioShot className="campaign-phone" still={collage.phone} sizes="220px" />
        </div>
        <p className="studio-frame campaign-credit">Stills from Cords Craft and Vacation Saga. The service is the writing that sits with work like this.</p>
      </section>

      <section className="campaign-statement studio-section" aria-labelledby="campaign-statement-title">
        <div className="studio-frame studio-about-grid">
          <h2 id="campaign-statement-title">Custom to<br />the business.</h2>
          <p>Good copy removes a doubt. It says what you offer, who it is for, and what to do next, without sounding like a template.</p>
        </div>
      </section>

      <section className="campaign-formats studio-section" aria-labelledby="campaign-formats-title">
        <div className="studio-frame">
          <h2 id="campaign-formats-title">Pick a<br />format.</h2>
          <div className="campaign-mosaic">
            {formats.map((format) => (
              <a key={format.href} href={format.href}>
                <h3>{format.title}</h3>
                <p>{format.copy}</p>
                <span>Open <ArrowUpRight aria-hidden="true" size={16} /></span>
              </a>
            ))}
            <StudioShot className="campaign-cities" still={collage.cities} sizes="(min-width: 760px) 30vw, 100vw" />
          </div>
        </div>
      </section>

      <section className="campaign-frames studio-section" aria-labelledby="campaign-frames-title">
        <div className="studio-frame">
          <div className="studio-section-intro">
            <h2 id="campaign-frames-title">A frame<br />for the line.</h2>
            <p>Social and campaign crops, square on purpose. No counts, no fake applause.</p>
          </div>
          <ul>
            {frames.map((frame) => (
              <li key={frame.label}>
                <StudioShot className="campaign-frame" still={frame.still} sizes="(min-width: 760px) 28vw, 100vw" />
                <p className="campaign-frame-label">{frame.label}</p>
                <p>{frame.caption}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="studio-contact studio-section" aria-labelledby="campaign-close-title">
        <div className="studio-frame studio-contact-grid">
          <h2 id="campaign-close-title">Bring the brief.<br />We&apos;ll find the voice.</h2>
          <div className="studio-contact-aside">
            <p>A page, a product, or a run of posts. Tell us which.</p>
            <a className="studio-button studio-button-ink" href={mailto}>Start with the words <ArrowUpRight aria-hidden="true" size={22} /></a>
          </div>
        </div>
      </section>
    </StudioShell>
  );
}

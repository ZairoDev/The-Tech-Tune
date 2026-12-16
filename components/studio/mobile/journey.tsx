"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { usePhoneZoom } from "./use-phone-zoom";
import { Reveal } from "../interactions";
import { Sample, moments } from "./sample";

function PhoneArtwork() {
  return (
    <a className="studio-hero-art mobile-art" href="#why-mobile" aria-label="Tap me to try the interactive app">
      <svg className="mobile-doodles" viewBox="0 0 600 600" fill="none" aria-hidden="true">
        <path className="mobile-signal" pathLength="1" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round"
          d="M-8 271 H35 L56 226 L91 330 L126 173 L162 271 H358 C546 271 636 33 540 103 C457 163 552 354 850 251"/>
        <path className="mobile-rays" stroke="currentColor" strokeWidth="8"
          d="M187 122 l-57 -23 M206 98 l-39 -60 M231 90 l-1 -47"/>
      </svg>
      <Image src="/images/mobile/flat-white-phone.webp" width={1254} height={1254} priority unoptimized alt="" />
      <span className="mobile-stamp" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <path d="M60 0 70 14 84 5 88 22 105 20 103 37 119 43 110 57 120 70 104 77 108 94 91 93 87 111 72 103 62 120 52 105 37 115 32 98 15 101 17 84 1 78 10 63 0 51 16 43 12 27 30 27 34 10 49 18Z" />
        </svg>
        Tap me
      </span>
    </a>
  );
}

export function Journey() {
  const journey = useRef<HTMLDivElement>(null);
  usePhoneZoom(journey);
  const [index, navigate] = useState(0);
  const start = useRef<React.Touch | null>(null);
  const moment = moments[index];

  return (
    <div className="phone-journey" ref={journey}>
      <div id="why-mobile" tabIndex={-1} />
      <div className="phone-stage">
        <section className="studio-frame studio-hero mobile-hero" aria-labelledby="mobile-title">
          <Reveal className="studio-hero-copy">
            <p className="studio-hero-label"><span /> iOS &amp; Android app development</p>
            <h1 id="mobile-title">Good ideas<br />belong in<br />people’s <em>hands.<svg viewBox="0 0 280 28" aria-hidden="true">
                <path pathLength="1" d="M5 19 Q108 -2 270 9 Q164 11 75 24" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
              </svg></em></h1>
            <div className="studio-hero-details">
              <p>We design and build apps for iOS and Android, from the first sketch to launch.</p>
              <div className="studio-hero-actions">
                <a className="studio-button studio-button-ink" href="#contact">Start a project <ArrowUpRight size={19} /></a>
                <a className="studio-text-link" href="#why-mobile">Scroll to try <ArrowDownRight size={19} /></a>
              </div>
            </div>
          </Reveal>
          <PhoneArtwork />
        </section>

        <section className="mobile-demo" aria-labelledby="demo-title">
          <div className="studio-frame mobile-demo-grid">
            <div>
              <p className="studio-hero-label"><span /> Interactive demo</p>
              <h2 id="demo-title">Give it <br />a try.</h2>
              <div className="mobile-moment" key={index} aria-live="polite">
                <h3>{moment.title}</h3>
                <p>{moment.text}</p>
              </div>
            </div>
            <div className="sample" role="region" aria-label="Interactive app demo" tabIndex={-1}
              onTouchStart={e => { start.current = e.touches[0]; }}
              onTouchCancel={() => { start.current = null; }}
              onTouchEnd={e => {
                const from = start.current;
                start.current = null;
                if (!from) return;
                const to = e.changedTouches[0];
                const dx = from.clientX - to.clientX;
                if (Math.abs(dx) > Math.max(60, Math.abs(from.clientY - to.clientY))) {
                  navigate(Math.max(0, Math.min(moments.length - 1, index + Math.sign(dx))));
                }
              }}>
              <Sample active={index} navigate={navigate} />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

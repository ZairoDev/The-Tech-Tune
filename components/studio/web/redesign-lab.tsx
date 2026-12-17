"use client";

import Image from "next/image";
import { ArrowLeftRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";

const highlights = [
  { before: "Crowded nav & buried CTA", after: "Clear story & one obvious next step" },
  { before: "Heavy theme · 4.8s mobile load", after: "Lean custom code · under 1s feel" },
  { before: "Broken spacing on phones", after: "Crafted for 390px phones & desktops" },
  { before: "Risky plugin updates", after: "Clean CMS + 301 redirects protected" },
] as const;

export function WebRedesignLab() {
  const regionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [split, setSplit] = useState(46);
  const [dragging, setDragging] = useState(false);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: regionRef,
    offset: ["start end", "start 38%"],
  });
  const stageScale = useTransform(scrollYProgress, [0, 0.9], [0.9, 1]);
  const stageRotateX = useTransform(scrollYProgress, [0, 0.9], [9, 0]);
  const headingLift = useTransform(scrollYProgress, [0, 1], ["10%", "0%"]);

  const moveX = useSpring(0, { stiffness: 120, damping: 22 });
  const moveY = useSpring(0, { stiffness: 120, damping: 22 });

  const showingBefore = split >= 80;
  const showingBoth = split > 5 && split < 95;

  return (
    <section
      ref={regionRef}
      id="redesign"
      className="studio-section web-redesign"
      aria-labelledby="web-redesign-title"
    >
      <div className="studio-frame">
        <div className="studio-section-intro">
          <m.h2
            id="web-redesign-title"
            style={reduced ? undefined : { y: headingLift }}
          >
            Outgrown your<br />current site?
          </m.h2>
          <p>
            Drag the divider across a typical bloated template to reveal what a clean custom rebuild changes.
          </p>
        </div>

        <div className="web-redesign-shell">
          <div className="web-redesign-toolbar">
            <div className="web-redesign-switch" role="group" aria-label="Comparison view">
              {[
                { label: "Before", value: 100, active: split === 100 },
                { label: "Split view", value: 46, active: showingBoth },
                { label: "After · Rebuilt", value: 0, active: split === 0 },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  aria-pressed={item.active}
                  onClick={() => setSplit(item.value)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <span className={`web-redesign-pill ${showingBefore ? "is-before" : "is-after"}`}>
              {showingBefore
                ? "18 plugins · 4.8s mobile load"
                : showingBoth
                ? `Drag slider · ${100 - split}% rebuilt`
                : "Custom build · 0.7s mobile load"}
            </span>
          </div>

          <div className="web-redesign-perspective">
            <m.div
              ref={stageRef}
              className="web-redesign-stage web-split-stage"
              data-drag={dragging}
              style={
                {
                  "--split": `${split}%`,
                  "--move-x": moveX,
                  "--move-y": moveY,
                  scale: reduced ? 1 : stageScale,
                  rotateX: reduced ? 0 : stageRotateX,
                } as import("motion/react").MotionStyle
              }
              onPointerMove={(event) => {
                if (reduced || dragging || event.pointerType !== "mouse") return;
                const rect = event.currentTarget.getBoundingClientRect();
                moveX.set((event.clientX - rect.left) / rect.width - 0.5);
                moveY.set((event.clientY - rect.top) / rect.height - 0.5);
              }}
              onPointerLeave={() => {
                moveX.set(0);
                moveY.set(0);
              }}
            >
              {/* AFTER LAYER (bottom / revealed cleanly) */}
              <div className="web-split-layer web-split-after" aria-label="Rebuilt custom website">
                <div className="web-mock web-mock-after">
                  <div className="web-mock-bar is-clean">
                    <span>https://casa-studio.example</span>
                    <small>SSL · 301 Redirects Mapped</small>
                  </div>
                  <div className="web-new-nav">
                    <b>
                      Casa<span className="studio-brand-dot">.</span>
                    </b>
                    <div>
                      <span>Work</span>
                      <span>Services</span>
                      <span>Studio</span>
                    </div>
                    <span className="web-new-nav-cta">Book a call</span>
                  </div>
                  <div className="web-new-hero">
                    <div className="web-new-copy">
                      <span className="web-new-eyebrow">CUSTOM REBUILD</span>
                      <h3>Spaces shaped for natural light.</h3>
                      <p>Residential and hospitality projects designed from first sketch to handover.</p>
                      <div className="web-new-actions">
                        <span className="web-new-cta">
                          Start a project <ArrowUpRight size={14} aria-hidden="true" />
                        </span>
                        <span className="web-new-link">See 12 projects</span>
                      </div>
                    </div>
                    <div className="web-new-media">
                      <Image
                        src="/images/design/casa-campaign.webp"
                        alt="Clean rebuilt studio website hero with sunlit coastal architecture."
                        fill
                        sizes="(max-width: 760px) 100vw, 480px"
                        draggable={false}
                      />
                    </div>
                  </div>
                  <div className="web-new-foot">
                    <span>
                      <CheckCircle2 size={14} aria-hidden="true" /> Instant mobile load
                    </span>
                    <span>
                      <CheckCircle2 size={14} aria-hidden="true" /> Clear enquiry path
                    </span>
                    <span>
                      <CheckCircle2 size={14} aria-hidden="true" /> Easy CMS updates
                    </span>
                  </div>
                </div>
              </div>

              {/* BEFORE LAYER (clipped by --split) */}
              <div
                className="web-split-layer web-split-before"
                aria-label="Dated template website"
                aria-hidden={split === 0}
              >
                <div className="web-mock web-mock-before">
                  <div className="web-mock-bar">
                    <span>http://old-template-site.example</span>
                    <small>Not mobile ready</small>
                  </div>
                  <div className="web-old-nav">
                    <b>CORP THEME v4</b>
                    <div>
                      <span>Home</span>
                      <span>About Us</span>
                      <span>Services</span>
                      <span>Gallery</span>
                      <span>Blog</span>
                      <span>FAQ</span>
                      <span>Contact</span>
                    </div>
                  </div>
                  <div className="web-old-banner">
                    <span className="web-old-popup">POPUP: Subscribe for 5% off!! ×</span>
                    <p className="web-old-kicker">WELCOME TO OUR OFFICIAL WEBSITE</p>
                    <h3>We Provide High Quality Innovative Solutions For Your Needs</h3>
                    <p>
                      Click here to read more about our company history since 2014 and download our PDF brochure.
                    </p>
                    <div className="web-old-btns">
                      <span>Read More</span>
                      <span>Download PDF</span>
                      <span>Submit Form</span>
                    </div>
                  </div>
                  <div className="web-old-foot">
                    <span>⚠ Slow hero slider (3.9 MB)</span>
                    <span>⚠ Text overflows on phones</span>
                    <span>⚠ Broken contact form</span>
                  </div>
                </div>
              </div>

              {/* DRAGGABLE CURTAIN HANDLE */}
              {showingBoth && (
                <div className="web-split-divider">
                  <input
                    type="range"
                    min={8}
                    max={92}
                    value={split}
                    aria-label="Drag to compare old template and rebuilt website"
                    aria-valuetext={`${split}% before, ${100 - split}% rebuilt`}
                    onChange={(event) => setSplit(event.target.valueAsNumber)}
                    onPointerDown={(event) => {
                      event.preventDefault();
                      event.currentTarget.setPointerCapture(event.pointerId);
                      setDragging(true);
                    }}
                    onPointerMove={(event) => {
                      if (!stageRef.current || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
                      const bounds = stageRef.current.getBoundingClientRect();
                      const pct = Math.round(((event.clientX - bounds.left) / bounds.width) * 100);
                      setSplit(Math.max(8, Math.min(92, pct)));
                    }}
                    onLostPointerCapture={() => setDragging(false)}
                  />
                  <span className="web-split-knob" aria-hidden="true">
                    <ArrowLeftRight size={18} />
                  </span>
                </div>
              )}
            </m.div>
          </div>

          <ul className="web-redesign-strip">
            {highlights.map((item) => (
              <li key={item.after} className={showingBefore ? "is-before" : "is-after"}>
                <span>{showingBefore ? "Before" : "Rebuilt"}</span>
                <strong>{showingBefore ? item.before : item.after}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

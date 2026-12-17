"use client";

import Image from "next/image";
import { CheckCircle2, Code2, Globe, Layers, Rocket, Sparkles } from "lucide-react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import { webStages } from "./content";
import { NextjsLogo, OpenAILogo } from "./logos";

function StageArtifact({ stage }: { stage: number }) {
  return (
    <m.div
      key={stage}
      className={`web-proc-art is-stage-${stage}`}
      initial={{ opacity: 0.65, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="web-proc-chrome">
        <span>
          {stage === 0 && <><Layers size={14} /> 01 · Sitemap &amp; Architecture</>}
          {stage === 1 && <><Sparkles size={14} /> 02 · Interactive Visual Design</>}
          {stage === 2 && <><Code2 size={14} /> 03 · Next.js + AI Build</>}
          {stage === 3 && <><Rocket size={14} /> 04 · Live Production Launch</>}
        </span>
        <small>{stage === 3 ? "200 OK · LIVE" : `STEP 0${stage + 1} / 04`}</small>
      </div>

      {stage === 0 && (
        <div className="web-proc-body web-proc-sitemap">
          <div className="web-proc-node is-root">
            <strong>Home · Core story &amp; proof</strong>
            <span>/</span>
          </div>
          <div className="web-proc-branches">
            <div><strong>Services</strong><span>/services</span></div>
            <div><strong>Work</strong><span>/work</span></div>
            <div><strong>AI Concierge</strong><span>/api/chat</span></div>
            <div><strong>Contact</strong><span>/contact</span></div>
          </div>
          <div className="web-proc-note">
            <span>301 redirect map verified</span>
            <span>Conversion funnel locked</span>
          </div>
        </div>
      )}

      {stage === 1 && (
        <div className="web-proc-body web-proc-design">
          <div className="web-proc-design-hero">
            <div>
              <small>APPROVED PROTOTYPE</small>
              <strong>Spaces shaped for natural light.</strong>
              <span className="web-proc-btn-chip">Start a project ↗</span>
            </div>
            <div className="web-proc-design-photo">
              <Image
                src="/images/design/arch.webp"
                alt="Approved visual design frame"
                fill
                sizes="260px"
              />
            </div>
          </div>
          <div className="web-proc-swatches">
            <span className="is-ink">Ink</span>
            <span className="is-purple">Purple</span>
            <span className="is-lime">Lime</span>
            <span className="is-coral">Coral</span>
          </div>
        </div>
      )}

      {stage === 2 && (
        <div className="web-proc-body web-proc-code">
          <div className="web-proc-code-top">
            <span><NextjsLogo width={15} height={15} /> app/page.tsx</span>
            <span><OpenAILogo width={15} height={15} /> AI Streaming Ready</span>
          </div>
          <pre>
            <code>{`export async function POST(req: Request) {
  const { prompt } = await req.json();
  return streamSiteAnswer({
    model: "gpt-4o",
    sources: cmsPages,
    crmWebhook: process.env.CRM_URL,
  });
}`}</code>
          </pre>
          <div className="web-proc-note">
            <span>TypeScript strict · 0 errors</span>
            <span>Tested on iOS &amp; Android</span>
          </div>
        </div>
      )}

      {stage === 3 && (
        <div className="web-proc-body web-proc-launch">
          <div className="web-proc-live-banner">
            <Globe size={24} />
            <div>
              <strong>https://yourbrand.com</strong>
              <span>Deployed globally · SSL active · 0ms downtime</span>
            </div>
          </div>
          <ul className="web-proc-checks">
            <li><CheckCircle2 size={15} /> Core Web Vitals green on 4G mobile</li>
            <li><CheckCircle2 size={15} /> Search Console, sitemap &amp; 301s live</li>
            <li><CheckCircle2 size={15} /> Team walkthrough + 100% repo handoff</li>
          </ul>
        </div>
      )}
    </m.div>
  );
}

export function WebScrollProcess() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 42%"],
  });
  const titleLift = useTransform(scrollYProgress, [0, 1], ["12%", "0%"]);

  // Observe the reading line while scrolling — mirrors /design's Journey choreography
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    let observer: IntersectionObserver;

    function watch() {
      observer?.disconnect();
      const line = Math.round(window.innerHeight * (window.innerWidth <= 760 ? 0.6 : 0.48));
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setActive(Number((entry.target as HTMLElement).dataset.stage));
            }
          }
        },
        { rootMargin: `-${line}px 0px -${window.innerHeight - line - 2}px 0px` }
      );
      for (const child of list!.children) observer.observe(child);
    }

    watch();
    window.addEventListener("resize", watch);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", watch);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="studio-section web-scroll-process"
      aria-labelledby="web-process-title"
    >
      <div className="studio-frame">
        <div className="studio-section-intro">
          <m.h2 id="web-process-title" style={reduced ? undefined : { y: titleLift }}>
            From rough notes<br />to a live domain.
          </m.h2>
          <p>
            Scroll or tap any stage to watch a real build evolve from sitemap to live launch.
          </p>
        </div>

        <div className="web-proc-grid">
          <div className="web-proc-sticky">
            <div className="web-proc-progress" aria-hidden="true">
              {webStages.map((s, idx) => (
                <i key={s.title} data-complete={idx <= active} />
              ))}
            </div>
            <StageArtifact stage={active} />
          </div>

          <ol ref={listRef} className="web-proc-steps">
            {webStages.map((stage, index) => (
              <li
                key={stage.title}
                data-stage={index}
                data-active={active === index}
              >
                <button
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                >
                  <span>0{index + 1}</span>
                  <strong>{stage.title}</strong>
                </button>
                <p>{stage.description}</p>
                <b>{stage.output}</b>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

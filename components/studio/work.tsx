"use client";

import { ArrowUpRight } from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { WaveMark } from "./art";
import { workCta, workPanelCount, workProjects, type WorkStill } from "./portfolio-content";

gsap.registerPlugin(ScrollTrigger);

const PIN_QUERY = "(min-width: 900px) and (min-height: 700px) and (prefers-reduced-motion: no-preference) and (scripting: enabled)";

function formatCount(index: number) {
  const current = String(index + 1).padStart(2, "0");
  const total = String(workPanelCount).padStart(2, "0");
  return `${current} / ${total}`;
}

function Shot({ still, className, sizes, zoom }: { still: WorkStill; className: string; sizes: string; zoom?: { scale: number; origin: string } }) {
  return (
    <figure className={className}>
      <span className="work-shot-frame" style={zoom ? { transform: `scale(${zoom.scale})`, transformOrigin: zoom.origin } : undefined}>
        <Image
          src={still.src}
          alt={still.alt}
          fill
          sizes={sizes}
          quality={90}
          placeholder="blur"
          draggable={false}
          style={{ objectPosition: still.position }}
        />
      </span>
    </figure>
  );
}

export default function SelectedWork() {
  const rootRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLParagraphElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!root || !viewport || !track) return;

    const mm = gsap.matchMedia();

    mm.add(PIN_QUERY, () => {
      const panels = gsap.utils.toArray<HTMLElement>(".work-panel", track);
      const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      let activeIndex = 0;
      let alive = true;

      const writeCount = (index: number) => {
        if (countRef.current) countRef.current.textContent = formatCount(index);
      };

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.45,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          toggleClass: { targets: document.documentElement, className: "is-work-pinning" },
          onUpdate: (self) => {
            if (barRef.current) {
              const scale = 0.06 + self.progress * 0.94;
              barRef.current.style.transform = `scaleX(${scale})`;
            }
            const view = viewport.getBoundingClientRect();
            const focus = view.left + view.width * 0.42;
            let best = Number.POSITIVE_INFINITY;
            let next = 0;
            panels.forEach((panel, index) => {
              const rect = panel.getBoundingClientRect();
              const distance = Math.abs(rect.left + rect.width / 2 - focus);
              if (distance < best) {
                best = distance;
                next = index;
              }
            });
            if (next !== activeIndex) {
              activeIndex = next;
              writeCount(next);
            }
          },
        },
      });

      const onFocusIn = (event: FocusEvent) => {
        const target = event.target;
        if (!(target instanceof Element)) return;
        const panel = target.closest(".work-panel");
        if (!(panel instanceof HTMLElement)) return;
        const trigger = tween.scrollTrigger;
        if (!trigger) return;
        const max = distance();
        if (max <= 0) return;
        const pad = track.querySelector<HTMLElement>(".work-pad")?.offsetWidth ?? 0;
        const x = Math.min(Math.max(0, panel.offsetLeft - pad), max);
        const top = trigger.start + (trigger.end - trigger.start) * (x / max);
        window.scrollTo({ top, behavior: "auto" });
      };

      track.addEventListener("focusin", onFocusIn);
      document.fonts.ready.then(() => {
        if (alive) ScrollTrigger.refresh();
      });

      return () => {
        alive = false;
        track.removeEventListener("focusin", onFocusIn);
        document.documentElement.classList.remove("is-work-pinning");
      };
    }, root);

    return () => mm.revert();
  }, []);

  return (
    <section className="studio-work work-pin" id="work" ref={rootRef} aria-labelledby="studio-work-title">
      <header className="studio-frame work-intro">
        <div className="work-kicker">
          <p className="work-eyebrow">(03) Selected work</p>
          <div className="work-progress" aria-hidden="true">
            <div className="work-progress-track"><span ref={barRef} /></div>
            <p ref={countRef}>{formatCount(0)}</p>
          </div>
        </div>
        <div className="work-heading">
          <h2 id="studio-work-title">Products we&apos;ve<br />helped grow.</h2>
          <p>A selection of digital experiences, products and brands brought to life by The Tech Tune.</p>
        </div>
      </header>
      <div className="work-viewport" ref={viewportRef}>
        <div className="work-track" ref={trackRef}>
          <div className="work-pad" aria-hidden="true" />
          {workProjects.map((project) => (
            <article className="work-panel" key={project.id} aria-labelledby={`work-${project.id}`}>
              <div className={`work-stage tone-${project.tone} stage-${project.id}`}>
                <Shot className="work-shot work-shot-main" still={project.main} sizes="(min-width: 900px) 70vw, 92vw" />
                <Shot
                  className={`work-shot work-shot-float float-${project.floatingKind}`}
                  still={project.floating}
                  sizes={project.floatingKind === "phone" ? "(min-width: 900px) 24vw, 40vw" : "(min-width: 900px) 40vw, 70vw"}
                  zoom={project.floatingKind === "product" ? { scale: 2.7, origin: "90% 52%" } : undefined}
                />
                {project.support ? <Shot className="work-shot work-shot-support" still={project.support} sizes="(min-width: 900px) 42vw, 70vw" /> : null}
              </div>
              <footer className="work-meta">
                <h3 id={`work-${project.id}`}>{project.title}</h3>
                <p className="work-description">{project.description}</p>
                <ul className="work-services">
                  {project.services.map((service) => <li key={service}>{service}</li>)}
                </ul>
              </footer>
            </article>
          ))}
          <article className="work-panel work-cta" aria-labelledby="work-cta-title">
            <WaveMark className="work-cta-mark" />
            <div className="work-cta-copy">
              <h3 id="work-cta-title">{workCta.titleLead}<br />{workCta.titleTail}</h3>
              <p>{workCta.text}</p>
              <a className="studio-button studio-button-ink" href={workCta.href}>{workCta.action} <ArrowUpRight aria-hidden="true" size={18} /></a>
            </div>
          </article>
          <div className="work-pad" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

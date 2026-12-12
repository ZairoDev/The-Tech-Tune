"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { comparison } from "./content";
import { CrmHeading } from "./heading";

export function CRMCustomComparison() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const held = useRef(false);
  const buttons = useRef<Array<HTMLButtonElement | null>>([]);
  const pair = comparison[active];

  useEffect(() => {
    const node = root.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (held.current) return;
        setPlaying(entry.isIntersecting && entry.intersectionRatio >= 0.45);
      },
      { threshold: [0, 0.45, 1] },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setActive((index) => (index + 1) % comparison.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [playing]);

  function hold(index: number, focus = false) {
    held.current = true;
    setPlaying(false);
    setActive(index);
    if (focus) buttons.current[index]?.focus();
  }

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    const last = comparison.length - 1;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? (active + 1) % comparison.length
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? (active + last) % comparison.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    hold(next, true);
  }

  return (
    <section id="custom" className="studio-section" aria-labelledby="crm-custom-title">
      <div className="studio-frame">
        <CrmHeading
          id="crm-custom-title"
          title={<>Your business isn’t<br />off the shelf.</>}
          accent="Your CRM shouldn’t be either."
          copy="A general CRM is built for many businesses. A custom one is built for yours."
        />
        <div className="crm-duel" ref={root} onKeyDown={onKey}>
          <div className="crm-duel-list" role="listbox" aria-label="General CRM" aria-orientation="vertical">
            {comparison.map((item, index) => {
              const selected = index === active;
              return (
                <button
                  key={item.custom}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  ref={(node) => {
                    buttons.current[index] = node;
                  }}
                  onClick={() => hold(index)}
                  onMouseEnter={() => hold(index)}
                  onFocus={() => hold(index)}
                >
                  <em>General</em>
                  <span>{item.general}</span>
                  <span className="studio-sr">{item.custom}</span>
                </button>
              );
            })}
          </div>
          <div className="crm-duel-stage" data-tone={active % 2 === 0 ? "lime" : "purple"} aria-live={playing ? "off" : "polite"}>
            <div className="crm-duel-meter" aria-hidden="true">
              {comparison.map((item, index) => (
                <i key={item.custom} data-on={index === active ? "" : undefined} />
              ))}
            </div>
            <p key={pair.custom} className="crm-duel-line">
              <span>Custom</span>
              {pair.custom}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

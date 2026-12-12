"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { CrmHeading } from "./heading";

const scraps = [
  { id: "sheet", label: "Spreadsheet", detail: "Names and numbers in a grid", home: "Becomes the report", sx: "3%", sy: "16%", sr: "-8deg", ax: "74%", ay: "22%" },
  { id: "mail", label: "Email thread", detail: "The latest reply, in an inbox", home: "Becomes the history", sx: "62%", sy: "8%", sr: "6deg", ax: "27%", ay: "22%" },
  { id: "chat", label: "WhatsApp", detail: "A message on one phone", home: "Joins the history", sx: "66%", sy: "54%", sr: "-4deg", ax: "27%", ay: "54%" },
  { id: "note", label: "Sticky note", detail: "Call them back", home: "Becomes a task", sx: "6%", sy: "60%", sr: "8deg", ax: "50.5%", ay: "22%" },
  { id: "missed", label: "Missed follow-up", detail: "No owner, no date", home: "Gets an owner", sx: "34%", sy: "36%", sr: "-12deg", ax: "3.5%", ay: "22%" },
] as const;

export function CRMTransformation() {
  const stage = useRef<HTMLDivElement>(null);
  const touched = useRef(false);
  const [assembled, setAssembled] = useState(false);

  useEffect(() => {
    const node = stage.current;
    if (!node || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting || touched.current) return;
      setAssembled(true);
      observer.disconnect();
    }, { threshold: 0.45 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  function toggle() {
    touched.current = true;
    setAssembled((value) => !value);
  }

  return (
    <section id="shift" className="studio-section crm-shift-section" aria-labelledby="crm-shift-title">
      <div className="studio-frame">
        <CrmHeading
          id="crm-shift-title"
          title={<>Less chasing.<br />More closing.</>}
          copy="The same work, first in five places, then on one record."
        />
        <div className={`crm-shift${assembled ? " is-assembled" : ""}`}>
          <div className="crm-shift-bar">
            <p aria-live="polite">{assembled ? "After. One record, with an owner." : "Before. Five places, and no shared owner."}</p>
            <button type="button" className="crm-shift-toggle" onClick={toggle}>{assembled ? "Scatter it again" : "Assemble the desk"}</button>
          </div>
          <div className="crm-shift-stage" ref={stage}>
            <Image
              className="crm-shift-photo"
              src="/images/crm/workflow-editorial.jpg"
              alt=""
              fill
              sizes="(max-width: 760px) 100vw, 90vw"
            />
            <div className="crm-shift-photo-wash" aria-hidden="true" />
            <div className="crm-shift-frame" aria-hidden="true">
              <header>TuneDesk</header>
              <div className="crm-shift-cols"><span>Owner</span><span>History</span><span>Tasks</span><span>Report</span></div>
            </div>
            {scraps.map((scrap) => {
              const style = {
                "--x": assembled ? scrap.ax : scrap.sx,
                "--y": assembled ? scrap.ay : scrap.sy,
                "--r": assembled ? "0deg" : scrap.sr,
              } as CSSProperties;
              return (
                <article key={scrap.id} className={`crm-scrap crm-scrap-${scrap.id}`} style={style}>
                  <p className="crm-scrap-label">{scrap.label}</p>
                  <p>{scrap.detail}</p>
                  <p className="crm-scrap-home">{scrap.home}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

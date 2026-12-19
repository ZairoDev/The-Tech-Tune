"use client";

import Image from "next/image";
import { Check, Pause, Play, Rocket, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { launchChecklist } from "./content";

const rows = [
  [
    ["next", "Next.js"], ["react", "React"], ["openai", "OpenAI"], ["typescript", "TypeScript"],
    ["claude", "Anthropic"], ["motion", "Framer"], ["gemini", "Gemini"], ["vercel", "Vercel"],
    ["tailwind", "Tailwind CSS"], ["milvus", "Milvus"], ["langchain", "LangChain"],
  ],
  [
    ["stripe", "Stripe"], ["whatsapp", "WhatsApp"], ["supabase", "Supabase"], ["sanity", "Sanity"],
    ["mailchimp", "Mailchimp"], ["node", "Node.js"], ["razorpay", "Razorpay"], ["meta", "Meta"],
    ["postgres", "PostgreSQL"], ["analytics", "Google Analytics"],
  ],
];

export function WebTechShowcase() {
  const [paused, setPaused] = useState(false);
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="hub-resources">
      <section className="tool-wall" aria-labelledby="tool-title" data-paused={paused} data-expanded={expanded}>
        <div className="tool-heading">
          <h3 id="tool-title">Tools we work with</h3>
          <div className="tool-controls">
            <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
              {expanded ? "Show marquee" : "View all"}
            </button>
            {!expanded && (
              <button type="button" onClick={() => setPaused(!paused)}
                aria-label={paused ? "Play logo marquee" : "Pause logo marquee"}>
                {paused ? <Play size={17} /> : <Pause size={17} />}
              </button>
            )}
          </div>
        </div>
        <div className="tool-window">
          {rows.map((row, i) => (
            <div className="tool-track" key={i}>
              {[false, true].map(copy => (
                <ul key={String(copy)} aria-hidden={copy}>
                  {row.map(([icon, name]) => (
                    <li key={icon}>
                      <Image src={`/images/web/brands/${icon}.svg`} width={40} height={40} alt="" loading="eager" unoptimized />
                      {name}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      </section>
      <LaunchChecklist />
    </div>
  );
}

const checklistKey = "studio:launch-checklist:v1";

function LaunchChecklist() {
  const [checked, setChecked] = useState<string[]>([]);
  const complete = checked.length === launchChecklist.length;

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(checklistKey) ?? "[]");
      if (Array.isArray(saved)) {
        setChecked(launchChecklist.map(item => item.id).filter(id => saved.includes(id)));
      }
    } catch {
      // The checklist also works when browser storage is unavailable.
    }
  }, []);

  function update(next: string[]) {
    setChecked(next);
    try {
      if (next.length) localStorage.setItem(checklistKey, JSON.stringify(next));
      else localStorage.removeItem(checklistKey);
    } catch {
      // Keep this session's progress in memory.
    }
  }

  return (
    <section className="launch-sheet" aria-labelledby="launch-title" data-complete={complete}>
      <div className="launch-heading">
        <h3 id="launch-title">What’s included at launch</h3>
        <p>Tick off each item as you review your site.</p>
      </div>
      <ul className="launch-list">
        {launchChecklist.map(({ id, title, detail }) => {
          const done = checked.includes(id);
          return (
            <li key={id}>
              <label>
                <input type="checkbox" checked={done} onChange={() =>
                  update(done ? checked.filter(value => value !== id) : [...checked, id])
                } />
                <span className="launch-box" aria-hidden="true"><Check size={21} strokeWidth={3} /></span>
                <span><strong>{title}</strong>{detail}</span>
              </label>
            </li>
          );
        })}
      </ul>
      <div className="launch-progress">
        <span role="status">
          <Rocket size={21} aria-hidden="true" />
          {complete ? "All checks complete" : `${checked.length} of ${launchChecklist.length} checked`}
        </span>
        <div className="launch-track" aria-hidden="true">
          <div style={{ transform: `scaleX(${checked.length / launchChecklist.length})` }} />
        </div>
        <button type="button" disabled={!checked.length} onClick={() => update([])}>
          <RotateCcw size={16} aria-hidden="true" /> Reset
        </button>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { brands, services } from "./design-content";

export function Photo({
  name,
  alt = "",
  priority = false,
}: {
  name: string;
  alt?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={`/images/design/${name}.webp`}
      alt={alt}
      fill
      priority={priority}
      sizes="(max-width: 760px) 94vw, (min-width: 1500px) 720px, 50vw"
    />
  );
}

export function Choices({
  names,
  selected,
  select,
  label,
}: {
  names: readonly string[];
  selected: number;
  select: (index: number) => void;
  label: string;
}) {
  return (
    <div className="ds-options" role="group" aria-label={label}>
      {names.map((name, i) => (
        <button type="button" key={name} aria-pressed={selected === i} onClick={() => select(i)}>
          {name}
        </button>
      ))}
    </div>
  );
}

function Demo({ action, children }: { action: string; children: ReactNode }) {
  return (
    <>
      {children}
      <span className="ds-demo-action">
        {action} <ArrowUpRight size={16} />
      </span>
    </>
  );
}

export function Pocket({ balance = 640 }: { balance?: number }) {
  return (
    <div className="ds-pocket">
      <div>
        <b>◒ Pocket</b>
        <span>My goals</span>
      </div>
      <p>Summer fund</p>
      <strong>£{balance}</strong>
      <span> of £1,000</span>
      <div className="ds-progress">
        <i style={{ width: balance / 10 + "%" }} />
      </div>
      <div>
        <span>Left to save</span>
        <b>£{1000 - balance}</b>
      </div>
    </div>
  );
}

export function Chart({ month = false, plain = false }: { month?: boolean; plain?: boolean }) {
  return (
    <div className="ds-chart">
      <div>
        Net sales <b>{month ? "30 days" : "7 days"}</b>
      </div>
      <strong>{month ? "£48,760" : "£12,480"}</strong>
      <div className="ds-bars">
        {(month ? [28, 58, 35, 51, 48, 63, 80, 75, 96, 83] : [33, 56, 45, 67, 92, 71, 100]).map((v, i) => (
          <i key={i} style={{ height: v + "%", background: plain ? "var(--studio-ink)" : undefined }} />
        ))}
      </div>
      <div>
        Orders <b>{month ? 812 : 208}</b>
      </div>
    </div>
  );
}

function ServiceDemo({ index }: { index: number }) {
  const [step, setStep] = useState(0);
  const changed = step % 2 === 1;
  const names = [
    "View identity",
    "Open project",
    "Add £50",
    "Show 30 days",
    "Switch to square",
    "Replay motion",
  ];
  const back = [
    "View packaging",
    "Back to practice",
    "Reset demo",
    "Show 7 days",
    "Switch to poster",
    "Replay motion",
  ];
  return (
    <button className="ds-demo" data-demo={index} data-active={changed} onClick={() => setStep(step + 1)}>
      <Demo action={(changed ? back : names)[index]}>
        {index === 0 &&
          (!changed ? (
            <Photo name="roast" alt="Dayo coffee packaging" />
          ) : (
            <div className="ds-logo-art">
              <strong>DAYO</strong>
              <span>WHOLE BEAN COFFEE　/　250 G</span>
            </div>
          ))}
        {index === 1 && (
          <div className="ds-arch" key={step}>
            <Photo name="arch" />
            <b>Forma®</b>
            <strong>{changed ? "Pine House" : "Architecture"}</strong>
            <span>{changed ? "Concrete, oak, glass · 218 m²" : "Selected projects　↗"}</span>
          </div>
        )}
        {index === 2 && <Pocket balance={changed ? 690 : 640} />}
        {index === 3 && <Chart month={changed} />}
        {index === 4 && (
          <div className="ds-poster">
            <Photo name="fashion" />
            <b>RELAY</b>
            <strong>Move first.</strong>
          </div>
        )}
        {index === 5 && (
          <div className="ds-kinetic" key={step}>
            {"Tune.".split("").map((l, i) => (
              <span key={i} style={{ animationDelay: i * 0.09 + "s" }}>
                {l}
              </span>
            ))}
          </div>
        )}
      </Demo>
    </button>
  );
}

export function Explorer({ selected, select }: { selected: number; select: (index: number) => void }) {
  const [name, title, copy, output] = services[selected];
  return (
    <>
      <div className="ds-services">
        <div className="ds-service-list" role="group" aria-label="Design services">
          {services.map(([label], i) => (
            <button key={label} aria-pressed={selected === i} onClick={() => select(i)}>
              {label}
              <ArrowDownRight size={22} />
            </button>
          ))}
        </div>
        <div className="ds-service-work" key={name}>
          <ServiceDemo index={selected} />
          <div className="ds-caption" aria-live="polite">
            <h3>{title}</h3>
            <div>
              <p>{copy}</p>
              <b>{output}</b>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export function BrandLab() {
  const [choice, setChoice] = useState(3);
  const [, style, tag, description] = brands[choice];
  return (
    <div className="ds-brand" data-look={style}>
      <div className="ds-deck">
        {brands.map(([label, image], i) => {
          const slot = (i - choice + brands.length) % brands.length;
          return (
            <button
              key={label}
              className="ds-pack"
              data-slot={slot}
              aria-label={slot === 0 ? "Next coffee design" : "Choose " + label}
              onClick={() => setChoice(slot === 0 ? (choice + 1) % brands.length : i)}
            >
              <Photo name={image} alt={label + " Dayo packaging, coffee cup and stationery"} />
            </button>
          );
        })}
      </div>
      <div className="ds-brand-controls">
        <Choices
          label="Brand personality"
          names={brands.map((b) => b[0])}
          selected={choice}
          select={setChoice}
        />
        <div key={style} className="ds-brand-preview" data-ui>
          <div>
            <b>Dayo</b>
            <span>Shop　　　 About　　 Bag (0)</span>
          </div>
          <strong>{tag}</strong>
          <span>Whole bean coffee　 /　250 g</span>
          <div className="ds-social">
            <b>Dayo</b>
            <span>
              @dayocoffee
              <br />
              Fresh roast. Friday, 9 am.
            </span>
          </div>
        </div>
        <p aria-live="polite">{description}</p>
      </div>
    </div>
  );
}

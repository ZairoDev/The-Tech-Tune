"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Check, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { startingPoints } from "./content";

type Path = (typeof startingPoints)[number]["id"];

const destinations = [
  { title: "Riviera", photo: "riviera", detail: "Beach days" },
  { title: "Amalfi", photo: "coast", detail: "Cliffside cafés" },
  { title: "Positano", photo: "casa-campaign", detail: "Sunset stays" },
];

function SitePreview({ path }: { path: Path }) {
  const [choice, setChoice] = useState(0);
  const destination = destinations[choice];
  const [size, setSize] = useState("M");
  const [added, setAdded] = useState(false);
  const coffee = path === "scratch";
  const travel = path === "redesign";
  const photo = coffee ? (choice ? "luxury" : "minimal") : travel ? destination.photo : "velocity";
  const title = coffee ? (choice ? "Guatemala" : "Ethiopia") : travel ? destination.title : "Wind shell";
  const brand = coffee ? "Dayo." : travel ? "Away." : "Velocity.";

  return (
    <div className="web-sample" role="group" aria-label={`${brand} Interactive website example`}>
      <div className="web-sample-art">
        <Image key={photo} src={`/images/design/${photo}.webp`} fill unoptimized alt="" />
        {!coffee && <span className="web-sample-brand">{brand}</span>}
        {travel && <strong key={title}>{title}</strong>}
        {!coffee && !travel && <strong>In<br />motion</strong>}
      </div>
      <div className="web-sample-controls">
        <div aria-live="polite">
          <span>{coffee ? "Whole bean" : travel ? "Explore Italy" : added ? "Added to bag" : "Choose size"}</span>
          <b>{travel ? <><span className="studio-sr">{title} </span>{destination.detail}</> : added ? `${title} · ${size}` : title}</b>
        </div>
        {coffee ? (
          <div role="group" aria-label="Choose a roast">
            {["Medium", "Dark"].map((roast, i) => (
              <button key={roast} type="button" aria-pressed={choice === i} onClick={() => setChoice(i)}>{roast}</button>
            ))}
          </div>
        ) : travel ? (
          <div>
            <button type="button" aria-label="Previous destination" onClick={() => setChoice((choice + destinations.length - 1) % destinations.length)}><ArrowLeft size={20} /></button>
            <button type="button" aria-label="Next destination" onClick={() => setChoice((choice + 1) % destinations.length)}><ArrowRight size={20} /></button>
          </div>
        ) : (
          <div role="group" aria-label="Try the quick shop">
            {["S", "M", "L"].map(option => (
              <button type="button" key={option} aria-pressed={size === option} onClick={() => { setSize(option); setAdded(false); }}>{option}</button>
            ))}
            <button type="button" aria-label={added ? "Remove from sample bag" : "Add to sample bag"} onClick={() => setAdded(!added)}>
              {added ? <Check size={18} /> : <ShoppingBag size={18} />}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function WebStartingPoints() {
  const [active, setActive] = useState(0);
  const item = startingPoints[active];
  const LinkIcon = item.href === "#contact" ? ArrowUpRight : ArrowDownRight;

  return (
    <section id="starting-points" className="studio-section web-starts" aria-labelledby="web-starts-title">
      <div className="studio-frame">
        <div className="studio-section-intro">
          <h2 id="web-starts-title">Where are you<br />starting from?</h2>
          <p>Pick the path that fits your site. Try the example to see what we could build together.</p>
        </div>
        <div className="web-paths" data-path={item.id}>
          <div className="web-path-picker" role="group" aria-label="Choose a starting point">
            {startingPoints.map((point, i) => (
              <button key={point.id} type="button" aria-pressed={active === i} aria-controls="web-path-example" onClick={() => setActive(i)}>
                <span>0{i + 1}</span>{point.tag}<ArrowDownRight size={22} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div id="web-path-example">
            <div className="web-path-panel" key={item.id}>
              <SitePreview path={item.id} />
              <div className="web-path-copy">
                <h3 aria-live="polite">{item.title}</h3>
                <p>{item.lead}</p>
                <ul>{item.steps.map(step => <li key={step}>{step}</li>)}</ul>
                <a className="studio-text-link" href={item.href}>{item.action} <LinkIcon size={18} aria-hidden="true" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

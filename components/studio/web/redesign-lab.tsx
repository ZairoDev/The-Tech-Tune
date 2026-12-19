"use client";

import Image from "next/image";
import { ArrowLeftRight, ArrowUpRight, Columns2, Menu } from "lucide-react";
import { useState, type CSSProperties } from "react";

const views = [
  { name: "Before", position: 100 },
  { name: "Split view", position: 50 },
  { name: "After", position: 0 },
];

export function WebRedesignLab() {
  const [split, setSplit] = useState(50);
  const [dragging, setDragging] = useState(false);
  const current = split === 100 ? "Before" : split === 0 ? "After" : "Split view";

  return (
    <section id="redesign" className="studio-section web-redesign" aria-labelledby="web-redesign-title">
      <div className="studio-frame">
        <div className="studio-section-intro">
          <h2 id="web-redesign-title">Same studio.<br />New perspective.</h2>
          <p id="redesign-description">
            Drag the divider to see how a redesign puts the architecture front and centre.
          </p>
        </div>
        <div className="web-compare" style={{ "--cut": `${split}%` } as CSSProperties} data-dragging={dragging}>
          <div className="forma-new" aria-hidden="true">
            <Image src="/images/design/arch.webp" alt="" fill unoptimized draggable={false} />
            <div className="forma-top">
              <b>Forma</b>
              <span>Menu <Menu size={20} /></span>
            </div>
            <div className="forma-bottom">
              <div>
                <small>01 / 06</small>
                <b>Pine House</b>
                <span>View project <ArrowUpRight size={17} /></span>
              </div>
              <strong>Forma.</strong>
            </div>
          </div>

          <div className="forma-old" aria-hidden="true">
            <div className="forma-top">
              <b>Forma Architects</b>
              <span>Home　 Studio　 Projects　 News　 Contact</span>
            </div>
            <div className="forma-photo">
              <Image src="/images/design/arch.webp" alt="" fill unoptimized draggable={false} />
            </div>
            <div className="forma-intro">
              <div>
                <b>Our studio</b>
                <p>We design homes and workspaces.</p>
                <span>More about us</span>
              </div>
              <div>
                <b>Latest projects</b>
                <p>Explore Pine House in the woods.</p>
                <span>Project archive</span>
              </div>
            </div>
          </div>
          <input type="range" min="0" max="100" value={split}
            aria-label="Compare Forma’s original and redesigned websites"
            aria-describedby="redesign-description"
            aria-valuetext={`${split}% original, ${100 - split}% redesigned`}
            onPointerDown={() => setDragging(true)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onChange={event => setSplit(event.currentTarget.valueAsNumber)} />
          <div className="web-compare-line" aria-hidden="true" />
          <span className="web-compare-grip" aria-hidden="true"><ArrowLeftRight size={22} /></span>
        </div>

        <div className="web-compare-footer">
          <div role="group" aria-label="Comparison view">
            {views.map(view => (
              <button key={view.name} type="button" aria-pressed={current === view.name}
                onClick={() => setSplit(view.position)}>
                {view.position === 50 && <Columns2 size={16} aria-hidden="true" />}{view.name}
              </button>
            ))}
          </div>
          <a className="studio-text-link" href="#contact">Redesign my site <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

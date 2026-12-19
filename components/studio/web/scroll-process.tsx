"use client";

import Image from "next/image";
import { ArrowRight, Check, Code2, Globe, Minus, MousePointer2, Pencil, Plus, ShoppingBag, SwatchBook } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { webStages } from "./content";

const icons = [Pencil, SwatchBook, Code2, Globe];
const positions = [0.04, 0.36, 0.68, 1];
const clamp = (value: number) => Math.max(0, Math.min(value, 1));

function Sketch() {
  return (
    <div className="build-sketch" aria-hidden="true">
      <div className="build-plan">
        <svg viewBox="0 0 480 320" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          <path pathLength="1" d="M29 53 Q191 50 378 56 M28 61L368 59 M29 105Q182 102 283 107 M29 113L277 110" strokeWidth="14" />
          <path pathLength="1" d="M24 154Q177 149 349 153 M26 171L287 170 M28 192L216 188" />
          <path pathLength="1" d="M26 231L206 232L207 285L23 287L26 228M42 258L126 257M156 258H186L175 247M186 258L174 269" />
          <path pathLength="1" d="M354 201Q335 270 227 258L245 246M228 259L244 273" />
        </svg>
      </div>
      <div className="build-plan">
        <svg viewBox="0 0 480 370" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
          <g transform="rotate(-5 190 180)">
            <path pathLength="1" d="M70 35L304 32L299 70L312 318L64 324L78 75Z M76 54L300 51M75 65L296 62M74 303L293 299" />
            <path pathLength="1" d="M98 95Q177 91 264 94M100 104L256 102" strokeWidth="8" />
            <path pathLength="1" d="M126 214Q112 145 181 144C258 141 254 265 180 260Q138 259 126 214ZM150 194Q161 172 169 194M191 194Q202 173 209 195M156 214Q180 247 208 211M181 132V119M123 153L110 136M240 154L252 137M109 189L93 187M252 191L268 189" />
          </g>
          <path pathLength="1" fill="var(--studio-cream)" d="M281 160L427 157L402 334Q348 344 306 334ZM270 160L273 140L433 137L439 158Z M282 139L289 124L419 122L428 138Z" />
          <path pathLength="1" d="M292 210L416 207M301 295L408 292M329 248Q349 277 377 246M336 233L338 236M364 232L365 235M368 91L369 57M398 102L422 76M337 99L316 77" />
        </svg>
      </div>
    </div>
  );
}

function CoffeeShop({ stage }: { stage: number }) {
  const [bags, setBags] = useState(0);
  return (
    <div className="build-shop" inert={stage !== 3}>
      <div className="build-copy">
        <strong>
          Rise &amp; <br />grind.
          {stage === 1 && <span className="build-selection" aria-hidden="true"><MousePointer2 size={30} fill="currentColor" /></span>}
        </strong>
        <p>Daybreak blend · 250 g</p>
        {bags === 0 ? (
          <button className="studio-button studio-button-ink" type="button" onClick={() => setBags(1)}>
            Add to bag <ArrowRight size={18} aria-hidden="true" />
          </button>
        ) : (
          <div className="build-cart">
            <button type="button" aria-label="Remove a bag" onClick={() => setBags(bags - 1)}><Minus size={17} /></button>
            <span role="status">{bags} in bag</span>
            <button type="button" aria-label="Add another bag" onClick={() => setBags(bags + 1)}><Plus size={17} /></button>
          </div>
        )}
      </div>
      <div className="build-product">
        <Image src="/images/design/playful.webp" alt="Dayo coffee beans and a takeaway cup" fill unoptimized />
      </div>
      <div className="build-nav"><b>Dayo.</b><span><ShoppingBag size={17} aria-hidden="true" /> Bag ({bags})</span></div>
    </div>
  );
}

export function WebScrollProcess() {
  const track = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState(0);

  // Each layer has its own interval. The same timeline runs backwards on scroll-up.
  function draw(progress: number) {
    const style = pin.current!.style;
    const range = (start: number, end: number) => clamp((progress - start) / (end - start));
    style.setProperty("--progress", String(clamp(progress / .92)));
    style.setProperty("--draw", String(1 - range(-.35, 0)));
    style.setProperty("--reveal", range(.12, .32) * 100 + "%");
    style.setProperty("--code", (range(.43, .55) - range(.73, .85)) * 100 + "%");
    style.setProperty("--typed", range(.49, .645) * 100 + "%");
    setStage(progress < .2 ? 0 : progress < .49 ? 1 : progress < .82 ? 2 : 3);
  }

  useEffect(() => {
    const rail = track.current!;
    const panel = pin.current!;
    let frame = 0;
    const update = () => {
      frame = 0;
      const length = rail.offsetHeight - panel.offsetHeight;
      if (length <= 0) return;
      const progress = -rail.getBoundingClientRect().top / length;
      draw(progress);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = new ResizeObserver(schedule);
    resize.observe(rail);
    resize.observe(panel);
    window.addEventListener("scroll", schedule, { passive: true });
    update();
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  function jump(index: number) {
    const rail = track.current!;
    const distance = rail.offsetHeight - pin.current!.offsetHeight;
    if (!distance) {
      draw(positions[index]);
      return;
    }
    window.scrollTo({ top: window.scrollY + rail.getBoundingClientRect().top + distance * positions[index], behavior: "smooth" });
  }

  const Icon = icons[stage];
  return (
    <section id="process" className="studio-section web-scroll-process" aria-labelledby="web-process-title">
      <div className="studio-frame">
        <div className="studio-section-intro">
          <h2 id="web-process-title">From sketch<br />to storefront.</h2>
          <p>Follow a coffee shop’s website from the first sketch to a working shopping bag.</p>
        </div>
        <div className="build-track" ref={track}>
          <div className="build-pin" ref={pin} data-stage={stage}>
            <div className="build-steps" role="group" aria-label="Website build stages">
              {webStages.map((item, index) => (
                <button key={item.title} type="button" aria-pressed={stage === index} onClick={() => jump(index)}>
                  <span>0{index + 1}</span>{item.title}
                </button>
              ))}
            </div>
            <div className="build-window">
              <div className="build-bar">
                <span><Icon size={17} aria-hidden="true" />{webStages[stage].output}</span>
                {stage === 3 && <span><Check size={16} /> Live demo</span>}
              </div>
              <div className="build-canvas">
                <CoffeeShop stage={stage} />
                <Sketch />
                <div className="build-code" aria-hidden="true">
                  <strong>Storefront.tsx</strong>
                  <pre><code><b>const</b> [bags, setBags] = useState(0);{"\n\n"}<b>function</b> addToBag() {"{"}{"\n"}  setBags(count =&gt; count + 1);{"\n"}{"}"}{"\n\n"}<em>&lt;button</em> onClick={"{addToBag}"}<em>&gt;</em>{"\n"}  Add to bag{"\n"}<em>&lt;/button&gt;</em></code></pre>
                </div>
              </div>
            </div>
            <p className="build-caption" key={stage}>{webStages[stage].description}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Minus, Pause, Play, Plus, RotateCcw, ChevronLeft, ChevronRight, ImageIcon, MousePointer2, Square, SlidersHorizontal, Terminal } from "lucide-react";
import { WaveMark } from "../art";

const unitPrice = 180;
const total = (quantity: number) => unitPrice * quantity;
const limitQuantity = (value: number) => Math.min(9, Math.max(1, value));
const checks = [
  { label: "One coffee · ₹180", passed: total(1) === 180 },
  { label: "Two coffees · ₹360", passed: total(2) === 360 },
  { label: "Minimum order · 1", passed: limitQuantity(0) === 1 },
];

const stages = [
  {
    name: "Sketch",
    steps: [
      ["Brief", "A regular wants a flat white before work. How few taps can it take?"],
      ["First pass", "Draw the drink, the price and one clear way to order."],
      ["Revision", "What if they’re buying for a friend? Add a quantity control."],
    ],
  },
  {
    name: "Layout",
    steps: [
      ["Photo", "Frame the drink first so people can recognise their usual."],
      ["Quantity", "Give each button enough room for a thumb, even on a small phone."],
      ["Order button", "Keep the price and the final tap together at the bottom."],
    ],
  },
  {
    name: "Build",
    steps: [
      ["Product", "Load the coffee photo, name and price from the menu."],
      ["Controls", "Connect the buttons. Try adding a coffee and watch the number change."],
      ["Total", "Multiply the price by the quantity. Try a different order to check the maths."],
    ],
  },
  {
    name: "Launch",
    steps: [
      ["Test", "Check the totals and make sure the order can’t drop below one coffee."],
      ["Store listing", "Prepare the app icon, description and screenshots for review."],
      ["Release", "Open the finished app and try an order. This is a demo, so nothing gets sent."],
    ],
  },
];

function PencilSketch() {
  return (
    <svg className="draft-pencil" viewBox="0 0 264 560" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path pathLength="1" d="M15 2Q125 6 247 2Q263 1 261 20L263 321 260 543Q260 559 245 556Q130 560 20 557Q0 559 3 537L1 273 5 24Q3 4 24 3" />
      <path pathLength="1" d="M20 39h8l5-10 7 20 8-26 6 15h12m39-22 56 1M18 69Q116 73 244 68L246 274 20 278Z" />
      <path pathLength="1" d="M66 154Q71 252 130 244Q175 237 181 156M66 152C68 119 181 121 181 153S61 186 66 152M182 161C232 132 218 214 170 203M73 161Q126 130 172 162M89 230C-13 252 226 277 202 239L171 228M108 116C91 103 128 91 109 79M132 119C115 100 151 98 140 83" />
      <path pathLength="1" d="M21 335 23 298h21m-21 16 15-1m16-19-4 40m23-17q-14-13-15 9t14-6l-1 14m16-32-3 31m-6-19 19-3m13 3 4 20 9-18 4 17 9-21m9-16-4 37q12-37 15 0m10-19-1 18m1-28v-1m15-5-2 34m-7-20 19-2m2 14q26-5 14-12t-15 8q0 19 17 8" />
      <path pathLength="1" d="M22 353l106 2M19 362l87-1M20 455l58 1m107-1 53-2M21 484l222-2 2 53-224-2zM42 505l76 2m-76 9 50-2m112 5 19-20m-15 0h16v16" />
      <path pathLength="1" className="draft-added" d="M20 406l77-2m53 2h16m26-11 1 21m33-12h16m-8-8v16" />
      <path pathLength="1" strokeWidth="1.1" opacity=".55" d="M-6 72 257 65M13 280l244-5M16 63l7 228M249 59l-5 236M10 485l242-5M28 490l-5 33 17-36-7 13m198 21 10-23-5 29M59 155q1-37 80-30m-72 44q14 81 63 79" />
    </svg>
  );
}

type SceneProps = {
  stage: number;
  beat: number;
  jump: (frame: number) => void;
  quantity: number;
};

function StoreListing({ release }: { release: () => void }) {
  return (
    <div className="draft-listing">
      <div className="listing-name">
        <WaveMark />
        <div><strong>Sample</strong><span>Food &amp; drink</span></div>
      </div>
      <p>Order your usual coffee before you leave home.</p>
      <div className="listing-shot">
        <Image src="/images/mobile/flat-white.webp" alt="" fill unoptimized />
        <strong>Skip the queue.</strong>
      </div>
      <button type="button" className="studio-button studio-button-ink" onClick={release}>
        Release demo <ArrowUpRight size={16} />
      </button>
    </div>
  );
}

function CoffeePreview({ stage, beat, jump, quantity, setQuantity }: SceneProps & { setQuantity: (value: number) => void }) {
  const [ordered, setOrdered] = useState(false);
  if (ordered && (stage !== 3 || beat !== 2)) setOrdered(false);
  const built = (stage === 2 && beat >= 1) || (stage === 3 && beat === 2);
  const receipt = stage === 3 && beat === 2 && ordered;
  const stop = () => jump(stage * 3 + beat);

  const selection = (
    <span className="draft-selection" aria-hidden="true">
      <i /><i /><i /><i /><MousePointer2 size={21} fill="currentColor" />
    </span>
  );

  function change(delta: number) {
    stop();
    setOrdered(false);
    setQuantity(limitQuantity(quantity + delta));
  }

  return (
    <>
      <svg className="draft-grid" width="100%" height="100%" aria-hidden="true">
        <defs><pattern id="draft-dots" width="19" height="19" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor" /></pattern></defs>
        <rect width="100%" height="100%" fill="url(#draft-dots)" />
      </svg>
      <svg className="draft-marks" viewBox="0 0 540 600" fill="none" stroke="currentColor" aria-hidden="true">
        <path className="draft-correction" pathLength="1" strokeWidth="3" strokeLinecap="round" d="M405 405C449 358 323 338 295 382S361 443 407 397Q418 383 406 373M419 362Q478 360 481 278M413 362l20-13m-20 13 17 12" />
        <path className="draft-rays" strokeWidth="7" d="M409 79l22-50m-6 62 46-31m-37 49 38-4M132 119l-20-35m8 52-43-16" />
      </svg>

      <div className="draft-device">
        <Image src="/images/mobile/iphone-player.webp" alt="" width={1024} height={1536} className="draft-hand" unoptimized />
        <div className="draft-glass">
          <PencilSketch />
          {stage === 3 && beat === 1 && <StoreListing release={() => jump(11)} />}
          <div className="draft-ui" inert={!built} onFocus={stop}>
            <div className="draft-brand"><WaveMark /> Sample</div>
            <div className="draft-coffee">
              {stage === 1 && beat === 0 && selection}
              <Image src="/images/mobile/flat-white.webp" alt="" fill unoptimized />
            </div>
            <div className="draft-order">
              {receipt ? (
                <div className="draft-confirm" role="status">
                  <Check size={22} /> <strong>Order received</strong>
                  <span>{quantity} × Flat white · ₹{total(quantity)}</span>
                  <span>Ready in 10 min</span>
                </div>
              ) : <>
                <div><strong>Flat white</strong><span>Double espresso · 180 ml</span></div>
                <div className="draft-quantity">
                  Quantity
                  <button type="button" aria-label="Remove a coffee" disabled={!built || quantity === 1} onClick={() => change(-1)}><Minus size={16} /></button>
                  {quantity}
                  <button type="button" aria-label="Add a coffee" disabled={!built || quantity === 9} onClick={() => change(1)}><Plus size={16} />{stage === 1 && beat === 1 && selection}</button>
                </div>
                <div className="draft-total" aria-live="polite">Total <b key={quantity}>₹{total(quantity)}</b></div>
              </>}
              <button className="studio-button studio-button-coral" type="button" disabled={!built || (stage === 2 && beat < 2)}
                onClick={() => {
                  if (stage === 2) {
                    setOrdered(false);
                    jump(9);
                  } else {
                    setOrdered(!receipt);
                  }
                }}>
                {stage === 1 && beat === 2 && selection}
                {receipt ? <>Order again <RotateCcw size={16} /></> : <>{stage === 2 ? "Test the app" : "Place order"} <ArrowUpRight size={16} /></>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Workspace({ stage, beat, jump, quantity }: SceneProps) {
  if (stage === 0) return <>
    <div className="desk-left sketch-brief">
      <span className="mobile-kicker">The brief</span>
      <strong>One flat white. <br />No queue.</strong>
      <svg viewBox="0 0 190 20" aria-hidden="true"><path d="M2 14Q80 -2 187 9Q80 9 35 18" stroke="currentColor" strokeWidth="3" fill="none" /></svg>
    </div>
    <div className="desk-right sketch-comment">
      <span className="mobile-kicker">Margin note</span>
      <strong>{["Start with the usual.", "Keep it simple.", "Make that two."][beat]}</strong>
    </div>
  </>;

  if (stage === 1) {
    const icons = [ImageIcon, SlidersHorizontal, Square];
    return <>
      <div className="desk-left desk-panel">
        <div className="desk-label">Layers</div>
        {stages[1].steps.map(([label], i) => {
          const Icon = icons[i];
          return <button key={label} className="desk-layer" aria-pressed={beat === i} onClick={() => jump(3 + i)}>
            <Icon size={18} aria-hidden="true" />{label}
          </button>;
        })}
      </div>
      <div className="desk-right desk-panel">
        <div className="desk-label">Inspect</div>
        <div className="desk-content" key={beat}>
          <strong>{stages[1].steps[beat][0]}</strong>
          <dl>
            <dt>Width</dt><dd>{beat === 1 ? "44 px" : "Fill"}</dd>
            <dt>Height</dt><dd>{beat === 0 ? "Flexible" : "44 px"}</dd>
            <dt>Align</dt><dd>{["Top", "Right", "Bottom"][beat]}</dd>
          </dl>
        </div>
      </div>
    </>;
  }

  if (stage === 2) return <>
    <div className="desk-left desk-panel desk-code">
      <div className="desk-label"><Terminal size={18} /> Order.ts</div>
      <code>
        <span>const price = {unitPrice};</span>
        {beat >= 1 && <span>let quantity = {quantity};</span>}
        {beat === 2 && <span>const total =<br />&nbsp; price * quantity;</span>}
      </code>
    </div>
    <div className="desk-right desk-output" key={beat}>
      <span className="mobile-kicker">Live result</span>
      <strong>{beat === 0 ? "₹180" : beat === 1 ? `× ${quantity}` : `₹${total(quantity)}`}</strong>
      <span>{["Price per coffee", "Coffees in the order", `₹180 × ${quantity} in your order`][beat]}</span>
    </div>
  </>;

  return <>
    <div className="desk-left desk-panel">
      <div className="desk-label">Release checks</div>
      <ul className="desk-tests">
        {checks.map(({ label, passed }) =>
          <li key={label}>{passed ? <Check size={18} aria-label="Passed" /> : "Failed"}{label}</li>
        )}
      </ul>
    </div>
    <div className="desk-right desk-panel">
      <div className="desk-label">Store preview</div>
      <div className="desk-content" key={beat}>
        <WaveMark />
        <strong>Sample</strong>
        <p>{["Test the ordering flow before preparing the listing.", "Check the name, description and preview before review.", "Try a coffee order on the finished screen."][beat]}</p>
        <b>{["Draft", "Ready for review", "Available · v1.0"][beat]}</b>
      </div>
    </div>
  </>;
}

const lastFrame = stages.length * 3 - 1;
const stepTime = 3200;

export function AppProcess() {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const section = useRef<HTMLElement>(null);
  const stage = Math.floor(frame / 3);
  const beat = frame % 3;

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) entry.target.setAttribute("data-seen", "");
      else setPlaying(false);
    });
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (frame === lastFrame - 1) setPlaying(false);
      setFrame(frame + 1);
    }, stepTime);
    return () => window.clearTimeout(timer);
  }, [frame, playing]);

  function jump(next: number) {
    setPlaying(false);
    setFrame(next);
  }

  function toggle() {
    if (frame === lastFrame) {
      setQuantity(1);
      setFrame(0);
    }
    setPlaying(!playing);
  }

  const scene = { stage, beat, jump, quantity };
  return (
    <section ref={section} id="approach" className="studio-section" aria-labelledby="mobile-process-title">
      <div className="studio-frame draft-process" data-playing={playing}>
        <div className="draft-intro">
          <h2 id="mobile-process-title">From sketch <br />to store.</h2>
          <button type="button" className="studio-button studio-button-ink" onClick={toggle}>
            {playing ? <>Pause <Pause size={17} /></> : frame === lastFrame ? <>Replay <RotateCcw size={17} /></> : <>Play the build <Play size={17} /></>}
          </button>
        </div>
        <fieldset className="draft-tabs" aria-label="App development stage">
          {stages.map(({ name }, i) => (
            <label key={name}>
              <input type="radio" name="app-stage" checked={stage === i} onChange={() => jump(i * 3)} />
              <span>0{i + 1}</span>{name}
            </label>
          ))}
        </fieldset>
        <div className="draft-steps" role="group" aria-label={stages[stage].name + " steps"}>
          {stages[stage].steps.map(([label], i) => (
            <button type="button" key={label} aria-pressed={i === beat} onClick={() => jump(stage * 3 + i)}>{label}</button>
          ))}
        </div>
        <div className="draft-board" data-step={stage} data-beat={beat}>
          <CoffeePreview {...scene} setQuantity={setQuantity} />
          <Workspace {...scene} />
        </div>
        <div className="draft-console">
          <div className="draft-transport">
            <button type="button" aria-label="Previous step" disabled={frame === 0} onClick={() => jump(frame - 1)}><ChevronLeft size={21} /></button>
            <span>{String(frame + 1).padStart(2, "0")} / 12</span>
            <button type="button" aria-label="Next step" disabled={frame === lastFrame} onClick={() => jump(frame + 1)}><ChevronRight size={21} /></button>
          </div>
          <div className="draft-notes" aria-live="polite" aria-atomic="true">
            <p key={frame}>{stages[stage].steps[beat][1]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

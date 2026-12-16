"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, CalendarDays, Check, Coffee, ImageIcon, MapPin, Monitor, RotateCcw, Smartphone, Wifi, WifiOff } from "lucide-react";
import { WaveMark } from "../art";
import { Reveal } from "../interactions";

const shortcuts = [
  {
    label: "Order again", icon: Coffee, photo: "flat-white", heading: "The usual?",
    detail: "Flat white · Oat milk", stamp: "Pickup",
    story: "A regular can review their usual order in a tap. The barista sees the milk choice on the ticket.",
  },
  {
    label: "Book again", icon: CalendarDays, photo: "visit", heading: "Same stylist?",
    detail: "Cut & style · With Sam", stamp: "Booking",
    story: "A returning client sees their stylist’s next openings. They pick a time and it goes straight into the salon calendar.",
  },
  {
    label: "Resume a job", icon: MapPin, photo: "site", heading: "Back on site?",
    detail: "Job #042 · Ground floor", stamp: "Field notes",
    story: "A technician opens yesterday’s job at the last completed check. The next person on shift can see what’s left.",
  },
];

export function Shortcuts() {
  const [selected, select] = useState(0);
  const current = shortcuts[selected];

  return (
    <section className="studio-section" aria-labelledby="shortcuts-title">
      <Reveal className="studio-frame mobile-split">
        <div>
          <p className="studio-hero-label"><span /> On the home screen</p>
          <h2 id="shortcuts-title">It knows<br />your usual.</h2>
          <p className="mobile-lead">An app earns its spot when the second visit takes less work than the first.</p>
          <div className="shortcut-options" role="group" aria-label="Explore repeat visits">
            {shortcuts.map(({ label, icon: Icon }, index) => (
              <button type="button" key={label} aria-pressed={selected === index} onClick={() => select(index)}>
                <Icon size={21} aria-hidden="true" />{label}<ArrowUpRight size={21} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <figure className="shortcut-example" aria-live="polite">
          <div className="shortcut-photo" key={current.photo}>
            <Image src={`/images/mobile/${current.photo}.webp`} alt="" fill unoptimized />
            <div className="shortcut-ticket">
              <div><WaveMark />{current.stamp}<span>0{selected + 1} / 03</span></div>
              <strong>{current.heading}</strong>
              {current.detail}
              <svg viewBox="0 0 264 22" aria-hidden="true">
                <path d="M0 11H264" stroke="currentColor" strokeWidth="22" strokeDasharray="2 3 5 2 1 2 4 4 2 2 1 3 7 2 2 1 3 2" />
              </svg>
            </div>
          </div>
          <figcaption>{current.story}</figcaption>
        </figure>
      </Reveal>
    </section>
  );
}

const delivery = {
  photo: {
    text: "You’ve delivered a parcel, but there’s no reception. Save the photo as proof of delivery.",
    action: "Save photo offline", icon: ArrowUpRight,
  },
  saved: {
    text: "The photo is safe on your phone. The office can’t see it yet. Bring the signal back to see what happens.",
    action: "Restore signal", icon: Wifi,
  },
  sending: {
    text: "You’re back online. The app is sending the saved photo to the office automatically.",
    action: "Sending photo…", icon: Wifi,
  },
  received: {
    text: "The office now has proof of delivery. The app sent it as soon as the signal returned. You only had to save it once.",
    action: "Try again", icon: RotateCcw,
  },
};

type DeliveryState = keyof typeof delivery;

function DeliveryRoute({ online }: { online: boolean }) {
  const Signal = online ? Wifi : WifiOff;
  return (
    <div className="delivery-route">
      <span><Signal size={19} aria-hidden="true" />{online ? "Online" : "Offline"}</span>
      <svg className="delivery-path" viewBox="0 0 400 160" fill="none" aria-hidden="true">
        <path d="M0 86 C98 12 190 165 229 96 C269 24 150 23 183 97 S321 149 400 74"
          stroke="currentColor" strokeDasharray="8 8" strokeWidth="3" />
        <g className="delivery-plane">
          <g className="delivery-folds">
            <path d="M-47 -14 48 -35 11 34 -9 10 -24 26 -24 -2Z" fill="var(--studio-cream)" />
            <path d="M-24 -2 48 -35 -9 10 -24 26Z" fill="currentColor" />
            <path d="M-24 -2 -47 -14 48 -35 11 34 -9 10 -24 26Z M-9 10 48 -35 -24 -2" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function DeliveryPhoto() {
  return <Image src="/images/mobile/doorstep.webp" width={800} height={800} alt="A parcel left by the front door" unoptimized />;
}

export function OfflineTest() {
  const [state, setState] = useState<DeliveryState>("photo");
  const { text, action, icon: Action } = delivery[state];
  const received = state === "received";
  const online = state === "sending" || received;

  useEffect(() => {
    if (state !== "sending") return;
    const timer = window.setTimeout(() => setState("received"), 1350);
    return () => window.clearTimeout(timer);
  }, [state]);

  function advance() {
    if (state === "photo") setState("saved");
    if (state === "saved") setState("sending");
    if (received) setState("photo");
  }

  return (
    <section className="studio-section sync-test" aria-labelledby="sync-title">
      <Reveal className="studio-frame delivery-demo">
        <div className="delivery-heading">
          <p className="mobile-kicker">Delivery demo / 042</p>
          <h2 id="sync-title">No signal.<br />Still saved.</h2>
        </div>
        <div className="delivery-controls">
          <p aria-live="polite" aria-atomic="true">{text}</p>
          <button className="studio-button studio-button-ink" type="button" aria-disabled={state === "sending"} onClick={advance}>
            {action} <Action size={19} aria-hidden="true" />
          </button>
        </div>
        <div className="delivery-scene" data-state={state}>
          <figure className="delivery-print">
            <figcaption><Smartphone size={19} aria-hidden="true" />Your phone</figcaption>
            <div className="delivery-frame">
              <DeliveryPhoto />
              {state !== "photo" && <span className="delivery-stamp"><Check size={17} /> Saved</span>}
            </div>
            <strong>{state === "photo" ? "Photo taken" : "Saved on phone"}</strong>
          </figure>
          <DeliveryRoute online={online} />
          <figure className="delivery-print">
            <figcaption><Monitor size={19} aria-hidden="true" />Office</figcaption>
            <div className="delivery-frame">
              {received ? <DeliveryPhoto /> : <ImageIcon size={22} aria-hidden="true" />}
              {received && <span className="delivery-stamp"><Check size={17} /> Received</span>}
            </div>
            <strong>{received ? "Delivery confirmed" : online ? "Receiving…" : "Waiting for photo"}</strong>
          </figure>
        </div>
      </Reveal>
    </section>
  );
}

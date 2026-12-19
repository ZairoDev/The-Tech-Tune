"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, Check, Gauge, Mail, PenLine, RotateCcw, Search } from "lucide-react";
import { useState } from "react";
import { WebTechShowcase } from "./tech-showcase";

const features = [
  { id: "edit", name: "Edit", title: "Page editor", icon: PenLine },
  { id: "leads", name: "Inbox", title: "Enquiries", icon: Mail },
  { id: "speed", name: "Speed", title: "Page speed", icon: Gauge },
  { id: "search", name: "Search", title: "Search results", icon: Search },
  { id: "booking", name: "Book", title: "Bookings", icon: CalendarDays },
] as const;

const photos = [
  { file: "gel", alt: "An open jar of Dew water gel in sunlit water" },
  { file: "skin", alt: "A customer applying moisturiser to her cheek" },
  { file: "studio", alt: "A treatment bed in the sunlit Dew studio" },
];

const original = "Just add Dew.";
const slots = ["10:00", "12:30", "15:00"];
type Feature = (typeof features)[number]["id"];

export function WebStackHub() {
  const [active, setActive] = useState<Feature>("edit");
  const [headline, setHeadline] = useState(original);
  const [scenes, setScenes] = useState({ shop: 0, leads: 1, booking: 2 });
  const [route, setRoute] = useState("WhatsApp");
  const [size, setSize] = useState(300);
  const [time, setTime] = useState(slots[0]);
  const [confirmed, setConfirmed] = useState(false);
  const text = headline.trim() || original;
  const page = active === "booking" || active === "leads" ? active : "shop";
  const scene = scenes[page];
  function setPhoto(index: number) {
    setScenes(previous => ({ ...previous, [page]: index }));
  }
  const image = photos[scene];
  const caption = active === "booking" ? "Visit Dew." : active === "leads" ? "Ask Dew." : text;

  return (
    <section id="connect" className="studio-section web-hub" aria-labelledby="web-hub-title">
      <div className="studio-frame">
        <div className="studio-section-intro">
          <h2 id="web-hub-title">Wired into<br />your business.</h2>
          <p>Take the controls at Dew, our demo skincare shop. Edit the homepage, route an enquiry or book a visit.</p>
        </div>
        <div className="hub-modes" role="group" aria-label="Try a website feature">
          {features.map(({ id, name, title, icon: Icon }) => (
            <button type="button" key={id} id={`hub-${id}`} aria-pressed={id === active} aria-controls="hub-demo"
              onClick={() => setActive(id)}>
              <Icon size={20} aria-hidden="true" /><span>{title}</span><b>{name}</b>
            </button>
          ))}
        </div>
        <div className="hub-workbench" id="hub-demo" role="region" aria-labelledby={`hub-${active}`}>
          <div className="hub-store">
            <div className="hub-bar">
              <b>Dew.</b>
              <button type="button" onClick={() => setActive(active === "booking" ? "edit" : "booking")}>
                {active === "booking" ? "Back to shop" : "Book a visit"} <ArrowUpRight size={16} />
              </button>
            </div>
            <div className="hub-cover">
              <Image key={image.file} src={`/images/web/dew-${image.file}.webp`} alt={image.alt} fill unoptimized />
              <strong data-long={caption.length > 16}>{caption}</strong>
            </div>
            <div className="hub-gallery">
              <span>{["Water gel", "Skin care", "The studio"][scene]}</span>
              <div>
                <button type="button" aria-label="Previous shop photo" onClick={() => setPhoto((scene + photos.length - 1) % photos.length)}><ArrowLeft size={19} /></button>
                <span aria-live="polite">0{scene + 1} / 03</span>
                <button type="button" aria-label="Next shop photo" onClick={() => setPhoto((scene + 1) % photos.length)}><ArrowRight size={19} /></button>
              </div>
            </div>
          </div>
          <div className="hub-controls" key={active}>
            {active === "edit" && <>
              <span>Page editor</span>
              <h3>Make it yours.</h3>
              <p>Type a headline or choose a photo. Your changes appear in the shop as you go.</p>
              <label htmlFor="dew-title">Homepage headline</label>
              <div className="hub-editor">
                <input id="dew-title" maxLength={30} value={headline} placeholder={original} onChange={event => setHeadline(event.target.value)} />
                <button type="button" aria-label="Restore original headline" onClick={() => setHeadline(original)}><RotateCcw size={18} /></button>
              </div>
              <div className="hub-photos" role="group" aria-label="Homepage photo">
                {photos.map(({ file, alt }, i) => (
                  <button key={file} type="button" aria-pressed={scene === i} onClick={() => setPhoto(i)}>
                    <Image src={`/images/web/dew-${file}.webp`} fill unoptimized alt={alt} />
                    {scene === i && <Check size={20} />}
                  </button>
                ))}
              </div>
            </>}
            {active === "leads" && <>
              <span>New enquiry</span>
              <h3>“Can I try the gel before I order?”</h3>
              <p>Choose where your team receives this message.</p>
              <div className="hub-options" role="group" aria-label="Route enquiry">
                {["WhatsApp", "Email"].map(name => (
                  <button key={name} type="button" aria-pressed={route === name} onClick={() => setRoute(name)}>
                    {name === "WhatsApp" ? <Image src="/images/web/brands/whatsapp.svg" width={20} height={20} alt="" /> : <Mail size={18} />}{name}
                  </button>
                ))}
              </div>
              <p className="hub-result" role="status" key={route}>Sales team via {route} · Copy to CRM</p>
            </>}
            {active === "speed" && <>
              <label htmlFor="dew-weight">Photo size · {size.toLocaleString("en-US")} KB</label>
              <h3>{(size / 500).toFixed(1)} seconds</h3>
              <p>Slide to compare estimated download times on a 4 Mbps connection.</p>
              <input type="range" id="dew-weight" min={100} max={2000} step={50} value={size}
                aria-valuetext={`${size} kilobytes`} onChange={event => setSize(event.target.valueAsNumber)} />
              <div className="hub-estimate">
                <span>Original · 2 MB <b>4.0 s</b></span><div />
                <span>Selected size <b>{(size / 500).toFixed(1)} s</b></span><div style={{ width: `${size / 20}%` }} />
              </div>
            </>}
            {active === "search" && <>
              <label htmlFor="dew-search">Search preview</label>
              <h3>Get found.</h3>
              <p>See how your homepage headline reads in search results.</p>
              <input id="dew-search" maxLength={30} value={headline} placeholder={original} onChange={event => setHeadline(event.target.value)} />
              <div className="hub-search">
                <span>dew.example</span>
                <strong>{text} | Dew Skincare</strong>
                <p>Explore the water gel and find your skincare routine.</p>
              </div>
            </>}
            {active === "booking" && <>
              <span>Skin consultation · Friday</span>
              <h3>{confirmed ? "Visit reserved." : "Pick a time."}</h3>
              <p>Try a booking. No payment will be taken.</p>
              <div className="hub-options" role="group" aria-label="Consultation time">
                {slots.map(slot => (
                  <button key={slot} type="button" aria-pressed={time === slot} onClick={() => { setTime(slot); setConfirmed(false); }}>{slot}</button>
                ))}
              </div>
              <p className="hub-result" role="status">{confirmed ? `Demo booking for Friday at ${time}` : "₹500 deposit · ₹1,000 due at your visit"}</p>
              <button type="button" className="studio-button studio-button-ink" onClick={() => setConfirmed(!confirmed)}>
                {confirmed ? "Reset booking" : "Try booking"} {confirmed ? <RotateCcw size={17} /> : <ArrowUpRight size={17} />}
              </button>
            </>}
          </div>
        </div>
        <WebTechShowcase />
      </div>
    </section>
  );
}

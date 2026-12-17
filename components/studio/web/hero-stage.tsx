"use client";

import Image from "next/image";
import { ArrowUpRight, Monitor, Smartphone } from "lucide-react";
import { useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";

const showcases = [
  {
    domain: "forma-studio.example",
    eyebrow: "ARCHITECTURE",
    headline: "Spaces shaped for natural light.",
    cta: "View projects",
    phoneBrand: "Forma.",
    phoneCta: "Book a studio walk",
    desktopImg: "/images/design/arch.webp",
    phoneImg: "/images/design/hotel.webp",
    desktopAlt: "Warm concrete pavilion house bathed in late sun.",
    phoneAlt: "Arched coastal courtyard framing a calm pool.",
  },
  {
    domain: "casa-amalfi.example",
    eyebrow: "HOSPITALITY",
    headline: "Wake up by the sea.",
    cta: "Pick your dates",
    phoneBrand: "Casa.",
    phoneCta: "Check availability",
    desktopImg: "/images/design/casa-campaign.webp",
    phoneImg: "/images/design/riviera.webp",
    desktopAlt: "Sunlit coastal terrace looking out over calm water.",
    phoneAlt: "Warm coastal view framed for mobile booking.",
  },
  {
    domain: "dew-skin.example",
    eyebrow: "D2C STOREFRONT",
    headline: "Light as water.",
    cta: "Shop water gel",
    phoneBrand: "Dew.",
    phoneCta: "Add to bag · ₹1,850",
    desktopImg: "/images/design/dew-stone.webp",
    phoneImg: "/images/design/dew-campaign.webp",
    desktopAlt: "Minimal skincare vessel resting on warm travertine stone.",
    phoneAlt: "Botanical skincare product framed cleanly on mobile.",
  },
] as const;

export function WebHeroStage() {
  const [focus, setFocus] = useState<"desktop" | "mobile">("desktop");
  const [sceneIndex, setSceneIndex] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const scrollDrift = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  const springConfig = { stiffness: 130, damping: 20, mass: 0.9 };
  const tiltX = useSpring(0, springConfig);
  const tiltY = useSpring(0, springConfig);
  const phoneShiftX = useTransform(tiltX, (v) => v * 1.45);
  const phoneShiftY = useTransform(tiltY, (v) => v * 1.45);

  const scene = showcases[sceneIndex];

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    tiltX.set(nx * 24);
    tiltY.set(ny * 18);
  }

  function resetTilt() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <div
      ref={stageRef}
      className="studio-hero-art web-hero-art"
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
      onPointerCancel={resetTilt}
    >
      <svg className="web-hero-doodles" viewBox="0 0 600 600" fill="none" aria-hidden="true">
        <path
          className="web-hero-signal"
          pathLength={1}
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M-12 118 H68 L90 78 L120 162 L148 56 L176 118 H345 C470 118 552 38 520 120 C492 192 566 254 620 230"
        />
        <path
          className="web-hero-rays"
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          d="M452 72 l26 -30 M484 94 l38 -16 M496 128 l38 6"
        />
      </svg>

      <span className="studio-art-label" aria-hidden="true">
        The Tech Tune
        <br />
        Web signal
      </span>
      <span className="studio-art-edition" aria-hidden="true">
        <span /> ON AIR
      </span>
      <span className="studio-art-note" aria-hidden="true">
        FAST BY
        <br />
        DEFAULT.
      </span>

      <m.div
        className={`web-poster-stage ${focus === "mobile" ? "is-mobile" : "is-desktop"}`}
        style={reduced ? undefined : { y: scrollDrift }}
      >
        <m.div
          className="web-poster-browser"
          style={reduced ? undefined : { x: tiltX, y: tiltY }}
        >
          <div className="web-browser-bar">
            <span className="web-browser-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="web-browser-url">{scene.domain}</span>
            <span className="web-browser-tag">200 OK</span>
          </div>

          <div key={scene.domain} className="web-browser-body">
            <div className="web-browser-copy">
              <span className="web-browser-eyebrow">{scene.eyebrow}</span>
              <strong>{scene.headline}</strong>
              <span className="web-browser-pill">
                {scene.cta} <ArrowUpRight size={12} aria-hidden="true" />
              </span>
            </div>
            <div className="web-browser-media">
              <Image
                src={scene.desktopImg}
                alt={scene.desktopAlt}
                fill
                priority
                sizes="(max-width: 760px) 78vw, 300px"
              />
            </div>
          </div>
        </m.div>

        <m.div
          className="web-poster-phone"
          aria-hidden="true"
          style={reduced ? undefined : { x: phoneShiftX, y: phoneShiftY }}
        >
          <div className="web-phone-notch" />
          <div key={scene.phoneBrand} className="web-phone-screen">
            <span>{scene.phoneBrand}</span>
            <div className="web-phone-photo">
              <Image
                src={scene.phoneImg}
                alt={scene.phoneAlt}
                fill
                priority
                sizes="(max-width: 760px) 36vw, 150px"
              />
            </div>
            <strong>{scene.phoneCta}</strong>
          </div>
        </m.div>

        <button
          type="button"
          className="web-hero-stamp"
          onClick={() => setSceneIndex((current) => (current + 1) % showcases.length)}
          aria-label="Switch live sample site"
          title="Switch live sample site"
        >
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <path d="M60 0 70 14 84 5 88 22 105 20 103 37 119 43 110 57 120 70 104 77 108 94 91 93 87 111 72 103 62 120 52 105 37 115 32 98 15 101 17 84 1 78 10 63 0 51 16 43 12 27 30 27 34 10 49 18Z" />
          </svg>
          <span>
            Swap
            <br />
            site
          </span>
        </button>
      </m.div>

      <div className="web-hero-switch" role="group" aria-label="Preview screen focus">
        <button
          type="button"
          aria-pressed={focus === "desktop"}
          onClick={() => setFocus("desktop")}
        >
          <Monitor size={14} aria-hidden="true" />
          Desktop
        </button>
        <button
          type="button"
          aria-pressed={focus === "mobile"}
          onClick={() => setFocus("mobile")}
        >
          <Smartphone size={14} aria-hidden="true" />
          Phone
        </button>
      </div>

      <p className="studio-sr">
        An interactive preview of custom websites across desktop and mobile frames.
      </p>
    </div>
  );
}

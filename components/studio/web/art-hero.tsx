"use client";

import Image from "next/image";
import { ArrowDown, ArrowUpRight, Bot, Cpu, Globe, MousePointer2, Sparkles } from "lucide-react";
import { useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";
import { ClaudeLogo, GeminiLogo, NextjsLogo, OpenAILogo } from "./logos";

const inks = ["cream", "lime", "purple", "coral"] as const;

const scenes = [
  {
    id: "forma",
    domain: "forma-studio.example",
    tag: "ARCHITECTURE · CUSTOM BUILD",
    title: "Spaces shaped for natural light.",
    cta: "Explore residences",
    phoneBrand: "Forma.",
    phoneCta: "Book studio walk",
    aiPrompt: "“Show 3-bedroom stone villas”",
    aiReply: "3 projects matched · Pine House ready to view",
    desktopImg: "/images/design/arch.webp",
    phoneImg: "/images/design/hotel.webp",
    metric: "0.4s LCP",
  },
  {
    id: "casa",
    domain: "casa-amalfi.example",
    tag: "HOSPITALITY · REDESIGN",
    title: "Wake up by the sea.",
    cta: "Pick arrival dates",
    phoneBrand: "Casa.",
    phoneCta: "Direct booking · 0% fee",
    aiPrompt: "“Quiet suite for 2 in October?”",
    aiReply: "Terrace Suite open Oct 14–18 · Instant hold",
    desktopImg: "/images/design/casa-campaign.webp",
    phoneImg: "/images/design/riviera.webp",
    metric: "301 SEO Safe",
  },
  {
    id: "dew",
    domain: "dew-house.example",
    tag: "D2C FLAGSHIP · AI CONCIERGE",
    title: "Light as water.",
    cta: "Shop water gel",
    phoneBrand: "Dew.",
    phoneCta: "Add to bag · ₹1,850",
    aiPrompt: "“Best routine for humid weather?”",
    aiReply: "Water Gel + Cloud Mist · Added to cart",
    desktopImg: "/images/design/dew-stone.webp",
    phoneImg: "/images/design/dew-campaign.webp",
    metric: "99 Mobile",
  },
] as const;

export function WebArtHero() {
  const coverRef = useRef<HTMLElement>(null);
  const [inkIndex, setInkIndex] = useState(0);
  const [sceneIndex, setSceneIndex] = useState(0);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: coverRef,
    offset: ["start start", "end start"],
  });

  // Cinematic scroll recede inspired by /design's cover
  const mastY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const stageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const stageScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const coverOpacity = useTransform(scrollYProgress, [0, 0.65, 1], [1, 1, 0.45]);

  const spring = { stiffness: 120, damping: 22, mass: 0.95 };
  const px = useSpring(0, spring);
  const py = useSpring(0, spring);
  const mastX = useTransform(px, (v) => v * -0.55);
  const phoneX = useTransform(px, (v) => v * 1.45);
  const phoneY = useTransform(py, (v) => v * 1.45);
  const aiX = useTransform(px, (v) => v * -1.25);
  const aiY = useTransform(py, (v) => v * -1.1);

  const scene = scenes[sceneIndex];

  function onMove(event: React.PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    px.set(nx * 36);
    py.set(ny * 26);
  }

  function reset() {
    px.set(0);
    py.set(0);
  }

  return (
    <section
      ref={coverRef}
      className="web-cover"
      aria-labelledby="web-title"
      onPointerMove={onMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {/* Full-bleed architectural grid & animated studio signal illustration */}
      <div className="web-cover-grid-bg" aria-hidden="true" />
      <svg className="web-cover-doodles" viewBox="0 0 1440 860" fill="none" aria-hidden="true">
        <path
          className="web-cover-signal"
          pathLength={1}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M-20 260 H165 L205 182 L262 346 L318 130 L372 260 H740 C990 260 1120 75 1030 225 C958 345 1175 435 1470 325"
        />
        <path
          className="web-cover-rays"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          d="M1190 140 l34 -42 M1232 170 l48 -20 M1248 214 l52 10"
        />
        <circle className="web-cover-orbit" cx="1090" cy="480" r="245" strokeDasharray="10 14" strokeWidth="2" />
      </svg>

      <m.div className="web-cover-scene" style={reduced ? undefined : { opacity: coverOpacity }}>
        {/* Monumental editorial masthead (matching /design) */}
        <m.div
          className="studio-frame web-cover-mast"
          style={reduced ? undefined : { y: mastY, x: mastX }}
        >
          <p className="web-cover-eyebrow">
            <span /> WEBSITE DEVELOPMENT · CUSTOM &amp; AI-READY
          </p>
          <div className="web-cover-headline-row">
            <h1 id="web-title" style={{ color: `var(--studio-${inks[inkIndex]})` }}>
              Websites
              <em className="web-cover-dot" aria-hidden="true">.</em>
            </h1>
            <button
              type="button"
              className="web-cover-star"
              aria-label="Change headline colour"
              title="Change headline colour"
              onClick={() => setInkIndex((i) => (i + 1) % inks.length)}
              style={{ color: `var(--studio-${inks[(inkIndex + 1) % inks.length]})` }}
            >
              <svg viewBox="0 0 100 100" aria-hidden="true" style={{ rotate: `${inkIndex * 60}deg` }}>
                {Array.from({ length: 6 }, (_, i) => (
                  <rect
                    key={i}
                    x="44"
                    width="12"
                    height="100"
                    transform={`rotate(${i * 30} 50 50)`}
                    fill="currentColor"
                  />
                ))}
              </svg>
            </button>
          </div>
        </m.div>

        {/* Sculptural 3D Layered Realistic Website Stage */}
        <m.div
          className="studio-frame web-cover-sculpture"
          style={reduced ? undefined : { y: stageY, scale: stageScale }}
        >
          <div className="web-sculpture-left">
            <p className="web-cover-lead">
              Built from scratch. Or rebuilt{" "}
              <em className="web-cover-em">
                right.
                <svg viewBox="0 0 180 22" aria-hidden="true">
                  <path
                    pathLength={1}
                    d="M4 15 Q74 -1 174 7 Q108 9 46 19"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </em>
            </p>
            <p className="web-cover-sub">
              Custom design, lightning-fast code, CMS control and built-in AI &amp; LLM intelligence — engineered to earn trust and enquiries.
            </p>

            <div className="web-cover-actions">
              <a className="studio-button studio-button-coral" href="#contact">
                Start your website <ArrowUpRight size={19} aria-hidden="true" />
              </a>
              <a className="web-cover-ghost-link" href="#ai-web">
                <Sparkles size={16} aria-hidden="true" /> Try AI &amp; LLM features
              </a>
            </div>

            <div className="web-cover-tech-pills" aria-label="Core web and AI technologies">
              <span><NextjsLogo width={15} height={15} /> Next.js</span>
              <span><OpenAILogo width={15} height={15} /> OpenAI</span>
              <span><ClaudeLogo width={14} height={14} /> Claude</span>
              <span><GeminiLogo width={14} height={14} /> Gemini</span>
            </div>
          </div>

          <div className="web-sculpture-stage">
            {/* Floating realistic Desktop Browser */}
            <m.div
              className="web-art-browser"
              style={reduced ? undefined : { x: px, y: py }}
            >
              <div className="web-art-bar">
                <span className="web-browser-dots" aria-hidden="true">
                  <i /><i /><i />
                </span>
                <span className="web-art-url">
                  <Globe size={11} aria-hidden="true" /> {scene.domain}
                </span>
                <span className="web-art-badge">{scene.metric}</span>
              </div>

              <div key={scene.id} className="web-art-body">
                <div className="web-art-copy">
                  <span className="web-art-tag">{scene.tag}</span>
                  <strong>{scene.title}</strong>
                  <span className="web-art-cta">
                    {scene.cta} <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </div>
                <div className="web-art-photo">
                  <Image
                    src={scene.desktopImg}
                    alt={scene.title}
                    fill
                    priority
                    sizes="(max-width: 760px) 85vw, 380px"
                  />
                </div>
              </div>
            </m.div>

            {/* Overlapping Mobile Companion */}
            <m.div
              className="web-art-phone"
              aria-hidden="true"
              style={reduced ? undefined : { x: phoneX, y: phoneY }}
            >
              <div className="web-phone-notch" />
              <div key={scene.phoneBrand} className="web-art-phone-screen">
                <span>{scene.phoneBrand}</span>
                <div className="web-art-phone-img">
                  <Image
                    src={scene.phoneImg}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 760px) 40vw, 170px"
                  />
                </div>
                <b>{scene.phoneCta}</b>
              </div>
            </m.div>

            {/* Floating Live AI Assistant Card */}
            <m.div
              className="web-art-ai-card"
              aria-hidden="true"
              style={reduced ? undefined : { x: aiX, y: aiY }}
            >
              <div className="web-art-ai-head">
                <Bot size={14} />
                <span>AI CONCIERGE · LIVE</span>
                <Cpu size={13} />
              </div>
              <p className="web-art-ai-q">{scene.aiPrompt}</p>
              <p className="web-art-ai-a">{scene.aiReply}</p>
            </m.div>

            {/* Animated Floating Cursor Doodle */}
            <span className="web-art-cursor" aria-hidden="true">
              <MousePointer2 size={20} fill="currentColor" />
              <span>LIVE UI</span>
            </span>

            {/* Rotating Jagged Starburst Sticker (inspired by /mobile) */}
            <button
              type="button"
              className="web-art-stamp"
              onClick={() => setSceneIndex((i) => (i + 1) % scenes.length)}
              aria-label="Swap live showcase website"
              title="Swap live showcase website"
            >
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <path d="M60 0 70 14 84 5 88 22 105 20 103 37 119 43 110 57 120 70 104 77 108 94 91 93 87 111 72 103 62 120 52 105 37 115 32 98 15 101 17 84 1 78 10 63 0 51 16 43 12 27 30 27 34 10 49 18Z" />
              </svg>
              <span>
                Swap
                <br />
                build
              </span>
            </button>
          </div>
        </m.div>

        {/* Bottom Scene Switcher & Scroll Prompt */}
        <div className="studio-frame web-cover-foot">
          <div className="web-cover-scenes" role="group" aria-label="Choose hero website showcase">
            {scenes.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={idx === sceneIndex}
                onClick={() => setSceneIndex(idx)}
              >
                <span>0{idx + 1}</span> {item.phoneBrand}
              </button>
            ))}
          </div>

          <a className="web-cover-scroll" href="#starting-points">
            Scroll to explore <ArrowDown size={16} aria-hidden="true" />
          </a>
        </div>
      </m.div>
    </section>
  );
}

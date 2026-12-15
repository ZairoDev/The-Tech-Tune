"use client";

import Image from "next/image";
import { useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { ArrowDown, ArrowUpRight, MousePointer2, X } from "lucide-react";
import { useRef, useState } from "react";
import { Canvas } from "./design-canvas";
import velocity from "@/public/images/design/velocity.webp";

const inks = ["cream", "lime", "purple"] as const;

export function DesignCover() {
  const [ink, setInk] = useState(0);
  const [editing, setEditing] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const cover = useRef<HTMLElement>(null);
  const title = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: cover, offset: ["start start", "end start"] });

  // The photo recedes more slowly than the page. The service strip slides
  // over it at native scroll speed, with no pinning or scroll interception.
  const drift = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const zoom = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 1], [1, 1, 0.54]);
  const spring = { stiffness: 115, damping: 22, mass: 1 };
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const photoMotion = reduced ? undefined : { x, y };

  function centre() {
    title.current?.style.setProperty("--shift", "0px");
    x.set(0);
    y.set(0);
  }

  return (
    <section
      ref={cover}
      className="ds-cover"
      aria-labelledby="ds-title"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse" || editing || reduced) return;
        const { width, height, left, top } = event.currentTarget.getBoundingClientRect();
        const horizontal = (event.clientX - left) / width - 0.5;
        title.current?.style.setProperty("--shift", horizontal * 3 + "vw");
        x.set(horizontal * Math.min(width * 0.038, 54));
        y.set(((event.clientY - top) / height - 0.5) * Math.min(height * 0.032, 32));
      }}
      onPointerLeave={centre}
      onPointerCancel={centre}
    >
      <m.div className="ds-scene" style={reduced ? undefined : { y: drift, scale: zoom, opacity }}>
        {/* Both image layers share one resource and the same crop. The contour
          follows the crown and glasses so the headline passes behind them. */}
        <svg width="0" height="0" aria-hidden="true" className="ds-contour">
          <defs>
            <clipPath id="cover-subject" clipPathUnits="objectBoundingBox">
              <path
                transform="scale(.001 .00177683)"
                d="M455 340 C439 310 448 268 470 245 C489 224 526 202 557 202 C590 202 617 218 629 241 Q654 258 652 279 Q657 288 653 294 Q658 298 656 306 Q667 319 660 332 Q667 351 652 362 C637 378 610 368 601 386 L645 404 Q663 420 643 454 L635 487 L725 562 H0 V350 L420 347 Z"
              />
            </clipPath>
          </defs>
        </svg>
        <m.div className="ds-cover-photo" style={photoMotion}>
          <Image
            src={velocity}
            alt="Model in mirrored racing glasses and a windswept scarlet jacket"
            priority
            unoptimized
            fill
          />
        </m.div>
        <div ref={title} className="ds-mast">
          <h1 id="ds-title" style={{ color: "var(--studio-" + inks[ink] + ")" }}>
            Design<span className="studio-sr"> people remember.</span>
          </h1>
          <button
            type="button"
            className="ds-star"
            aria-label="Change headline colour"
            title="Change headline colour"
            onClick={() => setInk((ink + 1) % inks.length)}
            style={{ color: "var(--studio-" + inks[(ink + 1) % inks.length] + ")" }}
          >
            <svg viewBox="0 0 100 100" aria-hidden="true" style={{ rotate: ink * 75 + "deg" }}>
              {Array.from({ length: 6 }, (_, i) => (
                <rect
                  key={i}
                  x="44"
                  width="12"
                  height="100"
                  transform={"rotate(" + i * 30 + " 50 50)"}
                  fill="currentColor"
                />
              ))}
            </svg>
          </button>
        </div>
        <m.div style={photoMotion} className="ds-cover-photo ds-cut" aria-hidden="true">
          <Image src={velocity} alt="" loading="eager" unoptimized fill />
        </m.div>
      </m.div>
      <div className="studio-frame ds-cover-foot">
        <div>
          <p>We design brands, websites and apps that feel like you.</p>
          <a className="studio-text-link" href="#design-work">
            Explore our work <ArrowDown size={18} />
          </a>
        </div>
        <button
          className="studio-text-link ds-launch"
          aria-haspopup="dialog"
          onClick={() => {
            centre();
            setEditing(true);
            modal.current?.showModal();
          }}
        >
          <MousePointer2 size={22} fill="currentColor" /> Try the design editor <ArrowUpRight size={17} />
        </button>
      </div>
      <dialog
        ref={modal}
        className="ds-editor"
        aria-label="Interactive design editor"
        onClose={() => setEditing(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <div>
          <div className="ds-editor-bar">
            <strong>Design playground</strong>
            <button aria-label="Close editor" onClick={() => modal.current?.close()}>
              <X size={20} />
            </button>
          </div>
          {editing && <Canvas />}
        </div>
      </dialog>
    </section>
  );
}

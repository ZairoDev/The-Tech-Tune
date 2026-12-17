"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import { startingPoints, type StartingPoint } from "./content";

const cardMedia: Record<
  StartingPoint["id"],
  { src: string; alt: string; badge: string; stat: string }
> = {
  scratch: {
    src: "/images/design/minimal.webp",
    alt: "Minimalist editorial layout for a brand launching from scratch.",
    badge: "ZERO TO LIVE",
    stat: "Custom from day 1",
  },
  redesign: {
    src: "/images/design/riviera.webp",
    alt: "Sunlit coastal photography showing a crisp modern website redesign.",
    badge: "OLD → NEW",
    stat: "301 SEO safe",
  },
  upgrade: {
    src: "/images/design/velocity.webp",
    alt: "High-energy editorial photography representing site speed and expansion.",
    badge: "0.7s LOAD",
    stat: "+ New features",
  },
};

function ParallaxCard({ item, index }: { item: StartingPoint; index: number }) {
  const cardRef = useRef<HTMLLIElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  // Gentle editorial staggered parallax just like /design's gallery prints
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    index === 1 ? ["10%", "-10%"] : index === 2 ? ["5%", "-5%"] : ["0%", "0%"]
  );
  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.06]);
  const media = cardMedia[item.id];

  return (
    <li ref={cardRef}>
      <m.article
        className={`web-start-card is-${item.tone}`}
        style={reduced ? undefined : { y }}
        whileHover={reduced ? undefined : { y: -6 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="web-start-head">
          <span className="web-start-num">{item.num}</span>
          <span className="web-start-tag">{item.tag}</span>
        </div>

        <div className="web-start-photo">
          <m.div className="web-start-photo-inner" style={reduced ? undefined : { scale: imgScale }}>
            <Image
              src={media.src}
              alt={media.alt}
              fill
              sizes="(max-width: 1050px) 100vw, 33vw"
            />
          </m.div>
          <span className="web-start-badge">{media.badge}</span>
          <span className="web-start-stat">{media.stat}</span>
        </div>

        <h3>{item.title}</h3>
        <p className="web-start-lead">{item.lead}</p>

        <ul className="web-start-chips">
          {item.chips.map((chip) => (
            <li key={chip}>{chip}</li>
          ))}
        </ul>

        <a className="web-start-cta" href="#contact">
          Start this path <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </m.article>
    </li>
  );
}

export function WebStartingPoints() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 40%"],
  });
  const titleLift = useTransform(scrollYProgress, [0, 1], ["12%", "0%"]);

  return (
    <section
      ref={sectionRef}
      id="starting-points"
      className="studio-section web-starts"
      aria-labelledby="web-starts-title"
    >
      <div className="studio-frame">
        <div className="studio-section-intro">
          <m.h2
            id="web-starts-title"
            style={reduced ? undefined : { y: titleLift }}
          >
            Start fresh.<br />Or rebuild smarter.
          </m.h2>
          <p>
            Three clean ways in — whether you have a blank page, an outdated site or a live one that needs more power.
          </p>
        </div>

        <ol className="web-starts-grid">
          {startingPoints.map((item, index) => (
            <ParallaxCard key={item.id} item={item} index={index} />
          ))}
        </ol>
      </div>
    </section>
  );
}

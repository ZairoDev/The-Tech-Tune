"use client";

import Image from "next/image";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { PlatformLogo } from "./campaign-post";
import type { Post } from "./content-creation-content";

const channels = [
  { id: "instagram", name: "Instagram" },
  { id: "youtube", name: "YouTube" },
  { id: "linkedin", name: "LinkedIn" },
  { id: "tiktok", name: "TikTok" },
  { id: "x", name: "X" },
  { id: "pinterest", name: "Pinterest" },
] as const satisfies readonly { id: Post["id"]; name: string }[];

type Channel = typeof channels[number]["id"];
type Select = (id: Channel) => void;

const slides = [
  ["What running taught us about building a brand.", "Five lessons from the streets."],
  ["Start before you’re ready.", "Momentum begins with the first step."],
  ["Consistency beats intensity.", "Trust is built through repetition."],
  ["Find your own pace.", "A distinctive voice is worth protecting."],
  ["Go further together.", "Community turns a campaign into a movement."],
];

function PlatformTabs({ current, select }: { current: Channel; select: Select }) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  function navigate(event: KeyboardEvent, index: number) {
    const count = channels.length;
    const destinations: Record<string, number> = {
      Home: 0, End: count - 1, ArrowRight: (index + 1) % count, ArrowLeft: (index + count - 1) % count,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    buttons.current[next]?.focus({ preventScroll: true });
    select(channels[next].id);
  }
  return (
    <div className="run-tabs" role="tablist" aria-label="Run Your Own City campaign">
      {channels.map(({ id, name }, index) => (
        <button key={id} ref={node => { buttons.current[index] = node; }} id={`run-tab-${id}`}
          role="tab" aria-selected={current === id} tabIndex={current === id ? 0 : -1}
          aria-controls="run-panel" onClick={() => select(id)} onKeyDown={event => navigate(event, index)}>
          <PlatformLogo id={id} />{name}
        </button>
      ))}
    </div>
  );
}

function DocumentSlides({ slide, change }: { slide: number; change: (step: number) => void }) {
  const start = useRef<number | null>(null);
  return (
    <div className="run-document" role="group" aria-label="Brand lessons" tabIndex={0}
      onTouchStart={event => { start.current = event.touches[0].clientX; }}
      onTouchEnd={event => {
        if (start.current === null) return;
        const distance = event.changedTouches[0].clientX - start.current;
        if (Math.abs(distance) > 36) change(distance < 0 ? 1 : -1);
        start.current = null;
      }}
      onKeyDown={event => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          change(event.key === "ArrowRight" ? 1 : -1);
        }
      }}>
      <div aria-live="polite" className="run-lesson" key={slide}>
        <b>0{slide + 1}</b>
        <strong>{slides[slide][0]}</strong>
        <span>{slides[slide][1]}</span>
      </div>
      <div className="run-pages">
        <button aria-label="Previous slide" onClick={() => change(-1)}><ArrowLeft size={18} /></button>
        <span>0{slide + 1} / 05</span>
        <button aria-label="Next slide" onClick={() => change(1)}><ArrowRight size={18} /></button>
      </div>
    </div>
  );
}

function Film({ channel, playing, toggle }: {
  channel: "instagram" | "youtube" | "tiktok"; playing: boolean; toggle: () => void;
}) {
  const [time, setTime] = useState(0);
  const duration = channel === "youtube" ? 94 : channel === "instagram" ? 15 : 6;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setTime(value => (value + 1) % duration), 1000);
    return () => clearInterval(timer);
  }, [duration, playing]);

  function stamp(seconds: number) {
    return [Math.floor(seconds / 60), seconds % 60].map(value => String(value).padStart(2, "0")).join(":");
  }
  if (channel === "tiktok") {
    return <strong className="run-hook" key={Math.floor(time / 3)}>{time < 3 ? <>POV: You finally<br />showed up.</> : <>5 AM.<br />No excuses.</>}</strong>;
  }
  return (
    <div className="run-film">
      {channel === "youtube" && <button aria-label={playing ? "Pause documentary preview" : "Play documentary preview"} onClick={toggle}>
        {playing ? <Pause size={20} /> : <Play size={20} />}
      </button>}
      <strong>{channel === "youtube" ? <>The city<br />before sunrise.</> : <>Run your<br />own city.</>}</strong>
      <small>{stamp(time)} / {stamp(duration)}</small>
      <span className="run-progress"><i style={{ animationDuration: `${duration}s`, animationPlayState: playing ? "running" : "paused" }} /></span>
    </div>
  );
}

function CampaignCanvas({ current, select }: { current: Channel; select: Select }) {
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [slide, setSlide] = useState(0);
  const [preview, setPreview] = useState(true);
  const [reduced, setReduced] = useState(false);
  const playing = visible && !paused && !reduced;

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReduced(motion.matches);
    updateMotion();
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= .25;
      update();
    }, { threshold: .25 });
    observer.observe(root.current!);
    motion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      const next = (channels.findIndex(channel => channel.id === current) + 1) % channels.length;
      select(channels[next].id);
    }, 8200);
    return () => clearTimeout(timer);
  }, [current, playing, select]);

  useEffect(() => {
    setSlide(0);
    setPreview(true);
  }, [current]);

  function choose(id: Channel) {
    setPaused(true);
    select(id);
  }
  function changeSlide(step: number) {
    setPaused(true);
    setSlide(value => (value + step + slides.length) % slides.length);
  }
  const filmPlaying = visible && preview && !reduced;
  return (
    <div className="run-showcase" ref={root}
      onFocusCapture={event => { if (event.target.matches(":focus-visible")) setPaused(true); }}>
      <div className="run-canvas" id="run-panel" role="tabpanel" aria-labelledby={`run-tab-${current}`}
        data-channel={current} data-slide={slide} data-moving={filmPlaying}>
        {current === "youtube" && <Image className="run-city" src="/images/cc/dawn.webp" alt="" fill sizes="(max-width:760px) 92vw, 50vw" />}
        <div className="run-photo">
          <Image src="/images/cc/runner.webp" alt="A smiling runner in a red windbreaker looking over her shoulder" fill priority sizes="(max-width:760px) 90vw, 46vw" />
        </div>
        <div className="run-finder">
          <AnimatePresence initial={false} mode="wait">
            <m.div className="run-creative" key={current}
              initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4, transition: { duration: reduced ? 0 : .15 } }}
              transition={{ duration: reduced ? 0 : .38, ease: [.22, 1, .36, 1] }}>
            {current === "linkedin" ? <DocumentSlides slide={slide} change={changeSlide} /> :
              current === "x" ? <div className="run-statement"><PlatformLogo id="x" /><strong>The hardest part of a 5 AM run is 4:59.</strong></div> :
              current === "pinterest" ? <div className="run-poster"><strong>The morning<br />run edit.</strong>
                <span>01 / The windbreaker<br />02 / The running essentials<br />03 / The city route</span></div> :
              <Film channel={current} playing={filmPlaying} toggle={() => { setPaused(true); setPreview(!preview); }} />}
            </m.div>
          </AnimatePresence>
        </div>
        <p className="studio-hero-label"><span /> On air</p>
        {!reduced && <button className="run-toggle" aria-label={paused ? "Resume campaign rotation" : "Pause campaign rotation"}
          onClick={() => { setPaused(!paused); setPreview(paused); }}>
          {paused ? <Play size={17} /> : <Pause size={17} />}
        </button>}
      </div>
      <PlatformTabs current={current} select={choose} />
    </div>
  );
}

export function CampaignHero({ platform, onSelect }: { platform: Post["id"]; onSelect: Select }) {
  const current = platform === "facebook" ? "instagram" : platform;
  return (
    <section className="studio-frame studio-hero run-hero" aria-labelledby="cc-title">
      <div className="studio-hero-copy">
        <p className="studio-hero-label"><span /> Content creation</p>
        <h1 id="cc-title">One story.<br />Six feeds<span>.</span></h1>
        <div className="studio-hero-details">
          <p>We turn one campaign into original content for each platform.</p>
          <div className="studio-hero-actions">
            <a className="studio-button studio-button-coral" href="#contact">Plan a campaign <ArrowUpRight size={19} /></a>
            <a className="studio-text-link" href="#platforms">Explore platforms <ArrowDownRight size={18} /></a>
          </div>
        </div>
      </div>
      <CampaignCanvas current={current} select={onSelect} />
    </section>
  );
}

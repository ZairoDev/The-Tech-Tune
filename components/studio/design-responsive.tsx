"use client";

import Image from "next/image";
import {
  ArrowDown,
  AudioLines,
  ListMusic,
  Volume2,
  VolumeX,
  Repeat1,
  X,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  ArrowLeftRight,
  ChevronLeft,
  ChevronRight,
  Copy,
  LockKeyhole,
  PanelLeft,
  RotateCw,
  Share,
  Heart,
  Monitor,
  Plus,
  RotateCcw,
  Smartphone,
  Tablet,
} from "lucide-react";
import { memo, useEffect, useRef, useState, type PointerEvent } from "react";
import { useMotionValueEvent, useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import beach from "@/public/images/design/riviera.webp";

import coast from "@/public/images/design/coast.webp";
import hotel from "@/public/images/design/hotel.webp";
import arch from "@/public/images/design/arch.webp";

const devices = [
  ["Phone", 390, Smartphone],
  ["Tablet", 820, Tablet],
  ["Desktop", 1440, Monitor],
] as const;
const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => {
  const n = clamp(x);
  return n * n * (3 - 2 * n);
};
const mode = (width: number) => (width < 600 ? 0 : width < 1024 ? 1 : 2);

/** The OS and browser bars are artwork. Only the record player is interactive. */
function DeviceChrome() {
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    setNow(new Date());
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="voy-chrome" aria-hidden="true">
      <div className="voy-status">
        <span>
          {now?.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }) ?? "9:41"}{" "}
          <span>{now?.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })}</span>
        </span>
        <i className="voy-island" />
        <svg viewBox="0 0 70 14" fill="currentColor">
          <path d="M1 9h3v4H1zm5-3h3v7H6zm5-3h3v10h-3zm5-2h3v12h-3z" />
          <path d="M24 4Q33-4 42 4l-2 2Q33 0 26 6zm3 4q6-6 12 0l-2 2q-4-4-8 0zm4 3q2-2 4 0l-2 2.5z" />
          <rect x="46" y="1.5" width="21" height="11" rx="3" stroke="currentColor" fill="none" opacity=".55" />
          <rect x="47.5" y="3" width="17" height="8" rx="1.6" />
          <path d="M68 5q3 2 0 4z" />
        </svg>
      </div>
      <div className="voy-browser">
        <div>
          <i className="voy-lights" />
          <PanelLeft />
          <ChevronLeft />
          <ChevronRight />
        </div>
        <div className="voy-url">
          <LockKeyhole />
          b-side.radio
          <RotateCw />
        </div>
        <div>
          <Share />
          <Plus />
          <Copy />
        </div>
      </div>
    </div>
  );
}

// The rounded cross sections form the machined edge behind the live HTML screen.
const Hardware = memo(function Hardware() {
  return (
    <>
      <div className="voy-shell" aria-hidden="true">
        {Array.from({ length: 16 }, (_, layer) => (
          <i key={layer} style={{ transform: `translateZ(calc(var(--depth) * ${-(layer + 1) / 16}))` }} />
        ))}
        <div className="voy-rail">
          <i />
          <i />
          <i />
        </div>
        <div className="voy-port">
          <i />
          <b />
          <i />
        </div>
      </div>
      <div className="voy-hardware" aria-hidden="true">
        <svg className="voy-base" viewBox="0 0 240 100" preserveAspectRatio="none">
          <path
            fill="var(--metal)"
            stroke="var(--ink)"
            strokeWidth=".6"
            fillRule="evenodd"
            d="M58 -12H182L194 83H46Z M103 5a17 15 0 1 0 34 0a17 15 0 1 0 -34 0"
          />
          <path
            fill="var(--ink)"
            opacity=".33"
            fillRule="evenodd"
            d="M58 -12H182L187 26L50 50Z M103 5a17 15 0 1 0 34 0a17 15 0 1 0 -34 0"
          />
          <path d="M58 -12L46 83H194" fill="none" stroke="var(--white)" strokeWidth="2" />
          <path fill="var(--paper)" d="M46 82H194L239 94H1Z" />
          <path fill="var(--metal)" d="M46 82H194L239 94H183Z" />
          <rect x="1" y="94" width="238" height="5" rx="2" fill="var(--ink)" />
          <path stroke="var(--metal)" strokeWidth="3" d="M2 95h236" />
          <path stroke="var(--white)" d="M2 94h236" />
        </svg>
        <i className="voy-lens" />
        <i className="voy-key" />
        <i className="voy-key" />
        <i className="voy-key" />
        <i className="voy-key" />
      </div>
    </>
  );
});

// Each waveform stores the relative RMS level of 96 equal segments of its audio file.
const tracks = [
  {
    title: "Afterglow",
    genre: "Sunset house",
    bpm: 96,
    photo: coast,
    waveform: [
      98, 55, 35, 30, 49, 35, 60, 45, 49, 28, 43, 24, 97, 50, 30, 34, 52, 36, 59, 46, 49, 27, 38, 16, 100, 53,
      35, 34, 53, 37, 59, 45, 42, 23, 42, 23, 92, 55, 35, 35, 52, 33, 59, 44, 49, 28, 43, 23, 98, 55, 35, 30,
      49, 35, 60, 45, 49, 28, 43, 24, 97, 50, 30, 33, 52, 36, 59, 46, 49, 27, 38, 16, 100, 53, 35, 34, 53, 37,
      59, 45, 42, 23, 42, 23, 92, 55, 35, 35, 52, 33, 59, 44, 49, 28, 43, 23,
    ],
  },
  {
    title: "Undertow",
    genre: "Downtempo",
    bpm: 80,
    photo: arch,
    waveform: [
      86, 52, 32, 32, 52, 37, 57, 46, 54, 29, 40, 17, 98, 56, 40, 33, 51, 38, 56, 48, 45, 23, 44, 25, 96, 60,
      43, 34, 51, 32, 55, 46, 55, 30, 45, 27, 100, 61, 44, 34, 55, 41, 57, 45, 53, 29, 45, 25, 86, 52, 32, 31,
      52, 37, 57, 46, 54, 28, 40, 17, 98, 56, 40, 33, 51, 38, 56, 48, 45, 24, 44, 25, 96, 60, 43, 34, 51, 32,
      55, 46, 55, 31, 45, 27, 100, 61, 44, 34, 55, 41, 57, 45, 53, 29, 45, 25,
    ],
  },
  {
    title: "Sunroom",
    genre: "Disco house",
    bpm: 120,
    photo: hotel,
    waveform: [
      85, 55, 36, 65, 52, 36, 64, 45, 42, 66, 40, 23, 100, 54, 34, 70, 48, 31, 63, 42, 46, 62, 42, 24, 98, 54,
      36, 64, 47, 34, 63, 43, 48, 61, 42, 26, 95, 49, 29, 65, 50, 35, 63, 43, 47, 63, 37, 16, 85, 55, 36, 65,
      51, 36, 64, 45, 42, 66, 40, 23, 100, 54, 34, 70, 48, 31, 63, 42, 46, 62, 42, 24, 98, 54, 36, 63, 47, 34,
      63, 43, 48, 61, 42, 26, 95, 49, 29, 66, 50, 35, 63, 43, 47, 63, 37, 16,
    ],
  },
];

function Sleeve({ index }: { index: number }) {
  return (
    <svg className="side-sleeve" viewBox="0 0 240 240" aria-hidden="true">
      <path fill={["var(--coral)", "var(--purple)", "var(--lime)"][index]} d="M0 0h240v240H0z" />
      <g fill="currentColor">
        {index === 0 &&
          Array.from({ length: 18 }, (_, i) => (
            <ellipse key={i} cx="120" cy="65" rx="14" ry="54" transform={`rotate(${20 * i} 120 120)`} />
          ))}
        {index === 1 &&
          Array.from({ length: 13 }, (_, i) => (
            <path
              key={i}
              d="M14 65Q70 -30 120 40T226 15v8Q175 120 120 48T14 73Z"
              transform={`translate(0 ${i * 13})`}
            />
          ))}
        {index === 2 &&
          Array.from({ length: 14 }, (_, i) => (
            <ellipse
              key={i}
              cx="120"
              cy="120"
              rx="110"
              ry="39"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
              transform={`rotate(${i * 13} 120 120)`}
            />
          ))}
      </g>
      <circle cx="120" cy="120" r="34" fill="var(--cream)" />
      <path
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
        d="M111 108v10m18-10v10m-26 7q17 23 34 0"
        fill="none"
      />
      <path d="M9 10h19m-9.5-9v18M212 230h19m-9.5-9v18" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

const clock = (seconds: number) => "0:" + String(Math.floor(seconds)).padStart(2, "0");

const RecordSite = memo(function RecordSite() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [saved, setSaved] = useState<number[]>([]);
  const [failed, setFailed] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const track = tracks[index];
  const [elapsed, setElapsed] = useState(0);
  const [queue, setQueue] = useState(false);
  const [favorites, setFavorites] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [muted, setMuted] = useState(false);
  function toggleSave() {
    const updated = liked ? saved.filter((i) => i !== index) : [...saved, index];
    setSaved(updated);
    try {
      localStorage.setItem("b-side-saved", JSON.stringify(updated.map((i) => tracks[i].title)));
    } catch {
      /* Private browsing can restrict storage. */
    }
  }
  // Each loop is 32 beats.
  const duration = 1920 / track.bpm;
  const liked = saved.includes(index);
  useEffect(() => {
    const player = audio.current!;
    player.src = source(0);
    try {
      const names = JSON.parse(localStorage.getItem("b-side-saved") ?? "[]");
      if (Array.isArray(names)) setSaved(tracks.flatMap((item, i) => (names.includes(item.title) ? [i] : [])));
    } catch {
      /* Keep session-only favorites if storage is unavailable. */
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) player.pause();
    });
    observer.observe(player.parentElement!);
    return () => {
      observer.disconnect();
      player.pause();
    };
  }, []);
  function play() {
    setFailed(false);
    const player = audio.current!;
    if (!player.src) player.src = source(index);
    player.play().catch((error) => {
      if (error.name !== "AbortError") setFailed(true);
    });
  }
  function step(direction: number, start = false) {
    const next = (index + direction + tracks.length) % tracks.length;
    const player = audio.current!;
    const resume = start || !player.paused;
    setElapsed(0);
    // Keep source changes and play() in the same user gesture.
    player.src = source(next);
    setPlaying(false);
    setIndex(next);
    setFailed(false);
    if (resume) play();
  }
  function source(i: number) {
    return "/audio/design/" + tracks[i].title.toLowerCase() + ".wav";
  }
  return (
    <div className="voy-site" data-ui>
      <DeviceChrome />
      <div className="side-player" data-queue={queue}>
        <audio
          ref={audio}
          preload="metadata"
          loop={repeat}
          muted={muted}
          onTimeUpdate={(e) => setElapsed(e.currentTarget.currentTime)}
          onEnded={() => step(1, true)}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => {
            setPlaying(false);
            setFailed(true);
          }}
        />
        <div className="side-scene">
          <Image key={index} src={track.photo} alt="" fill unoptimized />
          <div className="side-head">
            <b>
              <AudioLines />
              B-Side
            </b>
            <button
              aria-label={queue ? "Close queue" : "Open queue"}
              aria-expanded={queue}
              onClick={() => setQueue(!queue)}
            >
              {queue ? <X /> : <ListMusic />}
            </button>
          </div>
          <div className="side-title" aria-live="polite">
            <span>{failed ? "Audio unavailable" : playing ? "Now playing" : "Coastal sessions"}</span>
            <strong>{track.title}</strong>
            <b>
              {track.genre} &nbsp;·&nbsp; {track.bpm} BPM
            </b>
          </div>
        </div>
        <div className="side-library" role="group" aria-label="Track library">
          <div className="side-tabs">
            <button aria-pressed={!favorites} onClick={() => setFavorites(false)}>
              Queue
            </button>
            <button aria-pressed={favorites} onClick={() => setFavorites(true)}>
              Saved ({saved.length})
            </button>
          </div>
          <div className="side-list">
            {favorites && !saved.length && <p>Tap the heart to save a track.</p>}
            {tracks.map((item, i) => {
              if (favorites && !saved.includes(i)) return null;
              const active = i === index && playing;
              return (
                <button
                  key={item.title}
                  aria-current={i === index}
                  aria-label={(active ? "Pause track " : "Listen to ") + item.title}
                  onClick={() => {
                    setQueue(false);
                    if (i !== index) step(i - index, true);
                    else if (active) audio.current?.pause();
                    else play();
                  }}
                >
                  <Sleeve index={i} />
                  <span>
                    <b>{item.title}</b>
                    <small>{item.genre}</small>
                  </span>
                  {active ? <AudioLines aria-hidden="true" /> : <time>{clock(1920 / item.bpm)}</time>}
                </button>
              );
            })}
          </div>
        </div>
        <div className="side-deck">
          <div className="side-transport">
            <button
              className="side-save"
              aria-label={liked ? "Unsave " + track.title : "Save " + track.title}
              aria-pressed={liked}
              onClick={toggleSave}
            >
              <Heart fill={liked ? "currentColor" : "none"} />
            </button>
            <button aria-label="Previous track" onClick={() => step(-1)}>
              <SkipBack fill="currentColor" />
            </button>
            <button
              className="side-play"
              aria-label={(playing ? "Pause " : "Play ") + track.title}
              onClick={() => (playing ? audio.current?.pause() : play())}
            >
              {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
            </button>
            <button aria-label="Next track" onClick={() => step(1)}>
              <SkipForward fill="currentColor" />
            </button>
          </div>
          <label className="side-seek">
            <span>{clock(elapsed)}</span>
            <div>
              <div className="side-wave" aria-hidden="true">
                {track.waveform.map((level, i) => (
                  <i
                    key={i}
                    style={{ height: level + "%" }}
                    data-played={i / track.waveform.length < elapsed / duration}
                  />
                ))}
              </div>
              <input
                type="range"
                min="0"
                max={duration}
                step="0.01"
                value={elapsed}
                aria-label="Seek track"
                aria-valuetext={clock(elapsed)}
                onChange={(e) => {
                  const next = e.currentTarget.valueAsNumber;
                  audio.current!.currentTime = next;
                  setElapsed(next);
                }}
              />
            </div>
            <span>{clock(duration)}</span>
          </label>
          <div className="side-options">
            <button aria-label="Repeat track" aria-pressed={repeat} onClick={() => setRepeat(!repeat)}>
              <Repeat1 />
            </button>
            <button aria-label={muted ? "Unmute" : "Mute"} onClick={() => setMuted(!muted)}>
              {muted ? <VolumeX /> : <Volume2 />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export function ResponsiveDemo() {
  const region = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const manual = useRef(false);
  const reduced = useRef(false);
  const drag = useRef<{ x: number; start: number; mid: number; end: number } | null>(null);
  const [unfolded, setUnfolded] = useState(false);
  const [width, setWidth] = useState(390);
  const { scrollYProgress } = useScroll({ target: region, offset: ["start start", "end end"] });
  const spring = { stiffness: 155, damping: 25, mass: 1 };
  const tiltX = useSpring(0, spring);
  const tiltY = useSpring(0, spring);
  function look(event: PointerEvent<HTMLDivElement>) {
    if (reduced.current || event.pointerType !== "mouse" || drag.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    tiltX.set((event.clientX - bounds.left) / bounds.width - 0.5);
    tiltY.set((event.clientY - bounds.top) / bounds.height - 0.5);
  }
  function center() {
    tiltX.set(0);
    tiltY.set(0);
  }
  const fold = useSpring(0, spring);
  const viewport = useSpring(390, spring);
  // Both the edge drag and scroll path use the same breakpoints. Only the
  // width label and semantic controls need a React update during the morph.
  function renderWidth(value: number) {
    const w = Math.min(1440, Math.max(390, Math.round(value)));
    setWidth(w);
    frame.current?.style.setProperty("--tablet", String(clamp((value - 390) / 430)));
    frame.current?.style.setProperty("--desktop", String(clamp((value - 820) / 620)));
  }
  useMotionValueEvent(viewport, "change", renderWidth);
  useMotionValueEvent(fold, "change", (value) => {
    setUnfolded(value > 0.87);
  });
  function follow(p: number) {
    if (manual.current || reduced.current) return;
    fold.set(ease((p - 0.015) / 0.245));
    viewport.set(390 + 430 * ease((p - 0.31) / 0.265) + 620 * ease((p - 0.655) / 0.27));
  }
  useMotionValueEvent(scrollYProgress, "change", follow);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      reduced.current = preference.matches;
      if (reduced.current) {
        fold.jump(1);
        viewport.jump(viewport.get());
      } else if (!manual.current) fold.jump(ease((scrollYProgress.get() - 0.015) / 0.245));
    }
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, [fold, viewport, scrollYProgress]);
  function resize(w: number, instant = false) {
    manual.current = true;
    if (reduced.current || instant) {
      fold.jump(1);
      viewport.jump(w);
    } else {
      fold.set(1);
      viewport.set(w);
    }
  }
  function begin(e: PointerEvent<HTMLDivElement>) {
    if (e.button !== 0 || !e.isPrimary) return;
    center();
    const f = frame.current!;
    const sizes = Array.from(f.querySelectorAll<HTMLElement>(".voy-measure"), (item) => item.offsetWidth);
    e.currentTarget.setPointerCapture(e.pointerId);
    const start =
      clamp((width - 390) / 430) * (sizes[1] - sizes[0]) + clamp((width - 820) / 620) * (sizes[2] - sizes[1]);
    drag.current = { x: e.clientX, start, mid: sizes[1] - sizes[0], end: sizes[2] - sizes[0] };
    resize(width, true);
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const d = drag.current;
    if (!d || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const distance = d.start + (e.clientX - d.x) * 2;
    const w =
      distance <= d.mid
        ? 390 + 430 * clamp(distance / d.mid)
        : 820 + 620 * clamp((distance - d.mid) / (d.end - d.mid));
    resize(Math.round(w), true);
  }
  function replay() {
    if (reduced.current) {
      resize(390);
      return;
    }
    manual.current = false;
    region.current?.scrollIntoView({ block: "start", behavior: "smooth" });
    follow(scrollYProgress.get());
  }
  return (
    <section id="responsive" aria-labelledby="voy-title" className="voyage">
      <div className="voy-track" ref={region}>
        <m.div
          className="voy-pin"
          onPointerMove={look}
          onPointerLeave={center}
          style={
            { "--fold": fold, "--cursor-x": tiltX, "--cursor-y": tiltY } as import("motion/react").MotionStyle
          }
        >
          <div className="voy-art" ref={frame}>
            <div aria-hidden="true" className="voy-studio" />
            <div aria-hidden="true" className="voy-bloom">
              {Array.from({ length: 8 }, (_, i) => (
                <i key={i} style={{ rotate: `${45 * i}deg` }} />
              ))}
            </div>
            <div aria-hidden="true" className="voy-ground" />
            <div className="voy-beach">
              <Image src={beach} alt="" unoptimized fill />
            </div>
            <div className="voy-copy">
              <h2 id="voy-title">
                Every
                <br /> screen.
                <br /> Every
                <br /> interaction.
              </h2>
              <p>
                <ArrowDown /> Scroll to resize
              </p>
            </div>
            <div aria-hidden="true" className="voy-measure" />
            <div aria-hidden="true" className="voy-measure" />
            <div aria-hidden="true" className="voy-measure" />
            <div className="voy-device" data-mode={devices[mode(width)][0]}>
              <Hardware />
              <RecordSite />
              <div
                className="voy-edge"
                role="slider"
                style={{ visibility: unfolded ? "visible" : "hidden" }}
                tabIndex={0}
                aria-label="Resize website preview"
                aria-valuemin={390}
                aria-valuemax={1440}
                aria-valuenow={width}
                aria-valuetext={width + " pixels, " + devices[mode(width)][0]}
                onPointerDown={begin}
                onPointerMove={move}
                onLostPointerCapture={() => {
                  drag.current = null;
                }}
                onKeyDown={(e) => {
                  const steps: Record<string, number> = {
                    ArrowLeft: -10,
                    ArrowDown: -10,
                    ArrowRight: 10,
                    ArrowUp: 10,
                    PageUp: 100,
                    PageDown: -100,
                    Home: 390 - width,
                    End: 1440 - width,
                  };
                  if (!Object.hasOwn(steps, e.key)) return;
                  e.preventDefault();
                  resize(Math.max(390, Math.min(width + steps[e.key], 1440)), true);
                }}
              >
                <ArrowLeftRight size={20} />
              </div>
            </div>
          </div>
          <div className="voy-tools studio-frame">
            <div className="voy-size">
              <b>{width} px</b>
              <span>{unfolded ? "Drag the edge to resize" : "B-Side radio"}</span>
            </div>
            <div role="group" aria-label="Viewport">
              {devices.map(([label, w, Icon], i) => (
                <button key={label} onClick={() => resize(w)} aria-pressed={mode(width) === i}>
                  <Icon size={18} />
                  {label}
                </button>
              ))}
            </div>
            <button onClick={replay} className="voy-replay" aria-label="Reset preview size">
              <RotateCcw size={18} />
              <span>Reset</span>
            </button>
          </div>
        </m.div>
      </div>
    </section>
  );
}

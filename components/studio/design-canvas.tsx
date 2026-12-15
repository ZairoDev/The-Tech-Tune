"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  CloudCheck,
  Crop,
  Eye,
  EyeOff,
  Grid2X2,
  Hash,
  Image as Picture,
  Layers,
  Menu,
  Monitor,
  MousePointer2,
  Play,
  RectangleHorizontal,
  RotateCcw,
  Smartphone,
  Type,
  X,
} from "lucide-react";
import { WaveMark } from "./art";
import { Photo } from "./design-demos";

const layers = [
  { id: "heading", name: "Headline", icon: Type },
  { id: "photo", name: "Product", icon: Picture },
  { id: "nav", name: "Header", icon: Menu },
  { id: "cta", name: "Button", icon: RectangleHorizontal },
] as const;
type Layer = (typeof layers)[number]["id"];
const colours = ["cream", "lime", "purple", "coral"] as const;
const initial = { x: 6, y: 30 };
const constrain = (x: number, y: number) => ({
  x: Math.max(2, Math.min(x, 15)),
  y: Math.max(21, Math.min(y, 41)),
});

function Handles() {
  return (
    <span className="dc-handles" aria-hidden="true">
      <i />
      <i />
      <i />
      <i />
    </span>
  );
}

export function Canvas() {
  const [tone, setTone] = useState(0);
  const [selected, select] = useState<Layer>("heading");
  const [hidden, hide] = useState<Layer[]>([]);
  const [panel, setPanel] = useState<boolean | null>(null);
  const [compact, setCompact] = useState(false);
  const [phone, setPhone] = useState(false);
  const [preview, setPreview] = useState(false);
  const [grid, setGrid] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [large, setLarge] = useState(true);
  const [offset, setOffset] = useState(initial);
  const [dragging, setDragging] = useState(false);
  const [demo, setDemo] = useState(true);
  const [take, setTake] = useState(0);
  const origin = useRef({ x: 0, y: 0 });
  const editor = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLButtonElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const swatch = useRef<HTMLButtonElement>(null);
  const typeTool = useRef<HTMLButtonElement>(null);
  const showPanel = panel ?? !compact;

  useEffect(() => {
    const root = editor.current!;
    const observer = new ResizeObserver(([entry]) => {
      const narrow = entry.contentRect.width < 560;
      setCompact(narrow);
    });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // Animate to the controls' rendered positions so the pointer lands on the
  // same targets at every canvas size. No frame-by-frame React updates.
  useEffect(() => {
    const root = editor.current;
    const pointer = cursor.current;
    if (!demo || !root || !pointer) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) {
      setDemo(false);
      return;
    }
    const stop = () => {
      setTone(0);
      setLarge(true);
      setDemo(false);
    };
    const width = root.clientWidth;
    const resize = () => {
      if (root.clientWidth !== width) stop();
    };
    motion.addEventListener("change", stop);
    window.addEventListener("resize", resize);
    let cancelled = false;
    let animation: Animation | undefined;
    const track = async () => {
      const bounds = root.getBoundingClientRect();
      let x = bounds.width * 0.8,
        y = bounds.height * 0.55;
      const go = async (
        target: HTMLElement,
        dx: number,
        dy: number,
        duration: number,
        delay: number,
        click = true
      ) => {
        const box = target.getBoundingClientRect();
        const bounds = root.getBoundingClientRect();
        const tx = box.left - bounds.left + box.width * dx,
          ty = box.top - bounds.top + box.height * dy;
        const pose = (a: number, b: number, scale = 1) => `translate3d(${a}px,${b}px,0) scale(${scale})`;
        const path = Array.from({ length: 25 }, (_, i) => {
          const t = i / 24;
          const arc = t * (1 - t);
          return { transform: pose(x + (tx - x) * (t + 0.27 * arc), y + (ty - y) * t - arc * 74) };
        });
        animation = pointer.animate(path, {
          duration: duration * 0.8,
          delay,
          fill: "both",
          easing: getComputedStyle(root).getPropertyValue("--studio-ease").trim(),
        });
        await animation.finished;
        pointer.style.transform = pose(tx, ty);
        animation.cancel();
        if (!click || cancelled) return;
        animation = pointer.animate(
          [pose(tx, ty), pose(tx, ty, 0.78), pose(tx, ty)].map((transform) => ({ transform })),
          { duration: duration * 0.2 }
        );
        await animation.finished;
        x = tx;
        y = ty;
        animation.cancel();
      };
      setLarge(false);
      setTone(1);
      await go(typeTool.current!, 0.45, 0.42, 900, 420);
      if (cancelled) return;
      setLarge(true);
      await go(swatch.current!, 0.48, 0.46, 760, 220);
      if (cancelled) return;
      setTone(0);
      await go(title.current!, 0.98, 0.98, 950, 240, false);
    };
    const frame = requestAnimationFrame(() => {
      track().catch((error) => {
        if (!cancelled) throw error;
      });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      animation?.cancel();
      motion.removeEventListener("change", stop);
      window.removeEventListener("resize", resize);
    };
  }, [demo, take]);

  function reset() {
    select("heading");
    hide([]);
    setPanel(null);
    setGrid(false);
    setPhone(false);
    setOffset(initial);
    setTone(0);
    setZoom(false);
    setLarge(true);
    setPreview(false);
    setDemo(true);
    setTake((n) => n + 1);
  }
  function choose(id: Layer) {
    select(id);
    hide((items) => items.filter((v) => v !== id));
    if (compact) setPanel(false);
  }
  function start(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || e.button !== 0) return;
    const frame = e.currentTarget.parentElement!;
    origin.current = {
      x: e.clientX - (offset.x * frame.clientWidth) / 100,
      y: e.clientY - (offset.y * frame.clientHeight) / 100,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    choose("heading");
  }
  function drag(e: PointerEvent<HTMLButtonElement>) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const frame = e.currentTarget.parentElement!;
    setOffset(
      constrain(
        ((e.clientX - origin.current.x) * 100) / frame.clientWidth,
        ((e.clientY - origin.current.y) * 100) / frame.clientHeight
      )
    );
  }
  const active = (id: Layer) => !preview && selected === id && !hidden.includes(id);
  return (
    <div
      ref={editor}
      data-ui
      className="dc"
      data-panel={showPanel}
      data-preview={preview}
      data-phone={phone}
      data-compact={compact}
      onPointerDownCapture={() => setDemo(false)}
      onKeyDownCapture={(e) => {
        setDemo(false);
        if (e.key === "Escape") {
          setPreview(false);
          setPanel(null);
        }
      }}
    >
      <div className="dc-top">
        <WaveMark />
        <span>
          Onda <i>/</i> Storefront
        </span>
        <CloudCheck aria-label="Demo file" />
        <button aria-label="Reset and replay design" title="Reset and replay" onClick={reset}>
          <RotateCcw />
        </button>
        <button
          className="dc-play"
          title={preview ? "Return to editor" : "Preview design"}
          aria-pressed={preview}
          aria-label={preview ? "Return to editor" : "Preview design"}
          onClick={() => setPreview(!preview)}
        >
          {preview ? <X /> : <Play fill="currentColor" />}
        </button>
      </div>
      <div className="dc-work">
        <svg className="dc-dots" aria-hidden="true" width="100%" height="100%">
          <defs>
            <pattern id="onda-grid" width="16" height="16" patternUnits="userSpaceOnUse">
              <circle fill="currentColor" cx="8" cy="8" r=".85" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#onda-grid)" />
        </svg>
        {!preview && showPanel && (
          <div className="dc-layers">
            <div className="dc-layers-top">
              <b>Layers</b>
              <button aria-label="Close layers" onClick={() => setPanel(false)}>
                <X />
              </button>
            </div>
            <div className="dc-frame-name">
              <ChevronDown />
              <Hash /> Home
            </div>
            {layers.map(({ id, name, icon: Icon }) => (
              <div className="dc-row" key={id} data-hidden={hidden.includes(id)} data-selected={active(id)}>
                <button aria-pressed={active(id)} onClick={() => choose(id)}>
                  <Icon />
                  {name}
                </button>
                <button
                  aria-label={(hidden.includes(id) ? "Show " : "Hide ") + name}
                  onClick={() => hide(hidden.includes(id) ? hidden.filter((v) => v !== id) : [...hidden, id])}
                >
                  {hidden.includes(id) ? <EyeOff /> : <Eye />}
                </button>
              </div>
            ))}
          </div>
        )}
        <div className="dc-art">
          <div className="dc-label">
            <Hash /> Home <span>{phone ? "390 × 844" : "1440 × 1080"}</span>
          </div>
          <div
            className="dc-page"
            data-size={large ? "large" : "small"}
            style={{ background: `var(--studio-${colours[tone]})` }}
          >
            <button
              className="dc-nav"
              disabled={preview}
              hidden={hidden.includes("nav")}
              aria-label="Select header"
              onClick={() => choose("nav")}
            >
              <b>Onda</b>
              <span>Collection　　 Our story</span>
              <span>Bag (0)</span>
              {active("nav") && <Handles />}
            </button>
            <button
              className="dc-img"
              disabled={preview}
              hidden={hidden.includes("photo")}
              aria-label="Select product photograph"
              data-zoom={zoom}
              onClick={() => choose("photo")}
            >
              <Photo name="onda" priority alt="Onda fragrance bottle, black volcanic stone and red poppy" />
              {active("photo") && <Handles />}
            </button>
            <button
              className="dc-heading"
              ref={title}
              hidden={hidden.includes("heading")}
              disabled={preview}
              aria-label="Move headline by dragging or using arrow keys"
              style={{ left: offset.x + "%", top: (phone ? 69 + (offset.y - 30) * 0.2 : offset.y) + "%" }}
              onPointerDown={start}
              onPointerMove={drag}
              onLostPointerCapture={() => setDragging(false)}
              onClick={() => choose("heading")}
              onKeyDown={(e) => {
                if (!e.key.startsWith("Arrow")) return;
                e.preventDefault();
                choose("heading");
                setOffset(
                  constrain(
                    offset.x + Number(e.key === "ArrowRight") - Number(e.key === "ArrowLeft"),
                    offset.y + Number(e.key === "ArrowDown") - Number(e.key === "ArrowUp")
                  )
                );
              }}
            >
              Heat in
              <br />
              bloom.{active("heading") && <Handles />}
            </button>
            <button
              className="dc-buy"
              disabled={preview}
              hidden={hidden.includes("cta")}
              aria-label="Select button layer"
              onClick={() => choose("cta")}
            >
              Shop the scent <ArrowUpRight />
              {active("cta") && <Handles />}
            </button>
            {!preview && (grid || dragging) && (
              <div className="dc-guides" aria-hidden="true">
                {Array.from({ length: 6 }, (_, i) => (
                  <i key={i} />
                ))}
              </div>
            )}
          </div>
        </div>
        {!preview && (
          <div className="dc-fill" role="group" aria-label="Frame fill">
            <b>Fill</b>
            {colours.map((colour, i) => (
              <button
                key={colour}
                ref={i === 0 ? swatch : undefined}
                title={colour}
                aria-label={`Use ${colour} background`}
                aria-pressed={tone === i}
                onClick={() => setTone(i)}
              >
                <span style={{ background: `var(--studio-${colour})` }}>{tone === i && <Check />}</span>
              </button>
            ))}
          </div>
        )}
        <div className="dc-dock" role="group" aria-label="Canvas tools">
          {!preview && (
            <>
              <button
                title="Layers"
                aria-label="Layers"
                aria-pressed={showPanel}
                onClick={() => setPanel(!showPanel)}
              >
                <Layers />
              </button>
              <button
                title="Select headline"
                aria-label="Select headline"
                aria-pressed={active("heading")}
                onClick={() => choose("heading")}
              >
                <MousePointer2 fill="currentColor" />
              </button>
              <button
                title="Layout grid"
                aria-label="Toggle layout guides"
                aria-pressed={grid}
                onClick={() => setGrid(!grid)}
              >
                <Grid2X2 />
              </button>
              <button
                ref={typeTool}
                title="Headline size"
                aria-label="Change headline size"
                aria-pressed={large}
                onClick={() => {
                  choose("heading");
                  setLarge(!large);
                }}
              >
                <Type />
              </button>
              <button
                title="Crop photo"
                aria-label="Crop photo"
                aria-pressed={zoom}
                onClick={() => {
                  choose("photo");
                  setZoom(!zoom);
                }}
              >
                <Crop />
              </button>
            </>
          )}
          <button
            title={phone ? "Desktop view" : "Phone view"}
            aria-label="Toggle phone preview"
            aria-pressed={phone}
            onClick={() => setPhone(!phone)}
          >
            {phone ? <Monitor /> : <Smartphone />}
          </button>
        </div>
      </div>
      {demo && (
        <div className="dc-cursor" aria-hidden="true" ref={cursor}>
          <MousePointer2 fill="currentColor" />
          <b>Designer</b>
        </div>
      )}
    </div>
  );
}

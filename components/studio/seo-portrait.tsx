import Image from "next/image";
import { ArrowRight, Search } from "lucide-react";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { examples } from "./seo-content";

// Eyelid contours in the 1254px photograph, from the outer to inner edge of each eye.
// Each point is [x, upper lid, lower lid]. Keep the lids and reflections on the glass fixed.
const eyes = [
  { centre: 504, travel: 23, lids: [[416,619,623],[429,602,635],[450,588,641],[471,580,646],[500,575,646],[520,576,643],[544,583,638],[562,593,634],[582,606,631],[610,623,625]] },
  { centre: 757, travel: 12, lids: [[716,588,590],[731,570,589],[748,558,587],[765,553,585],[778,554,582],[790,559,577],[801,566,570]] },
];

function eyeRenderer(image: HTMLImageElement, canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const left = 410, top = 550;
  const { width, height } = canvas;
  ctx.drawImage(image, left, top, width, height, 0, 0, width, height);
  const source = ctx.getImageData(0, 0, width, height).data;
  const frame = ctx.createImageData(width, height);
  ctx.clearRect(0, 0, width, height);

  // Only the two eye openings need repainting. Taper motion into the corners
  // and under the lash line so the iris can move without dragging the skin.
  const pixels: { index: number; dx: number; dy: number; curve: number }[] = [];
  for (const { centre, travel, lids } of eyes) {
    for (let i = 1; i < lids.length; i++) {
      const [x0, t0, b0] = lids[i-1];
      const [x1, t1, b1] = lids[i];
      for (let x = x0; x < x1; x++) {
        const fraction = (x - x0) / (x1 - x0);
        const upper = t0 + (t1 - t0) * fraction;
        const lower = b0 + (b1 - b0) * fraction;
        const weight = Math.min(1, (x - lids[0][0]) / (travel * 2), (lids[lids.length-1][0] - x) / (travel * 2));
        for (let y = Math.ceil(upper); y < lower; y++) {
          const edge = Math.min(y - upper, lower - y);
          const depth = Math.min(1, edge / (travel * .65));
          const index = ((y - top) * width + x - left) * 4;
          frame.data[index + 3] = 255 * Math.min(1, edge / 3);
          pixels.push({ index, dx: travel * weight, dy: travel * .34 * depth,
            curve: (x - centre) / (travel * 9) });
        }
      }
    }
  }

  return (horizontal: number, vertical: number) => {
    for (const { index, dx, dy, curve } of pixels) {
      const x = -horizontal * dx;
      const y = (-vertical + horizontal * curve) * dy;
      const a = Math.floor(x), b = Math.floor(y);
      const u = x - a, v = y - b;
      const start = index + 4 * (a + b * width);
      for (let c = 0; c < 3; c++) {
        const p = start + c;
        const q = p + width * 4;
        frame.data[index+c] = (source[p]*(1-u) + source[p+4]*u)*(1-v) + (source[q]*(1-u) + source[q+4]*u)*v;
      }
    }
    ctx.putImageData(frame, 0, 0);
  };
}

function Portrait({ reduced }: { reduced: boolean }) {
  const photo = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const image = photo.current!;
    const layer = canvas.current!;
    if (reduced) return;
    let paint: ReturnType<typeof eyeRenderer>;
    let frame = 0, x = 0, y = 0, goalX = 0, goalY = 0;
    function tick() {
      x += (goalX - x) * .19;
      y += (goalY - y) * .19;
      paint?.(x, y);
      frame = Math.abs(goalX-x) + Math.abs(goalY-y) > .003 ? requestAnimationFrame(tick) : 0;
    }
    function look(event?: PointerEvent) {
      if (!image.naturalWidth) return;
      const bounds = image.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > innerHeight) return;
      const dx = event ? event.clientX - bounds.left - bounds.width * .402 : 0;
      const dy = event ? event.clientY - bounds.top - bounds.height * .483 : 0;
      const distance = Math.hypot(dx, dy, bounds.width * .32);
      goalX = dx / distance;
      goalY = dy / distance;
      paint ??= eyeRenderer(image, layer);
      if (!frame) frame = requestAnimationFrame(tick);
    }
    const reset = () => look();
    const move = (e: PointerEvent) => { if (e.pointerType !== "touch") look(e); };
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
      layer.getContext("2d")?.clearRect(0, 0, layer.width, layer.height);
    };
  }, [reduced]);

  return <>
    <Image ref={photo} src="/images/seo/portrait.webp" alt="A woman looking through a magnifying glass" width={1254} height={1254} priority unoptimized />
    <canvas ref={canvas} className="rank-eyes" width={400} height={100} aria-hidden="true" />
  </>;
}

type Props = { query: string; onChange: (value: string) => void; onSearch: (value: string) => void };

export function SearchPortrait({ query, onChange, onSearch }: Props) {
  const reduced = useReducedMotion();
  const hint = useRef<HTMLSpanElement>(null);
  const index = useRef(0);

  useEffect(() => {
    const line = hint.current!;
    if (query || reduced) return;
    let timer: number;
    let length = examples[index.current].query.length;
    let erasing = true;
    line.textContent = examples[index.current].query;
    function type() {
      const phrase = examples[index.current].query;
      length += erasing ? -1 : 1;
      line.textContent = phrase.slice(0, length);
      if (!length) {
        erasing = false;
        index.current = (index.current + 1) % examples.length;
      } else if (length === phrase.length) {
        erasing = true;
      }
      timer = window.setTimeout(type, !length ? 320 : length === phrase.length ? 2300 : erasing ? 34 : 79);
    }
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      if (entry.isIntersecting) timer = window.setTimeout(type, 1800);
    });
    observer.observe(line);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
      line.textContent = examples[0].query;
      index.current = 0;
    };
  }, [query, reduced]);

  return (
    <div className="rank-portrait">
      <Portrait reduced={!!reduced} />
      <form className="rank-query" role="search" aria-label="Search studio examples"
        onSubmit={event => { event.preventDefault(); onSearch(query.trim() || examples[index.current].query); }}>
        <Search size={24} aria-hidden="true" />
        <div className="rank-entry">
          <input type="search" aria-label="Search examples of bags, stays or rentals" autoComplete="off" value={query}
            maxLength={80} onChange={event => onChange(event.target.value)} />
          <span ref={hint} aria-hidden="true" hidden={!!query}>{examples[0].query}</span>
        </div>
        <button type="submit" aria-label="Show search example"><ArrowRight size={24} /></button>
      </form>
    </div>
  );
}

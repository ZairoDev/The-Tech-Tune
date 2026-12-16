import type { SVGProps } from "react";

export function WaveMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 42 32" fill="none" aria-hidden="true" {...props}>
      <path d="M1 16h7l4-9 7 20 7-24 6 13h9" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const spark = "M0-54V54M-54 0H54M-38-38L38 38M38-38L-38 38";
const ribbon = "M414 463c38-3 72-36 74-56 2-17-23-20-35-5-13 17 2 42 28 41 23-1 48-18 59-43";

export function SignalArtwork() {
  return (
    <svg viewBox="0 0 620 605" fill="none" aria-hidden="true">
      <defs>
        <pattern id="studio-art-grid" width="31" height="31" patternUnits="userSpaceOnUse">
          <path d="M31 0H0V31" stroke="#26203b" strokeOpacity=".14" />
        </pattern>
        <linearGradient id="studio-record-face" x1="-180" y1="-210" x2="165" y2="175" gradientUnits="userSpaceOnUse">
          <stop stopColor="#383047" /><stop offset=".48" stopColor="#16131c" /><stop offset="1" stopColor="#2e243e" />
        </linearGradient>
        <linearGradient id="studio-record-rim" x1="-172" x2="172" gradientUnits="userSpaceOnUse">
          <stop stopColor="#131019" /><stop offset=".48" stopColor="#544464" /><stop offset="1" stopColor="#18131f" />
        </linearGradient>
      </defs>
      <path d="M0 0h620v605H0z" fill="url(#studio-art-grid)" />
      <g stroke="#252033" strokeOpacity=".46">
        <circle cx="309" cy="301" r="220" strokeDasharray="3 7" />
        <ellipse cx="311" cy="309" rx="275" ry="97" transform="rotate(-42 311 309)" />
        <path d="M37 307h546M310 38v529" strokeDasharray="2 7" />
      </g>
      <g transform="translate(296 301) rotate(-35) scale(1 .79)">
        {[24, 20, 16, 12, 8, 4].map((offset) => (
          <circle key={offset} cx={-offset * .45} cy={offset} r="186" fill="url(#studio-record-rim)" stroke="#19131e" />
        ))}
        <circle r="186" fill="url(#studio-record-face)" stroke="#0f0d13" strokeWidth="2" />
        {Array.from({ length: 28 }, (_, index) => (
          <circle key={index} r={74 + index * 3.95} stroke={index % 4 === 0 ? "#a090ab" : "#7f6d8d"} strokeOpacity={index % 4 === 0 ? .43 : .26} strokeWidth={index % 4 === 0 ? 1.4 : .8} />
        ))}
        <path d="M-166-65a178 178 0 0 1 124-108M62 167a178 178 0 0 0 105-106" stroke="#dcc9e8" strokeOpacity=".44" strokeWidth="2" />
        <circle r="67" fill="#ff694b" stroke="#111016" strokeWidth="3" />
        <circle r="56" stroke="#23181b" strokeDasharray="2 4" />
        <path d="M-43 0h16l8-17L-5 25l13-48 12 23h23" stroke="#21191b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle r="4" fill="#1a1519" />
        <text y="-34" textAnchor="middle" fill="#25181b" fontSize="8" fontWeight="800" letterSpacing="2">THE TECH TUNE</text>
        <text y="42" textAnchor="middle" fill="#25181b" fontSize="8" fontWeight="800" letterSpacing="2">STUDIO SIGNAL</text>
      </g>
      <g className="studio-art-accent">
        <g transform="translate(474 129) rotate(15)">
          <path d={spark} transform="translate(-8 9)" stroke="#862d2a" strokeWidth="26" strokeLinecap="round" />
          <path d={spark} stroke="#1b1521" strokeWidth="26" strokeLinecap="round" />
          <path d={spark} stroke="#ff694b" strokeWidth="23" strokeLinecap="round" />
          <path d="M-1-52v39m16-3 24-24" stroke="#ffb5a2" strokeWidth="2" strokeLinecap="round" />
        </g>
        <path d={ribbon} transform="translate(-1 10)" stroke="#637228" strokeWidth="24" strokeLinecap="round" />
        <path d={ribbon} stroke="#211931" strokeWidth="25" strokeLinecap="round" />
        <path d={ribbon} stroke="#dcf477" strokeWidth="22" strokeLinecap="round" />
        <path d="M418 458c37-6 69-37 66-52" stroke="#f4ffc4" strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g fill="#282137">
        <path d="M115 113h2v36h-2zM98 130h36v2H98zM509 337h2v26h-2zM497 349h26v2h-26z" />
        <circle cx="110" cy="428" r="5" /><circle cx="529" cy="234" r="5" /><circle cx="197" cy="90" r="3" />
      </g>
      <path d="M66 489h17l5-12 9 23 10-32 10 21h23" stroke="#282137" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StudioGlyph({ kind }: { kind: "design" | "develop" | "mobile" | "grow" | "strategy" }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      {kind === "design" && <path d={spark} transform="translate(50 50) scale(.71)" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />}
      {kind === "develop" && <path d="M34 22 9 50l25 28m32-56 25 28-25 28M58 14 42 86" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === "mobile" && <path d="M34 8h32a10 10 0 0 1 10 10v64a10 10 0 0 1-10 10H34a10 10 0 0 1-10-10V18a10 10 0 0 1 10-10ZM43 20h14M44 80h12" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === "grow" && <path d="M13 78 39 52l16 16L86 29M62 29h24v24" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />}
      {kind === "strategy" && <g stroke="currentColor" strokeWidth="6"><circle cx="50" cy="50" r="36" /><circle cx="50" cy="50" r="23" /><circle cx="50" cy="50" r="9" /><path d="m51 49 35-35" /></g>}
    </svg>
  );
}

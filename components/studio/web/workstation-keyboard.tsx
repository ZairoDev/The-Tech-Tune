import { Check, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const previews = { Code: "Cursor", Design: "Figma", Layers: "React" };

// Measured key boundaries in the 1672 × 941 workstation photograph.
const rows = [
  { y: 636, bottom: 665, labels: ["Esc"], edges: [461, 519] },
  { y: 637, bottom: 665, labels: ["F1", "F2", "F3", "F4"], edges: [546, 577, 608, 640, 670] },
  { y: 637, bottom: 665, labels: ["F5", "F6", "F7", "F8"], edges: [686, 716, 747, 778, 809] },
  { y: 638, bottom: 667, labels: ["Code", "Design", "Layers"], edges: [836, 880, 924, 967] },
  { y: 666, bottom: 689, labels: [..."1234567890-=", "Backspace"],
    edges: [450, 484, 519, 554, 588, 623, 658, 693, 728, 763, 799, 836, 875, 968] },
  { y: 689, bottom: 711, labels: ["Tab", ..."QWERTYUIOP[]"],
    edges: [442, 494, 529, 564, 600, 636, 671, 706, 741, 777, 813, 850, 885, 968] },
  { y: 711, bottom: 733, labels: ["Caps", ..."ASDFGHJKL;'", "Enter"],
    edges: [434, 497, 532, 568, 603, 639, 675, 711, 747, 783, 820, 857, 892, 969] },
  { y: 733, bottom: 756, labels: ["Shift", ..."ZXCVBNM,./", "Shift"],
    edges: [426, 506, 544, 581, 618, 655, 692, 729, 766, 804, 842, 880, 969] },
  { y: 756, bottom: 785, labels: ["Ctrl", "Alt", "Space", "Alt", "←", "→"],
    edges: [416, 474, 532, 790, 854, 914, 970] },
];
const keys = rows.flatMap(({ labels, edges, y, bottom }, row) =>
  labels.map((label, i) => {
    const left = edges[i];
    const right = edges[i + 1];
    const inset = (970 - left) * .014;
    const points = `${left},${y} ${right},${y} ${right - inset},${bottom} ${left - inset},${bottom}`;
    return { label, points, id: row + "-" + i };
  })
);

// A short switch snap, a lower housing knock and a quieter spring return.
function switchSample(context: AudioContext) {
  const rate = context.sampleRate;
  const sample = context.createBuffer(1, Math.ceil(rate * .135), rate);
  const data = sample.getChannelData(0);
  let noise = 0;
  const strikes = [[0, 1850, .42], [.008, 410, .52], [.074, 970, .24]];
  for (let i = 0; i < data.length; i++) {
    const time = i / rate;
    noise += .44 * (Math.random() * 2 - 1 - noise);
    for (const [offset, pitch, gain] of strikes) {
      const t = time - offset;
      if (t < 0) continue;
      const phase = 2 * Math.PI * pitch * t;
      data[i] += gain * (noise * Math.exp(-340 * t)
        + .48 * Math.sin(phase) * Math.exp(-105 * t)
        + .25 * Math.sin(phase * 2.67) * Math.exp(-170 * t));
    }
  }
  return sample;
}

type Props = { onChangeProject: (step: number) => void; onPreview: (name: string) => void };

export function WorkstationKeyboard({ onChangeProject, onPreview }: Props) {
  const audio = useRef<{ context: AudioContext; sample: AudioBuffer } | null>(null);
  const [muted, setMuted] = useState(false);
  const typed = useRef("");
  const [readout, setReadout] = useState("");
  const clear = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => {
    clearTimeout(clear.current);
    void audio.current?.context.close();
  }, []);

  function press(label: string, key: Element) {
    // Keep a quick tap visible for a few frames. :active covers longer holds.
    key.classList.add("is-tapped");
    window.setTimeout(() => key.classList.remove("is-tapped"), 105);
    const silent = label === "F4" ? !muted : muted;
    if (label === "F4") setMuted(silent);
    if (!silent && window.AudioContext) {
      if (!audio.current) {
        const context = new AudioContext();
        audio.current = { context, sample: switchSample(context) };
      }
      const { context, sample } = audio.current;
      if (context.state === "suspended") void context.resume();
      const source = context.createBufferSource();
      source.buffer = sample;
      source.playbackRate.value = (label === "Space" ? .78 : 1) + Math.random() * .07;
      source.connect(context.destination);
      source.start();
    }
    if (label in previews) onPreview(previews[label as keyof typeof previews]);
    if (label === "Esc") onPreview("");
    if (["Enter", "Space", "→"].includes(label)) onChangeProject(1);
    if (label === "←") onChangeProject(-1);

    if (label === "Backspace") typed.current = typed.current.slice(0, -1);
    else if (label.length === 1 && label !== "←" && label !== "→") typed.current = (typed.current + label).slice(-6);
    else typed.current = "";
    const message = label === "F4" ? (silent ? "Muted" : "Sound on") : label;
    setReadout(typed.current || (["Backspace", "Esc"].includes(label) ? "" : message));
    clearTimeout(clear.current);
    clear.current = setTimeout(() => {
      typed.current = "";
      setReadout("");
    }, 1800);
  }

  return <>
    <svg className="web-board" viewBox="400 630 580 160" tabIndex={0} role="group"
      aria-label="Demo keyboard. Type here to play. Space changes site. Escape returns to the site. F4 toggles sound."
      onKeyDown={event => {
        if (event.ctrlKey || event.metaKey || event.altKey || event.key === "Tab") return;
        const aliases: Record<string, string> = { " ": "Space", Escape: "Esc", ArrowLeft: "←", ArrowRight: "→" };
        const key = aliases[event.key] ?? (event.key.length === 1 ? event.key.toUpperCase() : event.key);
        const match = keys.find(item => item.label === key);
        if (!match) return;
        event.preventDefault();
        if (event.repeat) return;
        const cap = event.currentTarget.querySelector(`[data-switch="${match.id}"]`);
        if (!cap) return;
        cap.classList.add("is-down");
        press(key, cap);
      }}
      onKeyUp={event => event.currentTarget.querySelectorAll(".is-down").forEach(key => key.classList.remove("is-down"))}
      onBlur={event => event.currentTarget.querySelectorAll(".is-down").forEach(key => key.classList.remove("is-down"))}>
      <defs>
        <pattern id="printed-board" patternUnits="userSpaceOnUse" width="1672" height="941">
          <image href="/images/web/workstation-printed.webp" width="1672" height="941" />
        </pattern>
      </defs>
      {keys.map(({ label, points, id }) => (
          <g key={id} data-switch={id} data-label={label}
            className="web-switch"
            onPointerDown={event => {
              if (event.pointerType !== "touch" && event.button === 0) press(label, event.currentTarget);
            }}
            onPointerUp={event => {
              // A vertical swipe cancels the pointer before release.
              if (event.pointerType === "touch") press(label, event.currentTarget);
            }}>
            <polygon points={points} fill="var(--studio-ink)" fillOpacity=".52" />
            <polygon className="web-plunger" points={points} fill="url(#printed-board)" />
          </g>
      ))}
    </svg>
    <button className="web-keyboard-display" type="button" aria-label="Mute keyboard clicks"
      aria-pressed={muted} onClick={event => press("F4", event.currentTarget)}>
      {readout ? <><span>Input</span><strong>{readout}</strong></> :
        <><span>Design <Check /></span><span>Develop <Check /></span><span>Deploy {muted ? <VolumeX /> : <Volume2 />}</span></>}
    </button>
  </>;
}

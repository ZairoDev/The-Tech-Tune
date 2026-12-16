"use client";

import Image from "next/image";
import { BatteryFull, Check, Pause, Play, Signal, Wifi } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "../interactions";

const options = {
  ios: {
    label: "iPhone",
    title: "Start with iOS.",
    text: "iOS runs on iPhones. If that’s what everyone uses, launch on the App Store first. Android can wait.",
  },
  android: {
    label: "Android",
    title: "Start with Android.",
    text: "We’ll test on the Android phones people carry, from Samsung to Google Pixel, then release on Google Play.",
  },
  both: {
    label: "Both",
    title: "One app, two stores.",
    text: "Give iPhone and Android users the same features. We’ll test on both and release on the App Store and Google Play.",
  },
};

type Choice = keyof typeof options;
type Device = Exclude<Choice, "both">;

type PlayerProps = {
  device: Device;
  playing: boolean;
  elapsed: number;
  disabled: boolean;
  onToggle: () => void;
};

function PlayerFace({ device, playing, elapsed, disabled, onToggle }: PlayerProps) {
  const iphone = device === "ios";
  const Action = playing ? Pause : Play;

  return (
    <div className={`player-phone player-${device}`} aria-hidden={disabled}>
      <div className="player-face">
        <Image className="player-hardware" src={`/images/mobile/${iphone ? "iphone" : "android"}-player.webp`}
          width={1024} height={1536} unoptimized alt="" />
        <button className="player-screen" type="button" disabled={disabled} onClick={onToggle}
          aria-label={`${playing ? "Pause" : "Play"} On Air on ${options[device].label} preview`}>
          <span className="player-status">
            9:41
            <span><Signal /><Wifi /><BatteryFull /></span>
          </span>
          <span className="player-app">
            <span className="player-heading">
              {options[device].label}
              <span className="player-levels">
                {[8, 15, 21, 12, 18, 8].map((height, i) => (
                  <span key={i} style={{ height: `${height / 2}cqw`, animationDelay: `${i * -.19}s` }} />
                ))}
              </span>
            </span>
            <span className="player-sleeve">
              <Image src="/images/mobile/on-air.webp" alt="" width={520} height={520} unoptimized />
            </span>
            <span className="player-track"><strong>On Air</strong>The Tech Tune</span>
            <span className="player-time">
              <span className="player-progress" />
              <span>0:{String(elapsed).padStart(2, "0")}</span><span>0:20</span>
            </span>
            <span className="player-action"><Action fill="currentColor" />{playing ? "Pause" : "Play"}</span>
          </span>
        </button>
      </div>
    </div>
  );
}

export function Platforms() {
  const [choice, choose] = useState<Choice>("both");
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [failed, setFailed] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const artwork = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const player = audio.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) player.pause();
    });
    observer.observe(artwork.current!);
    return () => observer.disconnect();
  }, []);

  async function toggle() {
    const player = audio.current!;
    if (!player.paused) return player.pause();
    setFailed(false);
    if (player.ended) player.currentTime = 0;
    try {
      await player.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) setFailed(true);
    }
  }

  return (
    <section className="mobile-platforms studio-section" aria-labelledby="mobile-platforms-title">
      <div className="studio-frame mobile-split">
        <Reveal className="platform-copy">
          <p className="mobile-kicker">Your first release</p>
          <h2 id="mobile-platforms-title">iOS, Android,<br />or both?</h2>
          <fieldset className="platform-choice">
            <legend>Which phones will people use?</legend>
            {(Object.keys(options) as Choice[]).map(key => (
              <label key={key}>
                <input type="radio" name="platform" checked={key === choice} onChange={() => choose(key)} />
                {choice === key && <Check size={17} aria-hidden="true" />}
                {options[key].label}
              </label>
            ))}
          </fieldset>
          <div className="platform-answer" aria-live="polite" aria-atomic="true">
            {Object.entries(options).map(([key, answer]) => (
              <div key={key} aria-hidden={key !== choice}>
                <h3>{answer.title}</h3>
                <p>{answer.text}</p>
              </div>
            ))}
          </div>
          <p className="player-hint" role="status">{failed ? "Audio couldn’t load. Tap a phone to retry." : playing ? "Switch phones mid-song." : "Tap a phone to play (20s)."}</p>
        </Reveal>
        <div className="platform-art" data-choice={choice} data-playing={playing} ref={artwork}>
          <div className="player-stage">
            <svg className="player-wire" viewBox="0 0 600 540" fill="none" aria-hidden="true">
              <path d="M-12 352 C157 305 58 156 10 225 S89 478 308 272 628 84 608 205 460 286 544 191 658 148 780 193" stroke="var(--studio-cream)" strokeWidth="9" />
              <path d="M245 55 224 17m54 29-1-43m31 51 21-37M27 406l-30 27m47-8-10 33m529-73 34 21m-54 2 15 39" stroke="currentColor" strokeWidth="7" />
            </svg>
            {(["ios", "android"] as const).map(device => (
              <PlayerFace key={device} device={device} playing={playing} elapsed={elapsed}
                disabled={choice !== "both" && choice !== device} onToggle={toggle} />
            ))}
          </div>
          <audio ref={audio} src="/audio/studio-on-air.wav" preload="none"
            onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
            onTimeUpdate={({ currentTarget }) => {
              setElapsed(Math.floor(currentTarget.currentTime));
              artwork.current?.style.setProperty("--progress", String(currentTarget.currentTime / currentTarget.duration || 0));
            }} />
        </div>
      </div>
    </section>
  );
}

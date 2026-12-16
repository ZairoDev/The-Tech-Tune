"use client";

import { useLayoutEffect, type RefObject } from "react";

// Screen bounds measured in the 1254px square photo, placed 6% below the art's top.
const screen = { x: 699 / 1254, y: 589 / 1254 + .06, width: 476 / 1254, height: 1056 / 1254, angle: 8.15 };

function smooth(value: number) {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
}

export function usePhoneZoom(root: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const track = root.current!;
    const stage = track.querySelector<HTMLElement>(".phone-stage")!;
    const hero = stage.querySelector<HTMLElement>(".mobile-hero")!;
    const copy = hero.querySelector<HTMLElement>(".studio-hero-copy")!;
    const art = stage.querySelector<HTMLElement>(".mobile-art")!;
    const demo = stage.querySelector<HTMLElement>(".mobile-demo")!;
    const app = stage.querySelector<HTMLElement>(".sample")!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");
    let frame = 0;
    let draw = () => {};

    function measure() {
      if (!motion.matches) {
        hero.inert = demo.inert = false;
        copy.inert = false;
        art.style.transform = app.style.transform = "";
        draw = () => {};
        return;
      }

      // Both elements are positioned relative to the stage. Offset metrics
      // stay independent of the transforms from the previous scroll frame.
      const size = art.offsetWidth;
      const dx = app.offsetLeft + app.offsetWidth / 2 - art.offsetLeft - size * screen.x;
      const dy = app.offsetTop + app.offsetHeight / 2 - art.offsetTop - size * screen.y;
      const scaleX = size * screen.width / app.offsetWidth;
      const scaleY = size * screen.height / app.offsetHeight;
      const pinTop = demo.offsetHeight - stage.offsetHeight;
      const travel = track.offsetHeight - stage.offsetHeight;
      stage.style.top = pinTop + "px";
      art.style.transformOrigin = `${screen.x * 100}% ${screen.y * 100}%`;
      stage.style.setProperty("--ready", "1");
      let previous = -1;

      draw = () => {
        const t = Math.min(1, Math.max(0, (pinTop - track.getBoundingClientRect().top) / travel));
        if (previous === t) return;
        previous = t;
        const zoom = smooth(t / .88);
        const turn = -screen.angle * smooth(t / .65);
        const reveal = smooth((t - .32) / .36);
        const y = scaleY + (1 - scaleY) * zoom;
        // Keep the device proportional until it faces the viewer.
        const narrow = y * scaleX / scaleY;
        const x = narrow + (1 - narrow) * smooth((t - .55) / .33);
        // Straighten the photographed glass before scaling it in the live UI's axes.
        // The side edges drift ~22px over 1056px, the bottom edge ~3px over 476px.
        const rotation = `rotate(${screen.angle + turn}deg)`;
        const rectify = `matrix(1, .006, .021, 1, 0, 0) rotate(${-screen.angle}deg)`;
        art.style.transform = `translate3d(${dx * zoom}px,${dy * zoom}px,0) ${rotation} scale(${x / scaleX},${y / scaleY}) ${rectify}`;
        app.style.transform = `translate3d(${dx * (zoom - 1)}px,${dy * (zoom - 1)}px,0) ${rotation} scale(${x},${y})`;
        app.style.setProperty("--photo-width", String(Math.max(1, y / x)));
        app.style.setProperty("--photo-height", String(Math.max(1, x / y)));
        stage.style.setProperty("--intro", String(1 - smooth(t / .35)));
        stage.style.setProperty("--dark", String(smooth((t - .15) / .55)));
        stage.style.setProperty("--live", String(reveal));
        stage.style.setProperty("--finish", String(smooth((t - .68) / .14)));
        stage.style.setProperty("--unframe", String(smooth((t - .82) / .06)));
        hero.inert = t >= .8;
        copy.inert = t >= .35;
        demo.inert = t < .8;
      };
      draw();
    }

    function scroll() {
      if (!frame) frame = requestAnimationFrame(() => {
        frame = 0;
        draw();
      });
    }

    const observer = new ResizeObserver(measure);
    for (const element of [stage, track, hero, art, demo, app]) observer.observe(element);
    measure();
    motion.addEventListener("change", measure);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      motion.removeEventListener("change", measure);
      window.removeEventListener("scroll", scroll);
    };
  }, [root]);
}

"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState, type RefObject } from "react";
import {
  cubicBezier,
  m,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import styles from "./aperture-scroll-hero.module.css";

const cn = (...c: Array<string | false | null | undefined>) => c.filter(Boolean).join(" ");
// Scroll progress (0 to 1 over the whole hero) at which the window is fully open, and when the pitch fades in.
const OPEN_BY = 0.6;
const REVEAL = [0, 0.5, 0.75, 1];
const OPEN_EASE = cubicBezier(0.76, 0, 0.24, 1);
const CLOSED_RADIUS_PX = 0;

interface Inset {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

// A clip-path that starts as the slot in the headline and opens to the whole stage as `openness` goes 0 → 1.
function useAperture(
  stageRef: RefObject<HTMLElement | null>,
  slotRef: RefObject<HTMLElement | null>,
  openness: MotionValue<number>,
): MotionValue<string> {
  const slot = useMotionValue<Inset | null>(null);
  const clipPath = useMotionValue("inset(50%)");

  const write = () => {
    const inset = slot.get();
    const open = openness.get();
    // Until the slot is measured, keep the window shut rather than flashing it open.
    if (!inset) {
      clipPath.set("inset(50%)");
      return;
    }
    const closed = 1 - open;
    const radius = CLOSED_RADIUS_PX * closed;
    clipPath.set(
      `inset(${inset.top * closed}px ${inset.right * closed}px ${inset.bottom * closed}px ${inset.left * closed}px round ${radius}px)`,
    );
  };

  useMotionValueEvent(openness, "change", write);
  useMotionValueEvent(slot, "change", write);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const box = stage.getBoundingClientRect();
      const hole = slotRef.current?.getBoundingClientRect();
      if (!hole) return;
      slot.set({
        top: hole.top - box.top,
        right: box.right - hole.right,
        bottom: box.bottom - hole.bottom,
        left: hole.left - box.left,
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    const title = stage.querySelector("h1");
    if (title) observer.observe(title);
    title?.querySelectorAll("span").forEach((word) => observer.observe(word));
    const fonts = document.fonts;
    const onFonts = () => measure();
    fonts?.addEventListener("loadingdone", onFonts);
    void fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    const frame = requestAnimationFrame(measure);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      fonts?.removeEventListener("loadingdone", onFonts);
      window.removeEventListener("resize", measure);
    };
  }, [stageRef, slotRef, slot]);

  return clipPath;
}

export interface ApertureCta {
  label: string;
  href: string;
}

export interface ApertureImage {
  src: StaticImageData;
  alt: string;
  position?: string;
}

export interface ApertureScrollProps {
  // The headline's two halves; the window opens between them.
  titleStart: string;
  titleEnd: string;
  description: string;
  primaryCta: ApertureCta;
  secondaryCta?: ApertureCta;
  image?: ApertureImage;
  eyebrow?: string;
  // How many screens of scrolling the opening takes.
  scrollScreens?: number;
  className?: string;
}

// A scroll-driven hero: a small window sits between the two halves of the headline. As you scroll the halves
// part and the window opens to fill the screen, revealing the pitch. Reduced motion shows it open.
export function ApertureScroll({
  titleStart,
  titleEnd,
  description,
  primaryCta,
  secondaryCta,
  image,
  eyebrow,
  scrollScreens = 3,
  className,
}: ApertureScrollProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef<HTMLSpanElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const fullyOpen = useMotionValue(1);
  const progress = shouldReduceMotion ? fullyOpen : scrollYProgress;

  const openness = useTransform(progress, [0, OPEN_BY], [0, 1], { ease: OPEN_EASE });
  const clipPath = useAperture(stageRef, slotRef, openness);
  const startX = useTransform(openness, [0, 1], ["0vw", "-40vw"]);
  const endX = useTransform(openness, [0, 1], ["0vw", "40vw"]);
  const titleOpacity = useTransform(openness, [0, 0.7], [1, 0]);
  const contentOpacity = useTransform(progress, REVEAL, [0, 0, 1, 1]);
  const contentY = useTransform(progress, REVEAL, [24, 24, 0, 0]);
  const [isRevealed, setIsRevealed] = useState(false);
  useMotionValueEvent(contentOpacity, "change", (value) => setIsRevealed(value > 0.5));
  const isOpen = !!shouldReduceMotion || isRevealed;

  useEffect(() => {
    const section = sectionRef.current;
    const header = document.querySelector<HTMLElement>(".studio-header");
    if (!section || !header) return;
    const fit = () => {
      section.style.marginTop = `-${header.getBoundingClientRect().height}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ height: `${shouldReduceMotion ? 100 : scrollScreens * 100}svh` }}
      className={cn(styles.section, className)}
    >
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.mast}>
          {eyebrow ? (
            <m.p style={{ opacity: titleOpacity }} className={styles.eyebrow}>
              <span /> {eyebrow}
            </m.p>
          ) : null}
          <h1 className={styles.title}>
            <m.span style={{ x: startX, opacity: titleOpacity }}>{titleStart}</m.span>
            <span ref={slotRef} aria-hidden className={styles.slot} />
            <m.span style={{ x: endX, opacity: titleOpacity }}>{titleEnd}</m.span>
          </h1>
        </div>
        <m.div style={{ clipPath, WebkitClipPath: clipPath }} className={styles.window}>
          <div className={styles.field}>
            <svg className={styles.spiral} viewBox="40 40 720 720" aria-hidden="true">
  <path d="M442.9 370.6L445.9 373.1L448.7 375.9L451.4 379L453.9 382.3L456.1 385.9L458.2 389.7L459.9 393.7L461.4 397.9L462.6 402.3L463.4 406.8L463.9 411.5L464.1 416.3L463.9 421.1L463.4 426L462.4 431L461.1 435.9L459.4 440.8L457.3 445.6L454.8 450.3L451.9 454.9L448.6 459.4L445 463.6L441 467.6L436.7 471.4L432 474.9L427 478.1L421.7 481L416.2 483.4L410.4 485.5L404.4 487.2L398.2 488.5L391.8 489.3L385.4 489.7L378.8 489.6L372.2 489L365.5 487.9L358.9 486.3L352.3 484.2L345.8 481.6L339.5 478.5L333.3 474.9L327.3 470.9L321.6 466.3L316.2 461.3L311 455.9L306.3 450L301.9 443.7L298 437.1L294.5 430.1L291.4 422.8L288.9 415.3L287 407.5L285.5 399.5L284.7 391.3L284.4 383L284.8 374.6L285.7 366.2L287.3 357.8L289.5 349.5L292.3 341.2L295.7 333.1L299.8 325.2L304.4 317.6L309.6 310.2L315.4 303.1L321.8 296.5L328.6 290.2L336 284.4L343.8 279.1L352.1 274.3L360.7 270.1L369.7 266.5L379.1 263.6L388.6 261.2L398.5 259.6L408.5 258.7L418.6 258.5L428.8 259L439 260.2L449.1 262.2L459.2 264.9L469.1 268.4L478.9 272.6L488.4 277.6L497.6 283.2L506.4 289.5L514.8 296.5L522.7 304.2L530.2 312.4L537.1 321.3L543.3 330.6L549 340.5L553.9 350.8L558.2 361.5L561.7 372.6L564.4 383.9L566.3 395.6L567.3 407.4L567.6 419.3L566.9 431.3L565.5 443.3L563.1 455.3L559.9 467.1L555.8 478.8L550.8 490.2L545.1 501.3L538.5 512L531.1 522.3L522.9 532.1L514 541.4L504.4 550.1L494.2 558.1L483.3 565.4L471.8 571.9L459.9 577.7L447.5 582.6L434.7 586.7L421.6 589.9L408.1 592.1L394.5 593.4L380.8 593.7L366.9 593L353.1 591.3L339.4 588.6L325.7 585L312.4 580.3L299.2 574.7L286.5 568.1L274.2 560.6L262.4 552.2L251.1 542.9L240.5 532.8L230.5 521.9L221.3 510.2L213 497.9L205.4 484.9L198.8 471.4L193.1 457.3L188.5 442.8L184.8 427.9L182.2 412.7L180.7 397.2L180.2 381.7L180.9 366L182.7 350.3L185.6 334.8L189.7 319.4L194.8 304.2L201.1 289.4L208.4 275L216.8 261.1L226.1 247.7L236.5 234.9L247.8 222.9L260 211.7L273 201.3L286.8 191.7L301.3 183.2L316.4 175.7L332.2 169.2L348.4 163.8L365 159.6L382 156.6L399.2 154.7L416.6 154.1L434.1 154.7L451.6 156.6L469 159.7L486.2 164.1L503.1 169.7L519.7 176.5L535.8 184.5L551.4 193.7L566.3 204L580.6 215.4L594.1 227.8L606.7 241.3L618.4 255.6L629 270.8L638.7 286.8L647.2 303.5L654.5 320.8L660.6 338.8L665.4 357.1L669 375.9L671.2 394.9L672 414.1L671.5 433.4L669.6 452.8L666.4 472L661.7 491L655.7 509.7L648.4 528.1L639.7 545.9L629.8 563.1L618.6 579.7L606.2 595.5L592.7 610.5L578.1 624.5L562.5 637.5L545.9 649.4L528.4 660.1L510.2 669.6L491.2 677.8L471.7 684.7L451.6 690.2L431.1 694.3L410.3 697L389.2 698.1L368.1 697.8L346.9 696L325.8 692.6L305 687.8L284.5 681.4L264.3 673.6L244.8 664.4L225.8 653.7L207.6 641.7L190.2 628.4L173.7 613.8L158.3 598L144 581.1L130.8 563.2L118.9 544.3L108.3 524.6L99.1 504.1L91.4 482.8L85.2 461.1L80.5 438.8L77.3 416.2L75.8 393.4L75.9 370.4L77.7 347.4L81 324.5L86 301.8L92.7 279.4L100.9 257.5L110.7 236.2L122 215.5L134.8 195.6L149 176.6L164.6 158.6L181.5 141.6L199.6 125.9L218.8 111.4L239.1 98.3L260.3 86.6L282.4 76.4L305.2 67.8L328.7 60.8L352.6 55.4L377 51.8L401.7 49.8L426.5 49.6L451.3 51.2L476.1 54.6L500.6 59.7L524.8 66.5L548.6 75.1L571.7 85.4L594.1 97.3L615.7 110.8L636.4 125.9L656 142.4L674.4 160.4L691.6 179.6L707.4 200.1L721.8 221.8L734.7 244.5L745.9 268.1L755.5 292.5L763.3 317.6L769.4 343.3L773.7 369.4L776.1 395.9L776.6 422.5L775.3 449.2L772 475.8L766.8 502.2L759.8 528.3" />
  <path d="M357.1 429.4L354.1 426.9L351.3 424.1L348.6 421L346.1 417.7L343.9 414.1L341.8 410.3L340.1 406.3L338.6 402.1L337.4 397.7L336.6 393.2L336.1 388.5L335.9 383.7L336.1 378.9L336.6 374L337.6 369L338.9 364.1L340.6 359.2L342.7 354.4L345.2 349.7L348.1 345.1L351.4 340.6L355 336.4L359 332.4L363.3 328.6L368 325.1L373 321.9L378.3 319L383.8 316.6L389.6 314.5L395.6 312.8L401.8 311.5L408.2 310.7L414.6 310.3L421.2 310.4L427.8 311L434.5 312.1L441.1 313.7L447.7 315.8L454.2 318.4L460.5 321.5L466.7 325.1L472.7 329.1L478.4 333.7L483.8 338.7L489 344.1L493.7 350L498.1 356.3L502 362.9L505.5 369.9L508.6 377.2L511.1 384.7L513 392.5L514.5 400.5L515.3 408.7L515.6 417L515.2 425.4L514.3 433.8L512.7 442.2L510.5 450.5L507.7 458.8L504.3 466.9L500.2 474.8L495.6 482.4L490.4 489.8L484.6 496.9L478.2 503.5L471.4 509.8L464 515.6L456.2 520.9L447.9 525.7L439.3 529.9L430.3 533.5L420.9 536.4L411.4 538.8L401.5 540.4L391.5 541.3L381.4 541.5L371.2 541L361 539.8L350.9 537.8L340.8 535.1L330.9 531.6L321.1 527.4L311.6 522.4L302.4 516.8L293.6 510.5L285.2 503.5L277.3 495.8L269.8 487.6L262.9 478.7L256.7 469.4L251 459.5L246.1 449.2L241.8 438.5L238.3 427.4L235.6 416.1L233.7 404.4L232.7 392.6L232.4 380.7L233.1 368.7L234.5 356.7L236.9 344.7L240.1 332.9L244.2 321.2L249.2 309.8L254.9 298.7L261.5 288L268.9 277.7L277.1 267.9L286 258.6L295.6 249.9L305.8 241.9L316.7 234.6L328.2 228.1L340.1 222.3L352.5 217.4L365.3 213.3L378.4 210.1L391.9 207.9L405.5 206.6L419.2 206.3L433.1 207L446.9 208.7L460.6 211.4L474.3 215L487.6 219.7L500.8 225.3L513.5 231.9L525.8 239.4L537.6 247.8L548.9 257.1L559.5 267.2L569.5 278.1L578.7 289.8L587 302.1L594.6 315.1L601.2 328.6L606.9 342.7L611.5 357.2L615.2 372.1L617.8 387.3L619.3 402.8L619.8 418.3L619.1 434L617.3 449.7L614.4 465.2L610.3 480.6L605.2 495.8L598.9 510.6L591.6 525L583.2 538.9L573.9 552.3L563.5 565.1L552.2 577.1L540 588.3L527 598.7L513.2 608.3L498.7 616.8L483.6 624.3L467.8 630.8L451.6 636.2L435 640.4L418 643.4L400.8 645.3L383.4 645.9L365.9 645.3L348.4 643.4L331 640.3L313.8 635.9L296.9 630.3L280.3 623.5L264.2 615.5L248.6 606.3L233.7 596L219.4 584.6L205.9 572.2L193.3 558.7L181.6 544.4L171 529.2L161.3 513.2L152.8 496.5L145.5 479.2L139.4 461.2L134.6 442.9L131 424.1L128.8 405.1L128 385.9L128.5 366.6L130.4 347.2L133.6 328L138.3 309L144.3 290.3L151.6 271.9L160.3 254.1L170.2 236.9L181.4 220.3L193.8 204.5L207.3 189.5L221.9 175.5L237.5 162.5L254.1 150.6L271.6 139.9L289.8 130.4L308.8 122.2L328.3 115.3L348.4 109.8L368.9 105.7L389.7 103L410.8 101.9L431.9 102.2L453.1 104L474.2 107.4L495 112.2L515.5 118.6L535.7 126.4L555.2 135.6L574.2 146.3L592.4 158.3L609.8 171.6L626.3 186.2L641.7 202L656 218.9L669.2 236.8L681.1 255.7L691.7 275.4L700.9 295.9L708.6 317.2L714.8 338.9L719.5 361.2L722.7 383.8L724.2 406.6L724.1 429.6L722.3 452.6L719 475.5L714 498.2L707.3 520.6L699.1 542.5L689.3 563.8L678 584.5L665.2 604.4L651 623.4L635.4 641.4L618.5 658.4L600.4 674.1L581.2 688.6L560.9 701.7L539.7 713.4L517.6 723.6L494.8 732.2L471.3 739.2L447.4 744.6L423 748.2L398.3 750.2L373.5 750.4L348.7 748.8L323.9 745.4L299.4 740.3L275.2 733.5L251.4 724.9L228.3 714.6L205.9 702.7L184.3 689.2L163.6 674.1L144 657.6L125.6 639.6L108.4 620.4L92.6 599.9L78.2 578.2L65.3 555.5L54.1 531.9L44.5 507.5L36.7 482.4L30.6 456.7L26.3 430.6L23.9 404.1L23.4 377.5L24.7 350.8L28 324.2L33.2 297.8L40.2 271.7" />
</svg>
            <div className={styles.marks} aria-hidden="true">
              <svg className={styles.spark} viewBox="0 0 80 80">
                <path d="M40 2c2 18 10 28 38 38-28 8-36 20-38 38-2-18-12-30-38-38C28 30 38 20 40 2Z" />
              </svg>
              <svg className={styles.ring} viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="26" fill="none" strokeWidth="14" />
              </svg>
              <svg className={styles.wave} viewBox="0 0 140 48">
                <path d="M8 38C22 6 50 6 70 38 90 6 118 6 132 38" fill="none" strokeWidth="12" strokeLinecap="round" />
              </svg>
              <svg className={styles.blob} viewBox="0 0 120 100">
                <path d="M78 6c22 2 38 18 36 38-2 22-8 28-8 40 0 16-16 22-36 18-22-4-40-8-46-26C18 54 8 40 16 24 24 8 52 4 78 6Z" />
              </svg>
            </div>
            <m.div
              inert={!isOpen}
              style={{ opacity: contentOpacity, y: contentY }}
              className={styles.pitch}
            >
              {eyebrow ? (
                <p className={styles.pitchEyebrow}><span /> {eyebrow}</p>
              ) : null}
              <p aria-hidden className={styles.pitchTitle}>
                {titleStart}<br />
                <span className={styles.pitchAccent}>{titleEnd}</span>
              </p>
              <p className={styles.pitchCopy}>{description}</p>
              <div className={styles.actions}>
                <a className="studio-button studio-button-coral" href={primaryCta.href}>
                  {primaryCta.label} <ArrowUpRight aria-hidden="true" size={19} />
                </a>
                {secondaryCta ? (
                  <a className="studio-text-link" href={secondaryCta.href}>
                    {secondaryCta.label} <ArrowUpRight aria-hidden="true" size={16} />
                  </a>
                ) : null}
              </div>
            </m.div>
            {image ? (
              <figure className={styles.photo}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  quality={85}
                  sizes="(min-width: 900px) 880px, 92vw"
                  placeholder="blur"
                  style={{ objectFit: "cover", objectPosition: image.position ?? "center top" }}
                />
              </figure>
            ) : null}
          </div>
        </m.div>
        <m.p style={{ opacity: titleOpacity }} className={styles.hint}>
          <ArrowDown aria-hidden="true" size={16} />
          Scroll to open
        </m.p>
      </div>
    </section>
  );
}

export default ApertureScroll;

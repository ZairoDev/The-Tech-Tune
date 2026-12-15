"use client";

import Image from "next/image";
import { ArrowLeftRight, ArrowLeft, ArrowUpRight, Minus, Plus, X, ChartNoAxesColumn } from "lucide-react";
import { useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";
import dew from "@/public/images/design/dew-stone.webp";
import casa from "@/public/images/design/casa-campaign.webp";

const examples = [
  {
    tab: "Skincare",
    name: "Dew",
    task: "Add the water gel to your bag.",
    old: "Open the product page to find the price.",
    change: "Size, price and purchase sit together.",
  },
  {
    tab: "Hospitality",
    name: "Casa",
    task: "Choose a date for your stay.",
    old: "Booking starts inside the room details.",
    change: "Pick your arrival date while the view is still in sight.",
  },
  {
    tab: "Software",
    name: "Ledger",
    task: "Find the busiest day of the week.",
    old: "Compare seven rows of orders by hand.",
    change: "The highest bar marks the peak. Select any day for its figures.",
  },
];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const orders = [18, 27, 21, 34, 26, 39, 43];
const revenue = [1070, 1540, 1280, 2010, 1630, 2390, 2560];
const money = (n: number) => "£" + n.toLocaleString("en-GB");

function Report({ modern }: { modern: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [sales, setSales] = useState(false);
  const values = sales ? revenue : orders;
  const total = values.reduce((sum, value) => sum + value, 0);
  const amount = selected === null ? total : values[selected];
  const peak = Math.max(...values);
  return (
    <div className="dcx-report">
      <div className="dcx-report-head">
        <b>
          <ChartNoAxesColumn size={20} />
          Ledger
        </b>
        <span>1 – 7 June</span>
      </div>
      {modern ? (
        <div className="dcx-insight">
          <div className="dcx-metrics">
            <div role="group" aria-label="Report metric">
              <button aria-pressed={!sales} onClick={() => setSales(false)}>
                Orders
              </button>
              <button aria-pressed={sales} onClick={() => setSales(true)}>
                Net sales
              </button>
            </div>
            <strong aria-live="polite">{sales ? money(amount) : amount}</strong>
            <span>
              {selected === null ? "This week" : days[selected] + ", " + (selected + 1) + " June"} ·{" "}
              {sales
                ? (selected === null ? 208 : orders[selected]) + " orders"
                : money(selected === null ? 12480 : revenue[selected]) + " in sales"}
            </span>
          </div>
          <div className="dcx-plot" role="group" aria-label="Daily breakdown">
            {values.map((value, i) => (
              <button
                key={days[i]}
                aria-label={days[i] + " · " + (sales ? money(value) : value + " orders")}
                aria-pressed={selected === i}
                data-highlight={selected === null ? value === peak : selected === i}
                onClick={() => setSelected(selected === i ? null : i)}
              >
                <span style={{ height: (72 * value) / peak + "%" }}>
                  <b>{sales ? money(value) : value}</b>
                </span>
                {days[i]}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="dcx-sheet">
          <strong>Weekly report</strong>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Orders</th>
                <th>Net sales</th>
              </tr>
            </thead>
            <tbody>
              {days.map((day, i) => (
                <tr key={day}>
                  <td>
                    {day} {i + 1}
                  </td>
                  <td>{orders[i]}</td>
                  <td>{money(revenue[i])}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th>Total</th>
                <th>208</th>
                <th>£12,480</th>
              </tr>
            </tfoot>
          </table>
        </div>
      )}
    </div>
  );
}

function Campaign({ hotel, modern }: { hotel: boolean; modern: boolean }) {
  const [details, setDetails] = useState(false);
  const [quantity, setQuantity] = useState(0);
  const [date, setDate] = useState("");
  const [datesOpen, setDatesOpen] = useState(false);
  const direct = modern || details;
  const action = hotel ? "Pick a date" : "Add to bag";
  const photo = hotel ? casa : dew;
  return (
    <div className="dcx-campaign" data-hotel={hotel}>
      <div className="dcx-photo">
        <Image
          src={photo}
          alt={
            hotel ? "A sunset over the Amalfi Coast from a private terrace" : "Dew water gel on sunlit stone"
          }
          fill
          unoptimized
          draggable={false}
        />
      </div>
      <div className="dcx-brand">
        <b>{hotel ? "Casa" : "Dew"}</b>
        {!modern && details ? (
          <button onClick={() => setDetails(false)}>
            <ArrowLeft size={16} />
            Back
          </button>
        ) : (
          <span>{hotel ? "Amalfi, Italy" : "Skin care"}</span>
        )}
      </div>
      <div className="dcx-copy">
        <strong>
          {modern ? (
            hotel ? (
              <>
                Wake up <br />
                by the sea.
              </>
            ) : (
              <>
                Light as <br />
                water.
              </>
            )
          ) : hotel ? (
            "Sea view suite"
          ) : (
            "Daily water gel"
          )}
        </strong>
        <p>
          {hotel
            ? "Private terrace · Sleeps two"
            : direct
            ? "Water gel · 50 ml · £28"
            : "A lightweight daily moisturiser."}
        </p>
        {!direct ? (
          <button className="dcx-buy" onClick={() => setDetails(true)}>
            {hotel ? "Room details" : "View product"}
            <ArrowUpRight size={16} />
          </button>
        ) : hotel && datesOpen ? (
          <div className="dcx-picker">
            <label>
              Arrival
              <input
                aria-label="Arrival date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </label>
            <button aria-label="Close dates" onClick={() => setDatesOpen(false)}>
              <X size={16} />
            </button>
          </div>
        ) : quantity > 0 ? (
          <div className="dcx-picker">
            <button aria-label="Remove one gel" onClick={() => setQuantity(quantity - 1)}>
              <Minus size={16} />
            </button>
            <span aria-live="polite">
              {quantity} in bag · {money(quantity * 28)}
            </span>
            <button aria-label="Add one gel" onClick={() => setQuantity(quantity + 1)}>
              <Plus size={16} />
            </button>
          </div>
        ) : (
          <button className="dcx-buy" onClick={() => (hotel ? setDatesOpen(true) : setQuantity(1))}>
            {hotel && date
              ? new Date(date + "T12:00").toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : action}
            <ArrowUpRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
}

export function Comparison() {
  const region = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [choice, setChoice] = useState(0);
  const [split, setSplit] = useState(40);
  const [dragging, setDragging] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: region, offset: ["start end", "start 40%"] });
  const opening = useTransform(scrollYProgress, [0, 0.88], [0.84, 1]);
  const angle = useTransform(scrollYProgress, [0, 0.88], [8, 0]);
  const photoX = useSpring(0, { stiffness: 115, damping: 23 });
  const photoY = useSpring(0, { stiffness: 115, damping: 23 });
  const example = examples[choice];
  const both = split !== 0 && split !== 100;
  return (
    <section id="redesign" className="dcx" ref={region} aria-labelledby="dcx-title">
      <div className="studio-frame">
        <div className="dcx-heading">
          <h2 id="dcx-title">
            See what design
            <br />
            can change.
          </h2>
          <div className="dcx-tabs" role="group" aria-label="Redesign example">
            {examples.map(({ tab }, i) => (
              <button
                key={tab}
                aria-pressed={choice === i}
                onClick={() => {
                  setChoice(i);
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="dcx-tools">
          <p aria-live="polite">{example.task}</p>
          <div role="group" aria-label="Comparison view">
            {["Before", "Both", "After"].map((label, i) => (
              <button
                key={label}
                aria-pressed={[split === 100, both, split === 0][i]}
                onClick={() => setSplit([100, 40, 0][i])}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <m.div
          ref={stage}
          className="dcx-stage"
          key={choice}
          data-drag={dragging}
          data-both={both}
          data-ui
          style={
            {
              "--split": split + "%",
              "--move-x": photoX,
              "--move-y": photoY,
              scale: reduced ? 1 : opening,
              rotateX: reduced ? 0 : angle,
            } as import("motion/react").MotionStyle
          }
          onPointerMove={(e) => {
            if (reduced || dragging || e.pointerType !== "mouse") return;
            const rect = e.currentTarget.getBoundingClientRect();
            photoX.set((e.clientX - rect.left) / rect.width - 0.5);
            photoY.set((e.clientY - rect.top) / rect.height - 0.5);
          }}
          onPointerLeave={() => {
            photoX.set(0);
            photoY.set(0);
          }}
        >
          {[false, true].map((modern) => {
            const hidden = modern ? split === 100 : split === 0;
            const label = modern ? "After" : "Before";
            return (
              <div
                className="dcx-panel"
                key={label}
                data-modern={modern}
                inert={hidden}
                aria-label={example.name + " " + label}
                role="group"
              >
                <div className="dcx-art">
                  {choice === 2 ? (
                    <Report modern={modern} />
                  ) : (
                    <Campaign hotel={choice === 1} modern={modern} />
                  )}
                </div>
                <div className="dcx-caption">
                  <b>{label}</b>
                  <span>{modern ? example.change : example.old}</span>
                </div>
              </div>
            );
          })}
          {both && (
            <div className="dcx-divider">
              <input
                type="range"
                aria-label="Resize before and after previews"
                min={38}
                max={62}
                value={split}
                aria-valuetext={split + "% before, " + (100 - split) + "% after"}
                onChange={(e) => setSplit(e.target.valueAsNumber)}
                onPointerDown={(e) => {
                  e.preventDefault();
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDragging(true);
                }}
                onPointerMove={(e) => {
                  if (!stage.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
                  const bounds = stage.current.getBoundingClientRect();
                  setSplit(
                    Math.max(38, Math.min(62, Math.round(((e.clientX - bounds.left) / bounds.width) * 100)))
                  );
                }}
                onLostPointerCapture={() => setDragging(false)}
              />
              <ArrowLeftRight size={20} />
            </div>
          )}
        </m.div>
      </div>
    </section>
  );
}

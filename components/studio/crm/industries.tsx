"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Reveal } from "../interactions";
import { Asterisk } from "./shapes";
import { industries, type IndustryId } from "./content";

type DeskRow = {
  id: string;
  status: string;
  amount: string;
};

type DeskStat = {
  label: string;
  value: string;
  delta: string;
};

type Desk = {
  note: string;
  badge: string;
  screen: string;
  listTitle: string;
  chartTitle: string;
  chartDelta: string;
  stats: readonly DeskStat[];
  rows: readonly DeskRow[];
  bars: readonly number[];
};

const desks: Record<IndustryId, Desk> = {
  commerce: {
    note: "Orders, inventory, and customers — in one place.",
    badge: "Built for growing retail brands.",
    screen: "eCommerce & Retail CRM",
    listTitle: "Recent Orders",
    chartTitle: "Sales Overview",
    chartDelta: "+24%",
    stats: [
      { label: "Total Orders", value: "1,248", delta: "+12%" },
      { label: "Inventory", value: "3,892", delta: "+6%" },
      { label: "Customers", value: "2,640", delta: "+18%" },
    ],
    rows: [
      { id: "#10248", status: "Processing", amount: "₹4,290" },
      { id: "#10247", status: "Shipped", amount: "₹2,180" },
      { id: "#10246", status: "Delivered", amount: "₹3,690" },
    ],
    bars: [34, 46, 54, 66, 76, 86, 100],
  },
  property: {
    note: "Listings, visits, and buyers — in one place.",
    badge: "Built for growing property desks.",
    screen: "Real Estate CRM",
    listTitle: "Recent Visits",
    chartTitle: "Pipeline",
    chartDelta: "+18%",
    stats: [
      { label: "Open listings", value: "186", delta: "+9%" },
      { label: "Site visits", value: "64", delta: "+14%" },
      { label: "Buyers", value: "412", delta: "+8%" },
    ],
    rows: [
      { id: "2BHK, Kakadeo", status: "Visit", amount: "Meera" },
      { id: "Corner plot", status: "Enquiry", amount: "Open" },
      { id: "Villa view", status: "Negotiation", amount: "Noor" },
    ],
    bars: [28, 40, 58, 52, 70, 82, 96],
  },
  education: {
    note: "Enquiries, classes, and students — in one place.",
    badge: "Built for growing schools.",
    screen: "Admissions CRM",
    listTitle: "Recent Enquiries",
    chartTitle: "Admissions",
    chartDelta: "+15%",
    stats: [
      { label: "Enquiries", value: "328", delta: "+11%" },
      { label: "Counselling", value: "96", delta: "+7%" },
      { label: "Enrolled", value: "140", delta: "+15%" },
    ],
    rows: [
      { id: "Class 6", status: "Counselling", amount: "Kabir" },
      { id: "Weekend batch", status: "Enquiry", amount: "Open" },
      { id: "Campus visit", status: "Booked", amount: "Fri" },
    ],
    bars: [30, 48, 44, 62, 74, 80, 100],
  },
  agencies: {
    note: "Briefs, proposals, and clients — in one place.",
    badge: "Built for growing studios.",
    screen: "Agency CRM",
    listTitle: "Recent Briefs",
    chartTitle: "Retainers",
    chartDelta: "+11%",
    stats: [
      { label: "Open briefs", value: "42", delta: "+8%" },
      { label: "Proposals", value: "17", delta: "+5%" },
      { label: "Retainers", value: "23", delta: "+11%" },
    ],
    rows: [
      { id: "Fieldnote", status: "Proposal", amount: "Noor" },
      { id: "Kiln campaign", status: "Active", amount: "Kabir" },
      { id: "Harbour site", status: "Brief", amount: "Open" },
    ],
    bars: [36, 42, 60, 55, 72, 78, 94],
  },
  services: {
    note: "Jobs, visits, and customers — in one place.",
    badge: "Built for growing service teams.",
    screen: "Service CRM",
    listTitle: "Recent Jobs",
    chartTitle: "Visits",
    chartDelta: "+16%",
    stats: [
      { label: "Open jobs", value: "73", delta: "+10%" },
      { label: "Scheduled", value: "41", delta: "+6%" },
      { label: "Customers", value: "890", delta: "+13%" },
    ],
    rows: [
      { id: "Annual service", status: "Scheduled", amount: "Tue" },
      { id: "Emergency call", status: "Request", amount: "Open" },
      { id: "Repeat visit", status: "On site", amount: "Kabir" },
    ],
    bars: [26, 38, 50, 64, 60, 84, 100],
  },
  b2b: {
    note: "Accounts, deals, and contacts — in one place.",
    badge: "Built for growing sales teams.",
    screen: "B2B Sales CRM",
    listTitle: "Recent Deals",
    chartTitle: "Pipeline",
    chartDelta: "+21%",
    stats: [
      { label: "Accounts", value: "128", delta: "+9%" },
      { label: "Proposals", value: "36", delta: "+12%" },
      { label: "Contacts", value: "540", delta: "+7%" },
    ],
    rows: [
      { id: "Northwind", status: "Discovery", amount: "Meera" },
      { id: "Harbour renewal", status: "Proposal", amount: "Noor" },
      { id: "Kiln supply", status: "Lead", amount: "Open" },
    ],
    bars: [32, 40, 56, 68, 74, 88, 100],
  },
  hr: {
    note: "Roles, candidates, and offers — in one place.",
    badge: "Built for growing HR teams.",
    screen: "HR CRM",
    listTitle: "Recent Candidates",
    chartTitle: "Hiring",
    chartDelta: "+13%",
    stats: [
      { label: "Open roles", value: "24", delta: "+8%" },
      { label: "Interviews", value: "18", delta: "+11%" },
      { label: "Offers", value: "7", delta: "+6%" },
    ],
    rows: [
      { id: "Product lead", status: "Interview", amount: "Meera" },
      { id: "Designer", status: "Offer", amount: "Noor" },
      { id: "Support hire", status: "Applied", amount: "Open" },
    ],
    bars: [30, 42, 48, 60, 72, 80, 96],
  },
};

function stageWidths(bars: readonly number[], count: number) {
  if (count <= 1) return [bars[bars.length - 1] ?? 100];
  return Array.from({ length: count }, (_, index) => {
    const slot = Math.round((index / (count - 1)) * (bars.length - 1));
    return bars[slot] ?? 0;
  });
}

export function CRMIndustrySelector() {
  const [active, setActive] = useState<IndustryId>("commerce");
  const base = useId();
  const industry = industries.find((item) => item.id === active) ?? industries[2];
  const desk = desks[industry.id];
  const widths = stageWidths(desk.bars, industry.stages.length);

  function step(direction: -1 | 1) {
    const index = industries.findIndex((item) => item.id === active);
    const next = (index + direction + industries.length) % industries.length;
    setActive(industries[next].id);
  }

  function onTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = industries.length - 1;
    const next =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? (index + 1) % industries.length
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? (index + last) % industries.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    const target = industries[next];
    setActive(target.id);
    document.getElementById(`${base}-${target.id}`)?.focus();
  }

  return (
    <section id="industries" className="studio-section" aria-labelledby="crm-industries-title">
      <Asterisk className="crm-industry-mark" />
      <div className="studio-frame">
        <div className="studio-section-intro">
          <Reveal>
            <h2 id="crm-industries-title">
              Different businesses.
              <br />
              Different rhythms.
            </h2>
          </Reveal>
          <Reveal delay={0.075}>
            <div className="crm-industry-aside">
              <p>
                The stages change with the work. One owner, one history, one next step.
              </p>
              <div className="crm-industry-nav">
                <button type="button" aria-label="Previous industry" onClick={() => step(-1)}>
                  <ChevronLeft size={18} strokeWidth={2.2} />
                </button>
                <button type="button" aria-label="Next industry" onClick={() => step(1)}>
                  <ChevronRight size={18} strokeWidth={2.2} />
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="crm-industry-board">
            <div className="crm-industry-tabs" role="tablist" aria-label="Industries" aria-orientation="vertical">
              {industries.map((item, index) => {
                const selected = item.id === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`${base}-${item.id}`}
                    className="crm-industry-tab"
                    aria-selected={selected}
                    aria-controls={`${base}-panel`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(item.id)}
                    onKeyDown={(event) => onTabKey(event, index)}
                  >
                    <span>{item.label}</span>
                    <small>{item.mark}</small>
                  </button>
                );
              })}
            </div>

            <div
              id={`${base}-panel`}
              role="tabpanel"
              aria-labelledby={`${base}-${industry.id}`}
              tabIndex={0}
              className="crm-industry-window"
              data-ui
            >
              <header className="crm-desk-bar">
                <strong>TuneDesk<span>.</span></strong>
                <span>{desk.screen}</span>
              </header>
              <div key={industry.id} className="crm-industry-body">
                <div className="crm-rhythm-head">
                  <div>
                    <p className="crm-industry-note">{desk.note}</p>
                    <p className="crm-rhythm-detail">{industry.detail}</p>
                  </div>
                  <p className="crm-industry-badge">{desk.badge}</p>
                </div>
                <div className="crm-rhythm-main">
                  <section className="crm-rhythm" aria-label={desk.chartTitle}>
                    <header>
                      <h3>{desk.chartTitle}</h3>
                      <span>{desk.chartDelta}</span>
                    </header>
                    <div className="crm-rhythm-track">
                      {industry.stages.map((stage, index) => (
                        <div key={stage} className="crm-rhythm-col">
                          <span className="crm-rhythm-plot">
                            <i style={{ "--rise": `${widths[index]}%` } as CSSProperties} />
                          </span>
                          <span>{stage}</span>
                        </div>
                      ))}
                    </div>
                    <p className="crm-rhythm-figures">
                      {desk.stats.map((stat) => (
                        <span key={stat.label}>
                          <strong>{stat.value}</strong>
                          {stat.label}
                          <em>{stat.delta}</em>
                        </span>
                      ))}
                    </p>
                  </section>
                  <section className="crm-industry-log" aria-label={desk.listTitle}>
                    <header>
                      <h3>{desk.listTitle}</h3>
                    </header>
                    <ul>
                      {desk.rows.map((row) => (
                        <li key={row.id}>
                          <span>
                            <b>{row.id}</b>
                            <small>{row.status}</small>
                          </span>
                          <b>{row.amount}</b>
                        </li>
                      ))}
                    </ul>
                  </section>
                </div>
                <ul className="crm-rhythm-uses">
                  {industry.uses.map((use) => (
                    <li key={use}>{use}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

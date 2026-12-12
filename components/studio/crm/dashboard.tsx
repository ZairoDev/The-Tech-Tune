"use client";

import { useEffect, useRef, useState } from "react";
import { CrmHeading } from "./heading";
import { CrmTabs } from "./tabs";
import {
  demoContacts,
  demoLeads,
  deskRules,
  isPipelineStage,
  pipelineStages,
  reportFunnel,
  reportSources,
  sampleActivity,
  type DemoLead,
  type PipelineStageId,
} from "./content";

const deskTabs = [
  { id: "overview", label: "Overview" },
  { id: "pipeline", label: "Sales Pipeline" },
  { id: "contacts", label: "Contacts" },
  { id: "automation", label: "Automation" },
  { id: "reports", label: "Reports" },
] as const;

type DeskTab = (typeof deskTabs)[number]["id"];

export function CRMDashboardDemo() {
  const [tab, setTab] = useState<DeskTab>("overview");
  const [leads, setLeads] = useState<DemoLead[]>(() => demoLeads.map((lead) => ({ ...lead })));
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [contactId, setContactId] = useState(demoContacts[0].id);
  const [rule, setRule] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => {
    if (timer.current !== null) window.clearInterval(timer.current);
  }, []);

  function stopRun() {
    if (timer.current !== null) {
      window.clearInterval(timer.current);
      timer.current = null;
    }
    setRunning(false);
  }

  function moveLead(id: string, stage: PipelineStageId) {
    const lead = leads.find((item) => item.id === id);
    if (!lead || lead.stage === stage) return;
    const label = pipelineStages.find((item) => item.id === stage)?.label ?? stage;
    setLeads((current) => current.map((item) => (item.id === id ? { ...item, stage } : item)));
    setNotice(`${lead.company} is now in ${label}.`);
  }

  function runSample() {
    stopRun();
    setRule(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRule(deskRules.length - 1);
      return;
    }
    setRunning(true);
    let index = 0;
    timer.current = window.setInterval(() => {
      index += 1;
      const last = deskRules.length - 1;
      setRule(Math.min(index, last));
      if (index >= last) {
        if (timer.current !== null) window.clearInterval(timer.current);
        timer.current = null;
        setRunning(false);
      }
    }, 700);
  }

  return (
    <section id="tunedesk" className="studio-section" aria-labelledby="crm-desk-title">
      <div className="studio-frame">
        <CrmHeading
          id="crm-desk-title"
          title={<>Meet your business,<br />in sync.</>}
          copy="TuneDesk is a concept we use to show the kind of CRM we design. Every name and number in it is a sample."
        />
        <div className="crm-desk" data-ui>
          <header className="crm-desk-bar"><strong>TuneDesk<span>.</span></strong><span>Illustrative demo</span></header>
        <CrmTabs
          label="TuneDesk demo"
          options={deskTabs}
          active={tab}
          onChange={(id) => { stopRun(); setTab(id); }}
          className="crm-desk-workspace"
          tabListClass="crm-tablist"
          tabClass="crm-tab"
          panelClass="crm-panel"
        >
          <div key={tab} className="crm-panel-in">
            {tab === "overview" ? <Overview leads={leads} /> : null}
            {tab === "pipeline" ? <Pipeline leads={leads} notice={notice} onMove={moveLead} /> : null}
            {tab === "contacts" ? <Contacts query={query} contactId={contactId} onQuery={setQuery} onSelect={setContactId} /> : null}
            {tab === "automation" ? <Automation rule={rule} running={running} onPick={setRule} onRun={runSample} /> : null}
            {tab === "reports" ? <Reports /> : null}
          </div>
        </CrmTabs>
        </div>
      </div>
    </section>
  );
}

function Overview({ leads }: { leads: readonly DemoLead[] }) {
  const open = leads.filter((lead) => lead.stage !== "won").length;
  const talking = leads.filter((lead) => lead.stage === "progress").length;
  const won = leads.filter((lead) => lead.stage === "won").length;
  const waiting = leads.filter((lead) => lead.owner === "Unassigned" && lead.stage !== "won").length;
  const metrics = [
    { value: open, label: "Open" },
    { value: talking, label: "In progress" },
    { value: won, label: "Won" },
    { value: waiting, label: "Unassigned" },
  ];
  const max = Math.max(1, ...pipelineStages.map((stage) => leads.filter((lead) => lead.stage === stage.id).length));

  const [lead, ...rest] = metrics;

  return (
    <div className="crm-overview">
      <p className="crm-note">Counts from the sample pipeline. Move a card in Sales Pipeline and these change.</p>
      <div className="crm-metrics">
        <article className="crm-metric-hero">
          <span>{lead.label}</span>
          <strong>{lead.value}</strong>
        </article>
        <div className="crm-metric-rail">
          {rest.map((metric) => (
            <article key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
            </article>
          ))}
        </div>
      </div>
      <div className="crm-stage-bars" aria-label="Sample pipeline by stage">
        {pipelineStages.map((stage) => {
          const count = leads.filter((lead) => lead.stage === stage.id).length;
          return (
            <p key={stage.id}>
              <span>{stage.label}</span>
              <i><b style={{ width: `${(count / max) * 100}%` }} /></i>
              <strong>{count}</strong>
            </p>
          );
        })}
      </div>
      <div className="crm-sample-log">
        <h3>Sample log</h3>
        <p className="crm-note">A fixed sample. It stays put when you move the cards.</p>
        <ul className="crm-activity">
          {sampleActivity.map((item) => (
            <li key={item.id}><time>{item.time}</time><p>{item.text}</p></li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Pipeline({ leads, notice, onMove }: { leads: readonly DemoLead[]; notice: string; onMove: (id: string, stage: PipelineStageId) => void }) {
  const [over, setOver] = useState<PipelineStageId | null>(null);

  return (
    <div className="crm-pipeline-wrap">
      <p className="crm-note">Drag a card onto a stage, or choose a stage on the card. These are sample leads.</p>
      <p className="crm-note" aria-live="polite">{notice}</p>
      <div className="crm-pipeline">
        {pipelineStages.map((stage) => {
          const column = leads.filter((lead) => lead.stage === stage.id);
          return (
            <div
              key={stage.id}
              className={`crm-column${over === stage.id ? " is-over" : ""}`}
              data-stage={stage.id}
              onDragOver={(event) => { event.preventDefault(); setOver(stage.id); }}
              onDrop={(event) => {
                event.preventDefault();
                setOver(null);
                const id = event.dataTransfer.getData("text/plain");
                if (id) onMove(id, stage.id);
              }}
              onDragLeave={(event) => {
                const next = event.relatedTarget;
                if (!(next instanceof Node) || !event.currentTarget.contains(next)) setOver((current) => (current === stage.id ? null : current));
              }}
            >
              <header><span>{stage.label}</span><strong>{column.length}</strong></header>
              {column.length === 0 ? <p className="crm-empty">No sample leads here.</p> : null}
              {column.map((lead) => (
                <article
                  key={lead.id}
                  className="crm-lead"
                  draggable
                  onDragStart={(event) => {
                    if (event.target instanceof Element && event.target.closest("select")) {
                      event.preventDefault();
                      return;
                    }
                    event.dataTransfer.setData("text/plain", lead.id);
                    event.dataTransfer.effectAllowed = "move";
                  }}
                >
                  <strong>{lead.company}</strong>
                  <span>{lead.person}</span>
                  <em>{lead.note}</em>
                  <span className="crm-owner">{lead.owner}</span>
                  <label>
                    <span className="studio-sr">Move {lead.company}</span>
                    <select
                      value={lead.stage}
                      onChange={(event) => {
                        const value = event.target.value;
                        if (isPipelineStage(value)) onMove(lead.id, value);
                      }}
                    >
                      {pipelineStages.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}
                    </select>
                  </label>
                </article>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Contacts({ query, contactId, onQuery, onSelect }: { query: string; contactId: string; onQuery: (value: string) => void; onSelect: (id: string) => void }) {
  const needle = query.trim().toLowerCase();
  const visible = demoContacts.filter((contact) => {
    if (!needle) return true;
    return [contact.name, contact.company, contact.role, contact.email, contact.owner].join(" ").toLowerCase().includes(needle);
  });
  const selected = visible.find((contact) => contact.id === contactId) ?? visible[0] ?? null;

  return (
    <div className="crm-contacts">
      <div>
        <label className="crm-search">
          Search
          <input value={query} onChange={(event) => onQuery(event.target.value)} placeholder="Name, company or owner" />
        </label>
        {query ? <button type="button" className="crm-text-button" onClick={() => onQuery("")}>Clear search</button> : null}
        {visible.length === 0 ? <p role="status">No sample contacts match that search.</p> : (
          <ul className="crm-contact-list">
            {visible.map((contact) => (
              <li key={contact.id}>
                <button type="button" aria-pressed={selected?.id === contact.id} onClick={() => onSelect(contact.id)}>
                  <strong>{contact.name}</strong>
                  <span>{contact.company}</span>
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
      {selected ? (
        <article className="crm-contact-detail" aria-live="polite">
          <p className="crm-kicker">Sample contact</p>
          <h3>{selected.name}</h3>
          <p>{selected.role}, {selected.company}</p>
          <dl>
            <div><dt>Email</dt><dd><a href={`mailto:${selected.email}`}>{selected.email}</a></dd></div>
            <div><dt>Phone</dt><dd>{selected.phone}</dd></div>
            <div><dt>Owner</dt><dd>{selected.owner}</dd></div>
            <div><dt>Came from</dt><dd>{selected.channel}</dd></div>
          </dl>
          <p>{selected.note}</p>
        </article>
      ) : null}
    </div>
  );
}

function Automation({ rule, running, onPick, onRun }: { rule: number; running: boolean; onPick: (index: number) => void; onRun: () => void }) {
  return (
    <div className="crm-rules">
      <div className="crm-rules-bar">
        <p className="crm-note">A sample rule set. Running it only highlights the steps.</p>
        <button type="button" onClick={onRun} disabled={running}>{running ? "Running" : "Run sample"}</button>
      </div>
      <ol>
        {deskRules.map((item, index) => (
          <li key={item.id} className={index === rule ? "is-current" : index < rule ? "is-done" : undefined}>
            <button type="button" onClick={() => onPick(index)} aria-current={index === rule ? "step" : undefined}>
              <span>When</span>
              <strong>{item.when}</strong>
              <span>Then</span>
              <strong>{item.then}</strong>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Reports() {
  const top = reportFunnel[0].value;
  return (
    <div className="crm-reports">
      <p className="crm-note">A sample month. Not a client result. It does not follow the cards in the pipeline.</p>
      <div>
        <h3>Enquiry outcomes</h3>
        <div className="crm-funnel">
          {reportFunnel.map((row) => (
            <p key={row.label}>
              <span>{row.label}</span>
              <i><b style={{ width: `${(row.value / top) * 100}%` }} /></i>
              <strong>{row.value}</strong>
            </p>
          ))}
        </div>
        <p className="crm-note">4 of 40 sample enquiries are marked Won.</p>
      </div>
      <div>
        <h3>Where those 40 came from</h3>
        <div className="crm-funnel crm-sources">
          {reportSources.map((row) => (
            <p key={row.label}>
              <span>{row.label}</span>
              <i><b style={{ width: `${(row.value / top) * 100}%` }} /></i>
              <strong>{row.value}</strong>
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

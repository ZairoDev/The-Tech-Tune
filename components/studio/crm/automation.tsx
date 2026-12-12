"use client";

import { ArrowDownRight, CalendarClock, ClipboardList, FormInput, Send, UserCheck, Workflow } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { flowSteps } from "./content";
import { CrmHeading } from "./heading";

const stepIcons = [FormInput, ClipboardList, UserCheck, Send, CalendarClock, Workflow] as const;

export function CRMAutomationFlow() {
  const [step, setStep] = useState(0);
  const last = flowSteps.length - 1;
  const current = flowSteps[step];
  const style = { "--progress": String(step / last) } as CSSProperties;

  return (
    <section id="flow" className="studio-section" aria-labelledby="crm-flow-title">
      <div className="studio-frame">
        <CrmHeading
          id="crm-flow-title"
          title={<>When this,<br />then that.</>}
          copy="A rule your team can see: something happens, and the CRM takes the next step."
        />
        <div className="crm-flow" style={style}>
          <ol className="crm-flow-list">
            <svg className="crm-flow-svg" viewBox="0 0 100 44" preserveAspectRatio="none" aria-hidden="true">
              <line className="crm-flow-base" x1="8" y1="22" x2="92" y2="22" />
              <line className="crm-flow-live" x1="8" y1="22" x2="92" y2="22" pathLength="1" />
            </svg>
            {flowSteps.map((item, index) => {
              const Icon = stepIcons[index];
              return (
                <li key={item.title} className={index < step ? "is-done" : undefined}>
                  <button type="button" aria-current={index === step ? "step" : undefined} onClick={() => setStep(index)}>
                    <b>{index + 1}</b>
                    <Icon size={22} aria-hidden="true" />
                    <span>{item.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
          <div className="crm-flow-result">
            <div className="crm-flow-detail" aria-live="polite">
              <p className="crm-signal-chip"><span />{current.signal}</p>
              <div key={step} className="crm-flow-copy crm-panel-in">
                <h3>{current.title}</h3>
                <p>{current.body}</p>
              </div>
            </div>
            <div className="crm-flow-actions">
              <button type="button" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0}>Back</button>
              <button type="button" onClick={() => setStep((value) => Math.min(last, value + 1))} disabled={step === last}>Next step <ArrowDownRight size={18} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

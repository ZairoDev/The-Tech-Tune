"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { processStages } from "./content";
import { CrmHeading } from "./heading";

export function CRMDevelopmentProcess() {
  const [open, setOpen] = useState(0);

  return (
    <section id="process" className="studio-section crm-process" aria-labelledby="crm-process-title">
      <div className="studio-frame">
        <CrmHeading
          id="crm-process-title"
          title={<>From your workflow<br />to your software.</>}
          copy="Six stages, with something you can hold at the end of each one."
        />
        <div className="studio-stages">
          {processStages.map((stage, index) => (
            <details
              key={stage.title}
              className={`studio-stage crm-stage-${stage.tone}`}
              open={open === index}
              onToggle={(event) => {
                if (event.currentTarget.open) setOpen(index);
                else setOpen((current) => (current === index ? -1 : current));
              }}
            >
              <summary><span className="studio-stage-title">{stage.title}</span><Plus size={20} aria-hidden="true" className="studio-plus" /></summary>
              <div className="studio-stage-content">
                <div>
                  <p>{stage.description}</p>
                  <p className="studio-stage-output">{stage.output}</p>
                </div>
                <StageMark kind={stage.mark} />
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function StageMark({ kind }: { kind: (typeof processStages)[number]["mark"] }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
      {kind === "discover" && <path d="M50 18a32 32 0 1 0 0 64 32 32 0 0 0 0-64zM50 42v16M50 34h.1" stroke="currentColor" strokeWidth="2" />}
      {kind === "architect" && <path d="M18 18h24v24H18zM58 18h24v24H58zM18 58h24v24H18zM58 58h24v24H58z" stroke="currentColor" strokeWidth="2" />}
      {kind === "design" && <path d="M50 14v72M18 32l64 36M18 68 82 32" stroke="currentColor" strokeWidth="2" />}
      {kind === "develop" && <path d="M34 22 12 50l22 28M66 22l22 28-22 28M56 16 44 84" stroke="currentColor" strokeWidth="2" />}
      {kind === "test" && <path d="M22 22h56v56H22zM34 50l10 10 22-24" stroke="currentColor" strokeWidth="2" />}
      {kind === "launch" && <path d="M22 78 50 22l28 56M34 58h32" stroke="currentColor" strokeWidth="2" />}
    </svg>
  );
}

"use client";

import type { ReactNode } from "react";
import { Reveal } from "../interactions";

export function CrmHeading({ id, title, accent, copy }: { id: string; title: ReactNode; accent?: string; copy?: string }) {
  return (
    <div className="studio-section-intro crm-intro">
      <Reveal>
        <h2 id={id}>
          {title}
          {accent ? <span className="crm-accent">{accent}</span> : null}
        </h2>
      </Reveal>
      {copy ? <Reveal delay={0.075}><p>{copy}</p></Reveal> : null}
    </div>
  );
}

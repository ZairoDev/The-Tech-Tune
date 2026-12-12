import { ArrowDown } from "lucide-react";
import { WaveMark } from "../art";

const words = ["Leads", "People", "Sales", "Automation", "Growth"] as const;

export function CRMMarquee() {
  const line = words.map((word) => (
    <span key={word}>{word}<i /></span>
  ));

  return (
    <div className="crm-signal">
      <div className="studio-signal-strip">
        <div className="studio-frame">
          <WaveMark />
          <p>Good relationships. Better business.</p>
          <span>Leads · People · Sales · Automation · Growth</span>
          <a href="#what" aria-label="What a CRM holds"><ArrowDown size={20} aria-hidden="true" /></a>
        </div>
      </div>
      <div className="crm-marquee">
        <div className="crm-marquee-track">
          <div>{line}</div>
          <div aria-hidden="true">{words.map((word) => <span key={`b-${word}`}>{word}<i /></span>)}</div>
        </div>
      </div>
    </div>
  );
}

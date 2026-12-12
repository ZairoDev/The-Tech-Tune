import { ArrowUpRight } from "lucide-react";
import { Reveal } from "../interactions";
import { crmMailto } from "./content";

export function CRMFinalCTA() {
  return (
    <section id="contact" className="studio-contact studio-section" aria-labelledby="crm-close-title">
      <div className="studio-frame studio-contact-grid">
        <Reveal>
          <h2 id="crm-close-title">Great relationships<br />deserve great software.</h2>
        </Reveal>
        <Reveal className="studio-contact-aside" delay={0.075}>
          <p>Tell us how your business works. We’ll help you design a CRM that works the same way — only better.</p>
          <a className="studio-button studio-button-ink" href={crmMailto}>Let’s build your CRM <ArrowUpRight size={22} aria-hidden="true" /></a>
        </Reveal>
      </div>
    </section>
  );
}

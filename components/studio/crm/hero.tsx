import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";

export function CRMHero() {
  return (
    <section className="studio-frame crm-hero" aria-labelledby="crm-title">
      <div className="crm-hero-copy">
        <p className="studio-hero-label"><span /> Custom CRM development</p>
        <h1 id="crm-title">
          <span className="crm-hero-line">Every lead.</span>
          <span className="crm-hero-line">One place.</span>
          <span className="studio-hero-accent">A CRM built around your business.</span>
        </h1>
        <p className="crm-hero-lead">Keep enquiries, contacts and follow-ups in one workspace built for the way your team works.</p>
        <div className="studio-hero-actions">
          <a className="studio-button studio-button-coral" href="#contact">Build your CRM <ArrowUpRight size={20} aria-hidden="true" /></a>
          <a className="studio-text-link" href="#tunedesk">Try the CRM demo <ArrowDownRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
      
      <div className="crm-hero-art">
        <Image
          className="crm-hero-photo"
          src="/images/crm/team-editorial.jpg"
          alt="A team working together around a desk"
          fill
          priority
          sizes="(max-width: 900px) 100vw, 48vw"
        />
        <div className="crm-hero-photo-wash" aria-hidden="true" />
        <div className="crm-hero-orbits" aria-hidden="true"><i /><i /><i /></div>
        <p className="studio-art-edition crm-art-label"><span /> Sample desk</p>
        <article className="crm-hero-card crm-float-a" aria-hidden="true">
          <span>New lead</span>
          <strong>Harbour & Co</strong>
          <em>Website form · no owner yet</em>
        </article>
        <div className="crm-hero-panel" data-ui aria-hidden="true">
          <header><b>TuneDesk</b><span>Sample</span></header>
          <div className="crm-hero-metrics">
            <p><strong>5</strong><span>Open</span></p>
            <p><strong>1</strong><span>In progress</span></p>
            <p><strong>1</strong><span>Won</span></p>
          </div>
          <div className="crm-hero-mix"><i /><i /><i /><i /></div>
          <ul>
            <li>Follow-up today · Kiln & Co</li>
            <li>Visit requested · Paperlane</li>
          </ul>
        </div>
        <article className="crm-hero-note crm-float-b" aria-hidden="true">
          <span>Follow-up</span>
          <strong>Today, 4:30</strong>
        </article>
        <p className="studio-sr">An illustrated sample of a CRM desk: a new lead, a follow-up and a small pipeline. Not a live client system.</p>
      </div>
    </section>
  );
}

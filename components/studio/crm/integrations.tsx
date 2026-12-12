import { Reveal } from "../interactions";
import { integrationCards } from "./content";
import { CrmHeading } from "./heading";
import { IntegrationMark } from "./shapes";

export function CRMIntegrations() {
  return (
    <section id="integrations" className="studio-section crm-integrations" aria-labelledby="crm-integrations-title">
      <div className="studio-frame">
        <CrmHeading
          id="crm-integrations-title"
          title={<>Everything you use.</>}
          accent="Finally talking."
          copy="Connections we can build when the other tool allows it. Not switches that are already on."
        />
        <div className="crm-integ-board">
          {integrationCards.map((card, index) => (
            <Reveal key={card.name} className="crm-integ-slot" delay={(index % 4) * 0.065}>
              <article className={`crm-integ-card is-${card.tone}`}>
                <p className="crm-integ-kind">Possible custom integration</p>
                <div className="crm-integ-mark" aria-hidden="true"><IntegrationMark kind={card.kind} /></div>
                <div>
                  <h3>{card.name}</h3>
                  <p>{card.note}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

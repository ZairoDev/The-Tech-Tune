import { Plus } from "lucide-react";
import { Reveal } from "../interactions";
import { faqs } from "./content";

export function CRMFAQ() {
  return (
    <section id="faq" className="studio-section crm-faq" aria-labelledby="crm-faq-title">
      <div className="studio-frame crm-faq-grid">
        <Reveal>
          <h2 id="crm-faq-title">Good questions.<br />Straight answers.</h2>
          <p>What to know before we scope a CRM.</p>
        </Reveal>
        <div className="crm-questions">
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}<Plus size={19} className="studio-plus" aria-hidden="true" /></summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

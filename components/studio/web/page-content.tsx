import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { SITE } from "@/lib/site";
import { WaveMark } from "../art";
import { Reveal } from "../interactions";
import { StudioShell } from "../shell";
import { webFaqs, webSpecialties } from "./content";
import { WebAiLab } from "./ai-lab";
import { WebArtHero } from "./art-hero";
import { WebFormats } from "./formats";
import { WebInspector } from "./inspector";
import { WebRedesignLab } from "./redesign-lab";
import { WebScrollProcess } from "./scroll-process";
import { WebStackHub } from "./stack-hub";
import { WebStartingPoints } from "./starting-points";
import { WebTechShowcase } from "./tech-showcase";

const mailto = `${SITE.emailHref}?subject=${encodeURIComponent("Website development with The Tech Tune")}&body=${encodeURIComponent("Hi The Tech Tune,\n\nI’d like to talk about building or redesigning a website.\n\nWhere we’re starting (from scratch / redesign / upgrade):\n\nCurrent website (if any):\n\nAI / LLM or integration needs:\n")}`;

const header = {
  links: [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "About", href: "/#about" },
    { label: "Contact", href: "#contact" },
  ],
  currentPath: "/web",
  actionLabel: "Start a project",
};

const tickerItems = [
  "From scratch",
  "Redesign & redevelop",
  "OpenAI · Claude · Gemini",
  "Zero template bloat",
  "Fast on real phones",
  "Technical SEO built in",
  "100% code ownership",
] as const;

export default function WebDevelopmentPage() {
  return (
    <StudioShell className="web-page" sharePath="/web" header={header}>
      <WebArtHero />

      <div className="studio-signal-strip web-ticker-band" aria-label="Website capabilities ticker">
        <div className="web-ticker-wrap">
          <div className="web-ticker-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="web-ticker-group" aria-hidden={dup === 1}>
                {tickerItems.map((item) => (
                  <span key={`${dup}-${item}`} className="web-ticker-item">
                    <WaveMark />
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <a className="web-ticker-jump" href="#starting-points" aria-label="Jump to starting points">
            <ArrowDown aria-hidden="true" size={19} />
          </a>
        </div>
      </div>

      <WebStartingPoints />

      <WebRedesignLab />

      <WebAiLab />

      <WebFormats />

      <div className="web-purple-cluster">
        <WebTechShowcase />
        <WebStackHub />
      </div>

      <WebInspector />

      <WebScrollProcess />

      <section className="studio-section web-more" aria-labelledby="web-more-title">
        <div className="studio-frame web-more-grid">
          <Reveal>
            <h2 id="web-more-title">
              Need a store, CRM<br />or booking platform?
            </h2>
            <p className="web-more-lead">
              When your website needs to run operations behind the scenes, our specialist builds plug right in.
            </p>
          </Reveal>
          <ul className="web-specialty-list">
            {webSpecialties.map((item, index) => (
              <li key={item.href}>
                <Reveal delay={index * 0.05}>
                  <a href={item.href} className="web-specialty-link">
                    <div>
                      <strong>{item.label}</strong>
                      <span>{item.note}</span>
                    </div>
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="faq" className="studio-section web-faq" aria-labelledby="web-faq-title">
        <div className="studio-frame web-faq-grid">
          <Reveal>
            <h2 id="web-faq-title">
              Good questions.<br />Straight answers.
            </h2>
            <p>What teams ask most before starting a new site, redesign or AI integration.</p>
          </Reveal>
          <div className="web-questions">
            {webFaqs.map((item) => (
              <details key={item.q} name="web-faq">
                <summary>
                  {item.q}
                  <Plus size={19} className="studio-plus" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="studio-contact studio-section" aria-labelledby="web-contact-title">
        <div className="studio-frame studio-contact-grid">
          <Reveal>
            <h2 id="web-contact-title">
              Ready for a website<br />you’re proud to share?
            </h2>
          </Reveal>
          <Reveal className="studio-contact-aside" delay={0.08}>
            <p>
              Starting from scratch, rebuilding what you have or adding AI &amp; LLM features — tell us what you’re aiming for and we’ll reply with a clear next step.
            </p>
            <a className="studio-button studio-button-ink" href={mailto}>
              Let’s talk websites <ArrowUpRight size={22} aria-hidden="true" />
            </a>
            <a className="studio-text-link" href="/design">
              See digital design <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </Reveal>
        </div>
      </section>
    </StudioShell>
  );
}

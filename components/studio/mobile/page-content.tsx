import { ArrowUpRight, Plus } from "lucide-react";
import { SITE } from "@/lib/site";
import { AppProcess } from "./process";
import { Shortcuts, OfflineTest } from "./everyday";
import { Platforms } from "./platforms";
import { Journey } from "./journey";
import { StudioShell } from "../shell";
import { Reveal } from "../interactions";

const mailto = `${SITE.emailHref}?subject=${encodeURIComponent("Mobile app with The Tech Tune")}&body=${encodeURIComponent("Hi The Tech Tune,\n\nI’d like to talk about a mobile app.\n\nThe people it should help:\n\nThe problem it should solve:\n\nPlatforms I have in mind (iOS / Android / both):\n")}`;

const header = {
  links: [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "About", href: "/#about" },
  ],
  currentPath: "/mobile",
  actionLabel: "Start a project",
};

const faqs = [
  { q: "When is an app worth building?", a: "Look for a task people repeat or need to finish on the move. If they only need to check opening hours or make a one-off enquiry, a good mobile website may be enough." },
  { q: "Can you build for both iOS and Android?", a: "Yes. We can plan for both platforms from the start. The right build approach depends on the experience, performance needs, integrations and how the product will evolve." },
  { q: "Should we build a native app or one app for both platforms?", a: "There isn’t one right answer for every product. We’ll compare native iOS and Android development with a shared cross-platform build, then recommend the approach that fits your users, features, budget and roadmap." },
  { q: "I only have an idea. Is that enough to start?", a: "Absolutely. We’ll help turn the idea into a clear problem, a defined audience and a practical first release before you commit to building the full product." },
  { q: "Can the app connect to our current systems?", a: "Often, yes. We’ll review the systems and APIs you already use, then scope the connections that make sense. We’ll also call out any access or technical constraints early." },
  { q: "What happens after launch?", a: "We can help with releases, fixes and the next set of improvements. The first version gives you a solid place to learn from user feedback and decide what the product needs next." },
  { q: "How much does an app cost?", a: "It depends on the features, platforms, integrations and level of support. After a discovery conversation, we’ll define the first release and send a clear, scoped proposal." },
];

export default function MobileDevelopmentPage() {
  return (
    <StudioShell className="mobile-page" sharePath="/mobile" header={header}>
      <Journey />

      <Shortcuts />
      <OfflineTest />

      <AppProcess />

      <Platforms />

      <section className="studio-section mobile-faq" aria-labelledby="mobile-faq-title">
        <div className="studio-frame mobile-faq-grid">
          <Reveal><h2 id="mobile-faq-title">Good questions.<br />Straight answers.</h2><p>What to know before we plan an app.</p></Reveal>
          <div className="mobile-questions">{faqs.map((item) => <details key={item.q}><summary>{item.q}<Plus size={19} className="studio-plus" aria-hidden="true" /></summary><p>{item.a}</p></details>)}</div>
        </div>
      </section>

      <section id="contact" className="studio-contact studio-section mobile-contact" aria-labelledby="mobile-contact-title">
        <div className="studio-frame studio-contact-grid"><Reveal><h2 id="mobile-contact-title">Have an app<br />in mind?</h2></Reveal><Reveal className="studio-contact-aside" delay={0.08}><p>Tell us who it’s for and what you’d like it to make easier. We’ll help you find the right first step.</p><a className="studio-button studio-button-ink" href={mailto}>Let’s talk apps <ArrowUpRight size={22} aria-hidden="true" /></a></Reveal></div>
      </section>
    </StudioShell>
  );
}

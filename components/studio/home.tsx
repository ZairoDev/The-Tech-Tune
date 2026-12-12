import { ArrowDown, ArrowDownRight, ArrowUpRight, Plus } from "lucide-react";
import { SITE } from "@/lib/site";
import { SignalArtwork, StudioGlyph, WaveMark } from "./art";
import { projectMailto, StudioFooter, StudioHeader } from "./chrome";
import { services, stages } from "./content";
import { FloatingArtwork, Reveal } from "./interactions";
import SelectedWork from "./work";

function Hero() {
  return (
    <section className="studio-hero studio-frame" aria-labelledby="studio-title">
      <div className="studio-hero-copy">
        <Reveal><p className="studio-hero-label"><span /> Your creative digital partner</p></Reveal>
        <Reveal delay={0.06}>
          <h1 id="studio-title">Good ideas deserve a great digital life.</h1>
          <p className="studio-hero-accent">Let&apos;s make it happen.</p>
        </Reveal>
        <Reveal className="studio-hero-details" delay={0.12}>
          <p>We design, develop and grow digital experiences that help ambitious businesses move forward.</p>
          <div className="studio-hero-actions">
            <a className="studio-button studio-button-coral" href="#contact">Let&apos;s talk business <ArrowUpRight aria-hidden="true" size={19} /></a>
            <a className="studio-text-link" href="#work">Explore our work <ArrowDownRight aria-hidden="true" size={19} /></a>
          </div>
        </Reveal>
      </div>
      <div className="studio-hero-art">
        <span className="studio-art-label" aria-hidden="true">The Tech Tune<br />Studio signal</span>
        <span className="studio-art-edition" aria-hidden="true"><span /> ON AIR</span>
        <FloatingArtwork><SignalArtwork /></FloatingArtwork>
        <span className="studio-art-note" aria-hidden="true">GOOD IDEAS<br />ON REPEAT.</span>
      </div>
    </section>
  );
}

function SignalStrip() {
  return (
    <div className="studio-signal-strip">
      <div className="studio-frame"><WaveMark /><p>We make digital click.</p><span>Design · Technology · Growth</span><a href="#services" aria-label="Go to services"><ArrowDown aria-hidden="true" size={21} /></a></div>
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="studio-services studio-section" aria-labelledby="studio-services-title">
      <div className="studio-frame">
        <Reveal className="studio-section-intro">
          <h2 id="studio-services-title">We bring ideas<br />to life.</h2>
          <p>Four ways we can help, from deciding what to build to getting it in front of the right people.</p>
        </Reveal>
        <ol className="studio-service-list">
          {services.map((service, index) => (
            <li key={service.kind}>
              <Reveal delay={index * 0.045}>
                <details className={`studio-service studio-service-${service.kind}`} name="studio-service">
                  <summary><span className="studio-service-icon"><StudioGlyph kind={service.kind} /></span><h3>{service.title}</h3><span className="studio-service-description">{service.description}</span><Plus size={23} aria-hidden="true" className="studio-plus" /></summary>
                  <div className="studio-service-panel">
                    <p className="studio-service-mobile-description">{service.description}</p>
                    <p>{service.detail}</p>
                    {service.links.length > 0 && (
                      <div className="studio-service-links">
                        {service.links.map((link) => <a key={link.href} className="studio-text-link" href={link.href}>{link.label} <ArrowUpRight size={16} aria-hidden="true" /></a>)}
                      </div>
                    )}
                  </div>
                </details>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="studio-about studio-section" aria-labelledby="studio-about-title">
      <div className="studio-frame studio-about-grid">
        <Reveal>
          <h2 id="studio-about-title">Big ideas.<br />Good people.<br />Great execution.</h2>
        </Reveal>
        <Reveal className="studio-about-copy" delay={0.08}>
          <div className="studio-about-mark"><WaveMark /></div>
          <p>Design, development and growth work best when they start with the same conversation. At The Tech Tune, they do.</p>
          <ul><li>We explain the tradeoffs so you can make informed decisions.</li><li>You see and test the important parts before launch.</li><li>We build with the people who will use and maintain it in mind.</li></ul>
        </Reveal>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="studio-process studio-section" aria-labelledby="studio-process-title">
      <div className="studio-frame">
        <Reveal className="studio-section-intro">
          <h2 id="studio-process-title">Find your<br />rhythm.</h2>
          <p>Our process, from the first conversation to what happens after launch.</p>
        </Reveal>
        <Reveal className="studio-stages">
          {stages.map((stage, index) => (
            <details className={`studio-stage studio-stage-${stage.glyph}`} key={stage.title} name="studio-process" open={index === 0}>
              <summary><span className="studio-stage-title">{stage.title}</span><Plus size={20} aria-hidden="true" className="studio-plus" /></summary>
              <div className="studio-stage-content">
                <div><p>{stage.description}</p><p className="studio-stage-output">{stage.output}</p></div>
                <StudioGlyph kind={stage.glyph} />
              </div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="studio-testimonials studio-section" aria-labelledby="studio-testimonials-title">
      <div className="studio-frame">
        <Reveal className="studio-testimonial-inner">
          <h2 id="studio-testimonials-title">In their<br />own words.</h2>
          <div className="studio-testimonial-note"><span aria-hidden="true">“</span><p>Client testimonials will appear here once they&apos;re approved for publication.</p></div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="studio-contact studio-section" aria-labelledby="studio-contact-title">
      <div className="studio-frame studio-contact-grid">
        <Reveal>
          <h2 id="studio-contact-title">Got an idea? Let&apos;s give it a digital life.</h2>
        </Reveal>
        <Reveal className="studio-contact-aside" delay={0.08}>
          <p>Tell us what you&apos;re working on and where you&apos;d like to take it.</p>
          <a className="studio-button studio-button-ink" href={projectMailto}>Start a project <ArrowUpRight aria-hidden="true" size={22} /></a>
          <a className="studio-text-link" href={SITE.emailHref}>{SITE.email}</a>
        </Reveal>
      </div>
    </section>
  );
}

export default function StudioHome() {
  return (
    <>
      <div id="top" />
      <a className="studio-skip" href="#main-content">Skip to content</a>
      <StudioHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <SignalStrip />
        <Services />
        <SelectedWork />
        <About />
        <Process />
        <Testimonials />
        <Contact />
      </main>
      <StudioFooter />
    </>
  );
}

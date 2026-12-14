"use client";

import dynamic from "next/dynamic";
import { ArrowDown, ArrowRight, ArrowUpRight, Layers, Target, Video, X } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { SITE } from "@/lib/site";
import { WaveMark } from "./art";
import { explorerPosts, galleryPosts, type Post } from "./content-creation-content";
import { CampaignHero } from "./campaign-hero";
import { CampaignPost, PlatformLogo } from "./campaign-post";
import { ContentCampaignJourney, ContentQuestions, ContentReach, ContentServices } from "./content-services";
import { Reveal } from "./interactions";
import { StudioShell } from "./shell";

const SocialFlood = dynamic(() => import("./social-flood"), { ssr: false });

const mailto = `${SITE.emailHref}?subject=${encodeURIComponent("Content campaign with The Tech Tune")}&body=${encodeURIComponent("Hi The Tech Tune,\n\nHere’s what we’re planning to launch:\n\nOur audience:\n\nOur goals and timing:\n")}`;

const header = {
  links: [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Content creation", href: "/cc" },
    { label: "CRM", href: "/crm" },
    { label: "eCommerce", href: "/ecom" },
    { label: "About", href: "/#about" },
  ],
  currentPath: "/cc",
  actionLabel: "Start a project",
};

const productionSteps = [
  { title: "Strategy", description: "Define the goal, the audience and the right platform ideas.", Icon: Target },
  { title: "Production", description: "Create original content tailored to each feed.", Icon: Video },
  { title: "Publishing assets", description: "Deliver final assets, formats and copy ready to go live.", Icon: Layers },
];

export default function ContentCreationPage() {
  const [platform, setPlatform] = useState<Post["id"]>("instagram");
  const selected = explorerPosts.findIndex(post => post.id === platform);
  const [brief, setBrief] = useState<Post>(explorerPosts[0]);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const active = explorerPosts[selected];

  useEffect(() => {
    function selectLinkedPost() {
      const linked = explorerPosts.find(post => window.location.hash === "#cc-tab-" + post.id);
      if (linked) setPlatform(linked.id);
    }
    selectLinkedPost();
    window.addEventListener("hashchange", selectLinkedPost);
    return () => window.removeEventListener("hashchange", selectLinkedPost);
  }, []);

  function openBrief(concept: Post) {
    setBrief(concept);
    dialog.current?.showModal();
  }

  function handleTabKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case "ArrowRight": next = (index + 1) % explorerPosts.length; break;
      case "ArrowLeft": next = (index + explorerPosts.length - 1) % explorerPosts.length; break;
      case "Home": next = 0; break;
      case "End": next = explorerPosts.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setPlatform(explorerPosts[next].id);
    tabs.current[next]?.focus();
  }

  return (
    <StudioShell className="cc-page" sharePath="/cc" header={header}>
      <CampaignHero platform={platform} onSelect={setPlatform} />

      <div className="studio-signal-strip cc-signal">
        <div className="studio-frame">
          <WaveMark />
          <p>Find your platform.</p>
          <span>Original ideas for seven feeds, from YouTube to Pinterest.</span>
          <a href="#platforms" aria-label="Explore the platforms"><ArrowDown size={20} aria-hidden="true" /></a>
        </div>
      </div>

      <section id="platforms" className="studio-section cc-section" aria-labelledby="cc-platforms">
        <div className="studio-frame">
          <div className="studio-section-intro cc-intro">
            <h2 id="cc-platforms">What works where.</h2>
            <p>Different platforms reward different formats, stories and styles. Here’s an idea for each feed.</p>
          </div>
          <div className="cc-tabs" role="tablist" aria-label="Content platforms">
            {explorerPosts.map(({ id, platform }, index) => (
              <button key={id} id={`cc-tab-${id}`} ref={(node) => { tabs.current[index] = node; }}
                type="button" role="tab" aria-controls={`cc-panel-${id}`} aria-selected={index === selected}
                tabIndex={index === selected ? 0 : -1} onClick={() => setPlatform(id)}
                onKeyDown={(event) => handleTabKeys(event, index)}>
                <PlatformLogo id={id} /> {platform}
              </button>
            ))}
          </div>
          {explorerPosts.map((concept) => (
            <div className="cc-panel" key={concept.id} role="tabpanel" id={`cc-panel-${concept.id}`}
              aria-labelledby={`cc-tab-${concept.id}`} hidden={concept !== active}>
              {concept === active && (
                <>
                  <div className={`cc-feature cc-tone-${concept.id}`}>
                    <CampaignPost key={concept.asset} post={concept} featured onOpen={() => openBrief(concept)} />
                  </div>
                  <div className="cc-panel-copy">
                    <p className="cc-platform-name"><PlatformLogo id={concept.id} /> {concept.platform}</p>
                    <h3>{concept.title}</h3>
                    <p>{concept.description}</p>
                    <dl>
                      <div><dt>Goal</dt><dd>{concept.goal}</dd></div>
                      <div><dt>Format</dt><dd>{concept.format}</dd></div>
                      <div><dt>Idea</dt><dd>{concept.idea}</dd></div>
                    </dl>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      <ContentCampaignJourney />

      <section className="studio-section cc-section cc-ideas" aria-labelledby="cc-ideas">
        <div className="studio-frame">
          <div className="studio-section-intro cc-intro">
            <h2 id="cc-ideas">Ideas for every feed.</h2>
            <p>Six more concepts for different brands and goals, from discovery to sales to community.</p>
          </div>
          <div className="cc-card-grid">
            {galleryPosts.map((concept, index) => (
              <Reveal key={concept.id} className="cc-card-reveal" delay={(index % 3) * .07}>
                <article id={`cc-idea-${concept.id}`} className={`cc-card cc-tone-${concept.id}`}>
                  <p className="cc-platform-name"><PlatformLogo id={concept.id} /> {concept.platform}</p>
                  <h3>{concept.title}</h3>
                  <p>{concept.description}</p>
                  <CampaignPost post={concept} onOpen={() => openBrief(concept)} />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContentServices />

      <section className="studio-section cc-section cc-process" aria-labelledby="cc-process">
        <div className="studio-frame">
          <div className="studio-section-intro cc-intro">
            <h2 id="cc-process">From idea to publish.</h2>
            <p>We take your campaign from the first brief to finished assets for each feed.</p>
          </div>
          <ol>
            {productionSteps.map(({ title, description, Icon }, index) => (
              <li key={title}>
                <Reveal className="cc-step" delay={index * .08}>
                  <span className="cc-step-icon"><Icon size={22} aria-hidden="true" /></span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                </Reveal>
                {index < productionSteps.length - 1 && <ArrowRight className="cc-step-arrow" size={22} aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContentReach />
      <ContentQuestions />

      <section id="contact" className="studio-contact studio-section cc-section cc-contact" aria-labelledby="cc-contact">
        <SocialFlood />
        <div className="studio-frame studio-contact-grid">
          <h2 id="cc-contact">What are you<br />planning to launch?</h2>
          <div className="studio-contact-aside">
            <p>Tell us about your brand, your goals and the content you need. We’ll help you turn it into a campaign.</p>
            <a className="studio-button studio-button-ink" href={mailto}>Tell us about your project <ArrowUpRight size={19} aria-hidden="true" /></a>
          </div>
        </div>
      </section>

      <dialog className="cc-brief" ref={dialog} aria-labelledby="cc-brief-title">
        <div className="cc-brief-inner">
          <form method="dialog">
            <button type="submit" className="cc-brief-close" aria-label="Close creative brief"><X size={22} aria-hidden="true" /></button>
          </form>
          <p className="studio-hero-label"><PlatformLogo id={brief.id} /> {brief.platform} creative brief</p>
          <h2 id="cc-brief-title">{brief.title}</h2>
          <p>{brief.description}</p>
          <ol>{brief.beats.map((beat) => <li key={beat}>{beat}</li>)}</ol>
          <a className="studio-button studio-button-coral" href="#contact" onClick={() => dialog.current?.close()}>
            Plan a campaign <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </div>
      </dialog>
    </StudioShell>
  );
}

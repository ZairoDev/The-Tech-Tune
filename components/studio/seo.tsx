"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowRight, ArrowUpRight, MapPin, Network, PenLine, Plus, Search } from "lucide-react";
import { useState } from "react";
import { SITE } from "@/lib/site";
import { examples, metrics, questions, reading, services } from "./seo-content";
import { Reveal } from "./interactions";
import { StudioShell } from "./shell";
import { SearchPortrait } from "./seo-portrait";
import { StudioShot } from "./shot";
import { WaveMark } from "./art";

const serviceIcons = [Search, Network, PenLine, MapPin];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

function SearchStory() {
  const [query, setQuery] = useState("");
  const [project, setProject] = useState(examples[0]);
  const [specific, setSpecific] = useState(true);
  const [unmatched, setUnmatched] = useState(false);

  function search(value: string) {
    const words = value.toLowerCase().match(/[a-z0-9]{3,}/g)?.filter(word => !["for", "the", "and"].includes(word)) ?? [];
    const scores = examples.map(item => {
      const terms = [item.name, item.query, item.terms].join(" ").toLowerCase();
      return words.filter(word => terms.includes(word)).length;
    });
    const best = Math.max(...scores);
    setUnmatched(!best);
    setProject(examples[scores.indexOf(best)]);
    setSpecific(true);
    document.getElementById("search-preview")?.focus({ preventScroll: true });
    document.getElementById("search-preview")?.scrollIntoView();
  }

  return <>
    <section className="rank-hero" aria-labelledby="rank-title">
      <div className="studio-frame rank-poster">
        <div className="rank-copy">
          <p className="studio-hero-label"><span />Search engine optimisation</p>
          <h1 id="rank-title">Get <br />found.</h1>
          <div className="studio-hero-details">
            <p>We find the words your customers search for, fix technical issues and write pages that bring in enquiries.</p>
            <div className="studio-hero-actions">
              <a className="studio-button studio-button-ink" href="#contact">Request a site review <ArrowUpRight size={19} /></a>
              <a className="studio-text-link" href="#services">Explore SEO <ArrowDownRight size={18} /></a>
            </div>
          </div>
        </div>
        <SearchPortrait query={query} onChange={setQuery} onSearch={search} />
      </div>
    </section>
    <div className="rank-strip" aria-hidden="true">
      {[0, 1].map(copy => <div key={copy}>{["Search strategy", "Technical SEO", "Local search", "Content writing", "Reporting"].map(item =>
        <span key={item}><WaveMark />{item}</span>)}</div>)}
    </div>
    <section className="studio-section rank-lab" id="search-preview" tabIndex={-1} aria-labelledby="rank-lab-title">
      <div className="studio-frame">
        <Reveal className="studio-section-intro">
          <h2 id="rank-lab-title">Which would<br />you click?</h2>
          <p>Pick a search and compare two ways to describe the same page. These are sample results based on our work.</p>
        </Reveal>
        {unmatched && <p className="rank-empty" role="status">No matching project in this demo. Try a search below.</p>}
        <div className="rank-queries" role="group" aria-label="Example searches">
          {examples.map(item => <button type="button" key={item.name} aria-pressed={project === item}
            onClick={() => { setProject(item); setSpecific(true); setUnmatched(false); setQuery(item.query); }}>
            <Search size={18} />{item.query}
          </button>)}
        </div>
        <div data-ui="" className="rank-example" key={project.name}>
          <div className="rank-result">
            <div className="rank-switch" role="group" aria-label="Compare search copy">
              <button type="button" aria-pressed={!specific} onClick={() => setSpecific(false)}>Generic</button>
              <button type="button" aria-pressed={specific} onClick={() => setSpecific(true)}>Search focused</button>
            </div>
            <div aria-live="polite">
              <div className="rank-snippet" key={String(specific)}>
                <strong>{project.name}</strong>
                <h3>{specific ? project.title : "Welcome to " + project.name}</h3>
                <p>{specific ? project.snippet : "Visit our official website to learn more about who we are, what we do and how we can help."}</p>
              </div>
              <h4>{specific ? "After the click" : "What’s missing?"}</h4>
              <p>{specific ? project.destination : "The brand name is clear, but there’s no mention of “" + project.query + "”. The visitor has to guess what they’ll find."}</p>
            </div>
          </div>
          <div className="rank-work" data-square={project.still.fit === "contain"}>
            <StudioShot still={project.still} className="rank-photo" />
            <div><strong>{project.name}</strong><span>Suggested next step</span><b>{specific ? project.action : "Visit homepage"}</b></div>
          </div>
        </div>
      </div>
    </section>
  </>;
}

function ServiceStory() {
  const [current, setCurrent] = useState(0);
  const service = services[current];
  return (
    <section className="studio-section rank-services" id="services" aria-labelledby="rank-services-title">
      <div className="studio-frame">
        <Reveal className="studio-section-intro">
          <h2 id="rank-services-title">How do you find<br />a croissant?</h2>
          <p>Imagine you run a bakery in Kanpur. Here’s what we’d work on to help a neighbour find you before breakfast.</p>
        </Reveal>
        <div className="rank-service-grid">
          <div role="group" aria-label="SEO services">
            {services.map(({ name, detail, output }, i) => {
              const Icon = serviceIcons[i];
              return (
              <div key={name} className="rank-service">
                <button type="button" aria-pressed={i === current} onClick={() => setCurrent(i)}>
                  <Icon size={21} aria-hidden="true" />{name}<ArrowRight size={20} />
                </button>
                {i === current && <div><p>{detail}</p><strong>{output}</strong></div>}
              </div>
              );
            })}
          </div>
          <div className="rank-bakery">
            <Image src="/images/seo/morning-bake.webp" fill unoptimized alt="A baker setting down a tray of fresh croissants" />
            <div aria-live="polite">
              <div key={current}>
                <strong>{service.sample}</strong>
                <p>{service.note}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Report() {
  const [metric, setMetric] = useState(metrics[2]);
  const [month, setMonth] = useState(5);
  const peak = Math.max(...metric.values);
  return (
    <section className="studio-section rank-report" aria-labelledby="rank-report-title">
      <div className="studio-frame">
        <Reveal className="studio-section-intro">
          <h2 id="rank-report-title">Did the clicks<br />turn into leads?</h2>
          <p>Our reports connect search visibility to real enquiries. Explore six months of sample data to see what we’d check next.</p>
        </Reveal>
        <div className="rank-report-grid">
          <div className="rank-metrics" role="group" aria-label="Sample report metric">
            {metrics.map(item => <button type="button" key={item.title} onClick={() => setMetric(item)} aria-pressed={metric === item}>
              {item.title}<b>{item.values[month].toLocaleString("en-US")}</b>
            </button>)}
            <p key={metric.title}>{metric.note}</p>
          </div>
          <div className="rank-chart" data-ui="">
            <div className="rank-chart-label" aria-live="polite"><strong>{months[month]} · {metric.values[month].toLocaleString("en-US")} {metric.title.toLowerCase()}</strong><span>Sample report</span></div>
            <div className="rank-bars" role="group" aria-label="Choose a month">
              {metric.values.map((value, i) => <button type="button" key={i} aria-pressed={month === i}
                aria-label={months[i] + ", " + value + " " + metric.title} onClick={() => setMonth(i)}>
                <span style={{ height: value / peak * 100 + "%" }} /><b>{months[i]}</b>
              </button>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function SeoPage() {
  const mailto = SITE.emailHref + "?subject=" + encodeURIComponent("SEO review with The Tech Tune") +
    "&body=" + encodeURIComponent("Hi The Tech Tune,\n\nI’d like to discuss SEO for my site.\n\nWebsite address\n\nCustomers and locations\n\nWhat I’d like more visitors to do\n");
  return (
    <StudioShell className="rank-page" sharePath="/seo">
      <SearchStory />
      <ServiceStory />
      <Report />
      <section className="studio-section rank-faq" aria-labelledby="rank-questions">
        <div className="studio-frame">
          <Reveal><h2 id="rank-questions">SEO<br />questions.</h2></Reveal>
          <div>
            {questions.map(([question, answer]) => <details key={question}>
              <summary>{question}<Plus className="studio-plus" size={22} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>)}
            <nav aria-label="Related writing">{reading.map(link =>
              <a key={link.href} className="studio-text-link" href={link.href}>{link.label}<ArrowUpRight size={16} /></a>)}</nav>
          </div>
        </div>
      </section>
      <section id="contact" className="studio-section studio-contact" aria-labelledby="rank-close-title">
        <div className="studio-frame studio-contact-grid">
          <h2 id="rank-close-title">What should<br />people find?</h2>
          <div className="studio-contact-aside">
            <p>Send us your site and the search you want to show up for.</p>
            <a className="studio-button studio-button-ink" href={mailto}>Request a site review <ArrowUpRight size={19} /></a>
            <a className="studio-text-link" href={SITE.emailHref}>{SITE.email} <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>
    </StudioShell>
  );
}

"use client";

import { ArrowUpRight } from "lucide-react";
import { useId, useMemo, useState } from "react";
import { StickerFlood } from "@/components/ui/sticker-flood";
import { SITE } from "@/lib/site";
import { passages, reading, reportRows, results } from "./seo-content";
import { Reveal } from "./interactions";
import { StudioShell } from "./shell";
import { StudioShot } from "./shot";

const mailto = `${SITE.emailHref}?subject=SEO%20with%20The%20Tech%20Tune&body=Hi%20The%20Tech%20Tune%2C%0A%0AI%E2%80%99d%20like%20the%20site%20to%20show%20up%20in%20search.%0A%0AThe%20site%3A%0A`;

export default function SeoPage() {
  const [query, setQuery] = useState("stays");
  const fieldId = useId();
  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return results;
    return results.filter((result) => `${result.title} ${result.snippet} ${result.terms}`.toLowerCase().includes(needle));
  }, [query]);

  return (
    <StudioShell className="rank-page" sharePath="/seo">
      <section className="rank-hero studio-section" aria-labelledby="rank-title">
        <div className="studio-frame rank-hero-grid">
          <Reveal>
            <p className="studio-hero-label"><span /> Search</p>
            <h1 id="rank-title">Be there when<br />they search.</h1>
            <p>Technical structure, titles and writing that answer a real query. The page should still make sense after a campaign ends.</p>
            <a className="studio-button studio-button-coral" href={mailto}>Look at a site <ArrowUpRight aria-hidden="true" size={19} /></a>
          </Reveal>
          <div className="rank-panel">
            <label className="rank-field" htmlFor={fieldId}>
              <span>Query</span>
              <input
                id={fieldId}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                autoComplete="off"
                spellCheck={false}
                aria-controls="rank-results"
              />
            </label>
            <p className="rank-note">A preview of how a result can read, drawn from work we have shipped. Not a ranking.</p>
            <div id="rank-results" aria-live="polite">
              {visible.length === 0 ? (
                <p className="rank-empty">Nothing in this preview matches that query. Try stay, rental or shop.</p>
              ) : (
                <ol className="rank-results">
                  {visible.map((result) => (
                    <li key={result.id}>
                      <StudioShot className="rank-thumb" still={result.still} sizes="120px" />
                      <div>
                        <p>{result.kind}</p>
                        <h3>{result.title}</h3>
                        <p>{result.snippet}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="rank-passages studio-section" aria-labelledby="rank-passages-title">
        <div className="studio-frame rank-passages-grid">
          <h2 id="rank-passages-title">Four moves,<br />then the page.</h2>
          <ol>
            {passages.map((passage) => (
              <li key={passage.verb}>
                <h3>{passage.verb}</h3>
                <p>{passage.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="rank-report studio-section" aria-labelledby="rank-report-title">
        <div className="studio-frame">
          <div className="studio-section-intro">
            <h2 id="rank-report-title">The report,<br />in plain rows.</h2>
            <p>What the work covers. No chart, and no number we have not published.</p>
          </div>
          <dl>
            {reportRows.map((row) => (
              <div key={row.title}>
                <dt>{row.title}</dt>
                <dd>{row.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="contact" className="rank-close" aria-labelledby="rank-close-title">
        <StickerFlood look="stickers" fill={0.3} size={0.085} className="rank-close-flood" />
        <div className="studio-frame rank-close-copy">
          <h2 id="rank-close-title">Bring the site.<br />We&apos;ll read it like a searcher.</h2>
          <a className="studio-button studio-button-coral" href={mailto}>Look at a site <ArrowUpRight aria-hidden="true" size={19} /></a>
          <nav aria-label="Related writing">
            {reading.map((link) => (
              <a key={link.href} className="studio-text-link" href={link.href}>{link.label} <ArrowUpRight aria-hidden="true" size={16} /></a>
            ))}
          </nav>
        </div>
      </section>
    </StudioShell>
  );
}

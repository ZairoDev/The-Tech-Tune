"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { WorkstationKeyboard } from "./workstation-keyboard";
import { useState } from "react";

const concepts = [
  { name: "Velocity", image: "velocity", category: "Performance wear", line: "In motion" },
  { name: "Casa Amalfi", image: "casa-campaign", category: "Boutique hotel", line: "The coast awaits" },
  { name: "Forma", image: "arch", category: "Architecture", line: "Selected spaces" },
];

const tools = [
  { name: "ChatGPT", mode: "Copy", note: "We use ChatGPT to explore headlines, then edit each line to sound like you." },
  { name: "Cursor", mode: "Code", note: "Cursor helps us turn the design into code. We review and test what ships." },
  { name: "React", mode: "Components", note: "With React, we build pieces like menus and galleries once and reuse them across your site." },
  { name: "Figma", mode: "Layout", note: "In Figma, we try different layouts so you can see how the site will look before we build it." },
] as const;

type Tool = typeof tools[number];

function StudioView({ tool, site }: { tool: Tool; site: typeof concepts[number] }) {
  return (
    <span className="web-studio-view" data-mode={tool.mode}>
      <span className="web-site-nav"><b>{tool.name}</b>{tool.mode}</span>
      {tool.name === "ChatGPT" && <>
        <span className="web-brief">Write a headline for {site.name}. Think {site.category.toLowerCase()}.</span>
        <strong>{site.line}</strong>
      </>}
      {tool.name === "Cursor" && (
        <span className="web-source">
          <b>export function</b> Hero() {"{"}<br />
          &nbsp; return (<br />
          &nbsp; &nbsp; <em>&lt;h1&gt;</em>{site.line}<em>&lt;/h1&gt;</em><br />
          &nbsp; )<br />{"}"}
        </span>
      )}
      {tool.name === "React" && <>
        <b className="web-tree">&lt;{site.name.replaceAll(" ", "")}Page /&gt;</b>
        <span className="web-parts"><span>Nav</span><span>Hero</span><span>Gallery</span></span>
      </>}
      {tool.name === "Figma" && (
        <span className="web-wire">
          <Image src={`/images/design/${site.image}.webp`} fill unoptimized alt="" />
          <b>{site.line}</b>
        </span>
      )}
    </span>
  );
}

function WorkstationEffects() {
  return (
    <svg className="web-effects" viewBox="0 115 1672 726" aria-hidden="true">
      <defs>
        <clipPath id="web-orbit-mask">
          <path d="M150 300H575V540L420 620V705H150Z M1058 160H1510V580H985L1044 534L1075 476L1079 242Z" />
        </clipPath>
        <path id="web-orbit" pathLength="1500" d="M231 590C221 529 409 433 575 375S906 242 1060 220C1240 188 1429 198 1433 280C1437 360 1224 474 998 556S586 641 431 644C306 646 235 632 231 590Z" />
      </defs>
      <g clipPath="url(#web-orbit-mask)" className="web-orbit">
        <use href="#web-orbit" strokeWidth="22" strokeDasharray="6 494" />
        <use href="#web-orbit" strokeWidth="6" strokeDasharray="60 440" />
        <use href="#web-orbit" strokeWidth="3" strokeDasharray="36 464" />
        <use href="#web-orbit" strokeWidth="12" strokeDasharray="2 498" />
      </g>
    </svg>
  );
}

export function WebArtHero() {
  const [tool, setTool] = useState<Tool | null>(null);
  const [index, setIndex] = useState(0);
  const concept = concepts[index];

  function changeProject(step = 1) {
    setTool(null);
    setIndex(i => (i + step + concepts.length) % concepts.length);
  }

  return (
    <section className="web-cover" aria-labelledby="web-title">
      <div className="web-poster">
        <span className="studio-sr" role="status">
          {tool && `${tool.name} ${tool.mode} preview for `}{concept.name}, {concept.category}, concept {index + 1} of {concepts.length}
        </span>
        <div className="web-masthead">
          <WorkstationEffects />
          <h1 id="web-title" aria-label="Websites."><span>Web</span><span>sites<i /></span></h1>
          <div className="web-monitor">
            <button type="button" className="web-dial" aria-label={tool ? "Return to website concept" : "Show next website concept"}
              onClick={() => tool ? setTool(null) : changeProject()}>
              <span className="web-set">
                {/* Glass contour in the 502 × 440 monitor area of the workstation. */}
                <svg width="0" height="0" aria-hidden="true">
                  <defs>
                    <clipPath id="web-glass" clipPathUnits="objectBoundingBox">
                      <path transform="scale(.001992032 .002272727)" d="M61 82Q187 60 351 61Q374 61 376 78Q386 180 374 321Q374 335 360 336Q215 348 55 340Q42 340 41 326Q28 208 44 101Q46 85 61 82Z" />
                    </clipPath>
                  </defs>
                </svg>
                <span className="web-glass" aria-hidden="true">
                  {concepts.map((item, i) => (
                    <span key={item.image} className={`web-site-view view-${item.image}`} data-active={i === index}>
                      <Image src={`/images/design/${item.image}.webp`} alt="" fill priority={i === 0} unoptimized />
                      <span className="web-site-nav"><b>{item.name}.</b><span>Index &nbsp; / &nbsp; 0{i + 1}</span></span>
                      <strong>{item.line}</strong>
                    </span>
                  ))}
                  {tool && <StudioView key={tool.name} tool={tool} site={concept} />}
                </span>
                <span className="web-dial-label">{tool ? "Back to site" : "Next site"}</span>
                <svg className="web-pixel" viewBox="0 0 24 28" aria-hidden="true">
                  <path fill="var(--studio-cream)" stroke="currentColor" strokeWidth="1.5" d="M1 1h2v2h2v2h2v2h2v2h2v2h2v2h2v2h2v2h2v2h-7v2h2v4h-2v2H8v-4H6v-4H5v2H3v2H1Z"/>
                </svg>
              </span>
            </button>
          </div>
          <WorkstationKeyboard
            onChangeProject={changeProject}
            onPreview={name => setTool(tools.find(item => item.name === name) ?? null)}
          />
          <div className="web-keys" role="group" aria-label="Explore how this website is made">
            {tools.map(item => (
              <button key={item.name} type="button" className="web-key" data-tool={item.name}
                aria-label={`Preview ${item.mode.toLowerCase()} with ${item.name}`}
                aria-pressed={tool === item}
                onClick={() => setTool(tool === item ? null : item)}>
                <span className="web-cap" aria-hidden="true" />
                <span className="web-key-name" aria-hidden="true">{item.name}</span>
              </button>
            ))}
          </div>
          <button className="web-mouse" type="button" aria-label="Click mouse for next website" onClick={() => changeProject()}>
            <svg viewBox="1190 682 176 126" aria-hidden="true">
              <path d="M1192 719Q1194 692 1237 690L1269 701Q1217 709 1217 737Z" fill="var(--studio-cream)" />
              <path d="M1240 691Q1253 677 1269 696L1255 697Z" fill="var(--studio-cream)" />
            </svg>
          </button>
        </div>
        <div className="studio-frame studio-hero-details">
          <p aria-live="polite">{tool?.note ?? "We design and build websites that feel like your brand, from the first scroll to the final click."}</p>
          <div className="studio-hero-actions">
            <a className="studio-button studio-button-ink" href="#contact">Start a project <ArrowUpRight size={19} aria-hidden="true" /></a>
            <a className="studio-text-link" href="#redesign">Try a redesign <ArrowDownRight size={19} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { ResponsiveDemo } from "./design-responsive";
import { ArrowUpRight, Check, File, FolderOpen, Heart, Menu, Plus, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { SITE } from "@/lib/site";
import { WaveMark } from "./art";
import { benefits, faq, files, projects, services, stages } from "./design-content";
import { Sculpture } from "./design-sculpture";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { Comparison } from "./design-comparison";
import { DesignCover } from "./design-cover";
import { BrandLab, Explorer, Photo, Pocket } from "./design-demos";

import { StudioShell } from "./shell";

const mailto = SITE.emailHref + "?subject=Design%20project%20with%20The%20Tech%20Tune";
const header = {
  links: [
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Design", href: "/design" },
    { label: "CRM", href: "/crm" },
    { label: "eCommerce", href: "/ecom" },
    { label: "About", href: "/#about" },
  ],
  currentPath: "/design",
  actionLabel: "Start a project",
};

function Section({
  id,
  title,
  copy,
  children,
  tone = "",
}: {
  id: string;
  title: ReactNode;
  copy: string;
  children: ReactNode;
  tone?: string;
}) {
  const frame = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "start 0.45"] });
  const lift = useTransform(scrollYProgress, [0, 1], ["13%", "0%"]);

  return (
    <section
      ref={frame}
      id={id}
      className={`studio-section ds-section ${tone}`}
      aria-labelledby={id + "-title"}
    >
      <div className="studio-frame">
        <div className="studio-section-intro">
          <m.h2 style={reduced ? undefined : { y: lift }} id={id + "-title"}>
            {title}
          </m.h2>
          <p>{copy}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

const applications = [
  ["Eau de parfum", "Pink pepper · Poppy · Cedar", "50 ml", "£85"],
  ["Track shell", "Windproof nylon · Signal red", "XS　S　M　L", "£120"],
  ["", "", "", ""],
  ["Morning blend", "Whole bean · Natural process", "250 g", "£16"],
  ["Pine House", "Residential · 218 m²", "Concrete and oak", "2025"],
  ["Water gel", "Lightweight daily hydration", "50 ml", "£28"],
];

function Application({ index }: { index: number }) {
  const [name, , image, , , , tag] = projects[index];
  const [product, description, variant, detail] = applications[index];
  return (
    <div className="ds-case-art">
      <strong>{tag}</strong>
      {image === "pocket" ? (
        <Pocket balance={690} />
      ) : (
        <div className="ds-product">
          <div>
            <b>{name}</b>
            <Menu size={16} />
          </div>
          <div className="ds-product-photo">
            <Photo name={image} />
          </div>
          <div>
            <b>{product}</b>
            <b>{detail}</b>
          </div>
          <p>{description}</p>
          <div>
            <strong>{variant}</strong>
            <ArrowUpRight size={16} />
          </div>
        </div>
      )}
    </div>
  );
}

function Print({ children, index }: { children: ReactNode; index: number }) {
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const reduced = useReducedMotion();
  const y = useTransform(scrollYProgress, [0, 1], index % 2 ? ["8%", "-8%"] : ["4%", "-4%"]);
  return (
    <div ref={frame}>
      <m.div style={reduced ? undefined : { y }}>{children}</m.div>
    </div>
  );
}

function Gallery() {
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const [name, kind, image, brief, approach, delivery] = projects[index];
  function show(i: number) {
    setIndex(i);
    if (!modal.current?.open) modal.current?.showModal();
    modal.current?.scrollTo(0, 0);
  }
  return (
    <>
      <div className="ds-gallery">
        {projects.map(([client, type, asset], i) => (
          <Print key={client} index={i}>
            <button aria-haspopup="dialog" onClick={() => show(i)}>
              <div className="ds-proof">
                {asset === "pocket" ? (
                  <>
                    <div className="ds-bank" aria-hidden="true">
                      <b>Pocket</b>
                      <WaveMark />
                      <span>••••　4286</span>
                    </div>
                    <Pocket />
                  </>
                ) : (
                  <Photo name={i === 0 ? "poppy" : asset} alt="" />
                )}
              </div>
              <div>
                <strong>{client}</strong>
                <span>{type}</span>
                <ArrowUpRight />
              </div>
            </button>
          </Print>
        ))}
      </div>
      <dialog
        className="ds-case"
        ref={modal}
        aria-label={name + " case study"}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div key={name}>
          <button className="ds-close" aria-label="Close case study" onClick={() => modal.current?.close()}>
            <X />
          </button>
          <div className="ds-proof">{image === "pocket" ? <Pocket /> : <Photo name={image} />}</div>
          <div className="ds-case-copy">
            <small>Concept / {kind}</small>
            <h2>{name}</h2>
            <h3>{brief}</h3>
            <p>{approach}</p>
            <b>{delivery}</b>
            <button className="studio-text-link" onClick={() => show((index + 1) % projects.length)}>
              Next project <ArrowUpRight size={18} />
            </button>
          </div>
          <Application index={index} />
        </div>
      </dialog>
    </>
  );
}

function Impact() {
  const [active, setActive] = useState<number[]>([]);
  return (
    <div className="ds-benefits">
      {benefits.map(([heading, text, action], i) => {
        const on = active.includes(i);
        return (
          <button
            key={heading}
            aria-pressed={on}
            onClick={() => setActive(on ? active.filter((v) => v !== i) : [...active, i])}
          >
            <span className="ds-example">
              <span key={String(on)} className="ds-state">
                {
                  [
                    <span key="logo" className="ds-logo-test">
                      <WaveMark />
                      {!on && "The Tech Tune"}
                    </span>,
                    on ? "Arrives Friday · Free returns" : "Delivery at checkout",
                    on ? "Pay £28 ↗" : "Address → Billing → Pay",
                    on ? "hello@studio.com" : "hello@studio · Missing domain",
                    <span key="library" className="ds-library">
                      <b>Buy</b>
                      <b>Book</b>
                      <b>Join</b>
                    </span>,
                    <Heart key="heart" size={36} fill={on ? "currentColor" : "none"} />,
                  ][i]
                }
              </span>
            </span>
            <strong>{heading}</strong>
            <span>{text}</span>
            <b>
              {on ? "Reset example" : action} <ArrowUpRight size={16} />
            </b>
          </button>
        );
      })}
    </div>
  );
}

function Journey() {
  const [stage, setStage] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const rows = list.current;
    if (!rows) return;
    // Observe a narrow band at the reading line, below the sticky mobile proof.
    let observer: IntersectionObserver;
    function followStages() {
      observer?.disconnect();
      const line = Math.round(innerHeight * (innerWidth <= 760 ? 0.64 : 0.5));
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) setStage(Number((entry.target as HTMLElement).dataset.index));
          }
        },
        { rootMargin: `-${line}px 0px -${innerHeight - line - 2}px 0px` }
      );
      for (const row of rows!.children) observer.observe(row);
    }
    followStages();
    window.addEventListener("resize", followStages);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", followStages);
    };
  }, []);
  return (
    <div className="ds-journey">
      <div className="ds-sticky">
        <div className="ds-progress-track" aria-hidden="true">
          {stages.map(([name], i) => (
            <i key={name} data-complete={i <= stage} />
          ))}
        </div>
        <div className="ds-stage" data-ui data-stage={stage} key={stage}>
          {stage === 0 ? (
            <>
              <b>Onda / Customer interview</b>
              <strong>“What does it smell like?”</strong>
              <p>01　Describe the notes before asking for a sale.</p>
            </>
          ) : stage === 1 ? (
            <>
              <div className="ds-sample">
                <Photo name="poppy" />
              </div>
              <strong>
                Stone.
                <br />
                Glass.
                <br />
                Petals.
              </strong>
            </>
          ) : (
            <>
              <b>Onda</b>
              <strong>{stage === 2 ? "Headline" : "Heat in bloom."}</strong>
              <p>Pink pepper, poppy and cedar.</p>
              <span>{stage === 2 ? "Action" : "50 ml　·　£85　 ↗"}</span>
              <div className="ds-sample">{stage > 2 && <Photo name="onda" />}</div>
              {stage === 4 && <small>Button / 48 px · Ready for build</small>}
            </>
          )}
        </div>
      </div>
      <ol ref={list}>
        {stages.map(([title, copy, result], i) => (
          <li key={title} data-index={i}>
            <button onClick={() => setStage(i)} aria-pressed={stage === i}>
              <span>0{i + 1}</span>
              {title}
            </button>
            <p>{copy}</p>
            <b>{result}</b>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Handoff() {
  const [file, setFile] = useState(0);
  const [packed, setPacked] = useState(false);
  const [name, format, copy] = files[file];
  return (
    <div className="ds-folder">
      <details open>
        <summary>
          <FolderOpen /> Onda / Handoff <Plus />
        </summary>
        {files.map(([f, ext], i) => (
          <button
            key={f}
            aria-pressed={file === i}
            onClick={() => {
              setFile(i);
              setPacked(false);
            }}
          >
            <File size={16} />
            {f}
            <small>{ext}</small>
          </button>
        ))}
      </details>
      <div className="ds-file" key={name}>
        <div className="ds-file-art" data-ui data-file={file}>
          {file === 0 && (
            <>
              <strong>Onda</strong>
              <div className="ds-colours">
                <i />
                <i />
                <i />
              </div>
            </>
          )}
          {file === 1 && (
            <>
              <div className="ds-sample">
                <Photo name="onda" />
              </div>
              <strong>
                Heat in
                <br />
                bloom.
              </strong>
              <small>
                01　Image
                <br />
                02　Headline
                <br />
                03　Product
              </small>
            </>
          )}
          {file === 2 && (
            <>
              <strong>Onda / 50 ml</strong>
              <button className="studio-button studio-button-ink" onClick={() => setPacked(!packed)}>
                {packed ? (
                  <>
                    In your bag <Check />
                  </>
                ) : (
                  "Add to bag · £85"
                )}
              </button>
            </>
          )}
          {file === 3 && (
            <div className="ds-sizes">
              {[1, 2, 3].map((i) => (
                <div key={i}>
                  <Photo name="onda" />
                </div>
              ))}
            </div>
          )}
          {file === 4 && (
            <>
              <b>Default　 /　 Focus　 /　 Disabled</b>
              <div className="ds-states">
                <span>Shop ↗</span>
                <span>Shop ↗</span>
                <span>Shop ↗</span>
              </div>
            </>
          )}
          {file === 5 && <Photo name="onda" alt="Onda product campaign" />}
          {file === 6 && (
            <pre>
              Product / Add to bag
              <br />
              <br />
              Height　　 48 px
              <br />
              Padding　　10 × 17 px
              <br />
              On tap　　 Confirm size
              <br />
              Keyboard　 Enter / Space
            </pre>
          )}
        </div>
        <h3>{name}</h3>
        <span>Sample {format} file</span>
        <p>{copy}</p>
      </div>
    </div>
  );
}

export default function DesignPage() {
  const [selected, select] = useState(0);
  return (
    <StudioShell className="ds-page" header={header} sharePath="/design">
      <DesignCover />
      <nav className="ds-strip" aria-label="Explore design services">
        <div className="studio-frame">
          <WaveMark />
          <p>Good design changes everything.</p>
          <div>
            {services.map(([label], i) => (
              <a key={label} href="#what-we-design" onClick={() => select(i)}>
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>
      <Section
        id="what-we-design"
        title={
          <>
            Every detail.
            <br />
            One identity.
          </>
        }
        copy="See how we carry a brand from its first mark to the screen your customers use every day."
      >
        <Explorer selected={selected} select={select} />
      </Section>
      <Comparison />
      <Section
        id="brand"
        title={
          <>
            What does your
            <br />
            brand feel like?
          </>
        }
        copy="Same coffee, four creative directions. Choose a personality and watch Dayo change from the shelf to the screen."
      >
        <BrandLab />
      </Section>
      <section id="design-work" className="ds-dark" aria-labelledby="design-work-title">
        <Sculpture />
        <div className="studio-frame">
          <div className="ds-index">
            <WaveMark />
            <p>Six studio concepts</p>
            <span>Open a project to see the brief and the work.</span>
          </div>
          <Gallery />
        </div>
      </section>
      <ResponsiveDemo />
      <Section
        id="impact"
        tone="ds-paper"
        title={
          <>
            Beautiful is just
            <br />
            the beginning.
          </>
        }
        copy="Try each example to see how a small design decision can help someone finish a task."
      >
        <Impact />
      </Section>
      <Section
        id="journey"
        title={
          <>
            From first brief
            <br />
            to final build.
          </>
        }
        copy="Follow Onda from the first customer question to the files a developer needs."
      >
        <Journey />
      </Section>
      <Section
        id="delivery"
        tone="ds-lime"
        title={
          <>
            Everything you
            <br />
            need to launch.
          </>
        }
        copy="Look inside a sample project folder. We agree on your deliverables before the first sketch."
      >
        <Handoff />
      </Section>
      <Section
        id="questions"
        title={
          <>
            Good questions.
            <br />
            Straight answers.
          </>
        }
        copy="What to expect when you work with our design team."
      >
        <div className="ds-faq">
          {faq.map(([question, answer]) => (
            <details key={question} name="design-faq">
              <summary>
                {question}
                <Plus />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </Section>
      <section id="contact" className="studio-section studio-contact ds-contact">
        <div className="studio-frame studio-contact-grid">
          <h2>
            What should
            <br />
            we design?
          </h2>
          <div className="studio-contact-aside">
            <p>Tell us what you’re making and who it’s for.</p>
            <a className="studio-button studio-button-ink" href={mailto}>
              Start a design project <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>
    </StudioShell>
  );
}

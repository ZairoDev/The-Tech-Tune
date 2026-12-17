"use client";

import { ArrowUpRight, Bot, Check, Globe2, Search, Sparkles, Wand2 } from "lucide-react";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import {
  ClaudeLogo,
  GeminiLogo,
  LangChainLogo,
  OpenAILogo,
  RagSearchLogo,
  VercelLogo,
} from "./logos";

type ModelId = "openai" | "claude" | "gemini";
type FeatureId = "concierge" | "rag" | "quote" | "localize";

const models: readonly {
  id: ModelId;
  name: string;
  tag: string;
  latency: string;
}[] = [
  { id: "openai", name: "OpenAI GPT-4o", tag: "Fast reasoning", latency: "320 ms" },
  { id: "claude", name: "Anthropic Claude", tag: "Sharp writing", latency: "380 ms" },
  { id: "gemini", name: "Google Gemini", tag: "Multimodal", latency: "290 ms" },
];

const features: readonly {
  id: FeatureId;
  label: string;
  eyebrow: string;
  title: string;
  copy: string;
  prompts: readonly {
    label: string;
    reply: string;
    action: string;
    badge: string;
  }[];
}[] = [
  {
    id: "concierge",
    label: "AI Sales Concierge",
    eyebrow: "24/7 QUALIFIED LEADS",
    title: "Answers buyers like your best founder.",
    copy: "Trained on your real services, pricing rules and portfolio — qualifies visitors and books calls straight into your calendar or CRM.",
    prompts: [
      {
        label: "“Redesign our 8-page site?”",
        reply:
          "We audit your current site, design new desktop + mobile screens, rebuild in Next.js and map all 301 redirects so your Google rankings stay safe. Typical timeline: 4–6 weeks.",
        action: "Book 15-min scope call ↗",
        badge: "Synced to CRM · Warm lead",
      },
      {
        label: "“Can it connect to WhatsApp?”",
        reply:
          "Yes — enquiries can trigger instant WhatsApp notifications, log directly into your CRM pipeline, and send an automated confirmation to your client.",
        action: "See WhatsApp flow ↗",
        badge: "Webhook ready · 200 OK",
      },
      {
        label: "“What’s the cost to start?”",
        reply:
          "Focused launch sites start small and scale cleanly with custom pages, CMS or portals. Share your goals and we’ll send a fixed-scope quote within 24 hours.",
        action: "Get fixed quote ↗",
        badge: "Lead captured · Score 94/100",
      },
    ],
  },
  {
    id: "rag",
    label: "Semantic AI Search (RAG)",
    eyebrow: "ZERO HALLUCINATIONS",
    title: "Instant answers cited from your own pages.",
    copy: "Replace clunky keyword search with vector search over your catalogue, docs, pricing or properties — with clickable source links.",
    prompts: [
      {
        label: "“Beachfront villa for 6 under ₹35k?”",
        reply:
          "Found 2 matching stays in your live catalogue: Villa Solis (Alibaug, sleeps 6, pool courtyard) and Casa Palm (North Goa, private deck). Live availability verified.",
        action: "Open Villa Solis · /stays/villa-solis ↗",
        badge: "2 cited sources · Vector match 0.96",
      },
      {
        label: "“Return policy on custom orders?”",
        reply:
          "Cited from /policies/returns: Ready-to-ship pieces can be returned within 14 days unworn. Made-to-order pieces include free sizing adjustments.",
        action: "Read /policies/returns ↗",
        badge: "100% grounded in your CMS",
      },
    ],
  },
  {
    id: "quote",
    label: "Smart Brief & Quote Builder",
    eyebrow: "STRUCTURED INTAKE",
    title: "Turns messy messages into scoped briefs.",
    copy: "Visitors type what they need in plain language; your website extracts scope, features, budget band and creates a clean ticket automatically.",
    prompts: [
      {
        label: "“Need a fast site + booking + Stripe”",
        reply:
          "Structured scope generated: 6-page custom website · Live calendar booking · Stripe deposit checkout · Editable CMS · Technical SEO & 301 redirects.",
        action: "Send brief to studio team ↗",
        badge: "JSON schema validated · 5 modules",
      },
      {
        label: "“Rebuild slow WordPress store”",
        reply:
          "Migration plan drafted: Export 140 SKUs · Custom Next.js storefront · Razorpay + Shiprocket wiring · Preserve all top-ranking URLs with 301 map.",
        action: "Review migration plan ↗",
        badge: "Auto-tagged · Priority Redesign",
      },
    ],
  },
  {
    id: "localize",
    label: "AI Content & SEO Engine",
    eyebrow: "PUBLISH FASTER",
    title: "One edit. Multilingual + SEO metadata ready.",
    copy: "Generate crisp Open Graph tags, JSON-LD schema, alt text and localized Hindi, Spanish or Arabic pages right inside your CMS workflow.",
    prompts: [
      {
        label: "“Localize homepage + generate SEO”",
        reply:
          "Generated EN / HI / ES page variants, structured Organization + Service JSON-LD schema, and 155-character search snippets ready for human one-click approval.",
        action: "Publish 3 locales live ↗",
        badge: "Schema valid · 3 languages ready",
      },
    ],
  },
];

function ModelIcon({ id, size = 18 }: { id: ModelId; size?: number }) {
  if (id === "openai") return <OpenAILogo width={size} height={size} />;
  if (id === "claude") return <ClaudeLogo width={size} height={size} />;
  return <GeminiLogo width={size} height={size} />;
}

export function WebAiLab() {
  const sectionRef = useRef<HTMLElement>(null);
  const [modelId, setModelId] = useState<ModelId>("openai");
  const [featureId, setFeatureId] = useState<FeatureId>("concierge");
  const [promptIndex, setPromptIndex] = useState(0);
  const [typedLength, setTypedLength] = useState(999);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 38%"],
  });
  const titleLift = useTransform(scrollYProgress, [0, 1], ["12%", "0%"]);

  const activeFeature = features.find((f) => f.id === featureId) ?? features[0];
  const activePrompt = activeFeature.prompts[promptIndex] ?? activeFeature.prompts[0];
  const activeModel = models.find((item) => item.id === modelId) ?? models[0];

  // Realistic token-by-token streaming effect whenever prompt/model/feature changes
  useEffect(() => {
    if (reduced) {
      setTypedLength(activePrompt.reply.length);
      return;
    }
    setTypedLength(0);
    let current = 0;
    const target = activePrompt.reply.length;
    const timer = window.setInterval(() => {
      current = Math.min(target, current + 5);
      setTypedLength(current);
      if (current >= target) window.clearInterval(timer);
    }, 18);
    return () => window.clearInterval(timer);
  }, [activePrompt.reply, modelId, featureId, reduced]);

  const displayedText = activePrompt.reply.slice(0, typedLength);
  const doneStreaming = typedLength >= activePrompt.reply.length;

  return (
    <section
      ref={sectionRef}
      id="ai-web"
      className="studio-section web-ai"
      aria-labelledby="web-ai-title"
    >
      <div className="studio-frame">
        <div className="studio-section-intro web-ai-intro">
          <div>
            <p className="web-ai-kicker">
              <Sparkles size={14} aria-hidden="true" /> AI &amp; LLM INTEGRATIONS
            </p>
            <m.h2 id="web-ai-title" style={reduced ? undefined : { y: titleLift }}>
              Websites that<br />think &amp; reply.
            </m.h2>
          </div>
          <p>
            We wire OpenAI, Claude and Gemini straight into your website — turning static pages into smart assistants, semantic search and automated lead engines.
          </p>
        </div>

        {/* Live AI Model Logo Switcher Bar */}
        <div className="web-ai-models" role="group" aria-label="Choose AI model provider">
          {models.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === modelId}
              onClick={() => setModelId(item.id)}
              className="web-ai-model-btn"
            >
              <span className="web-ai-model-icon">
                <ModelIcon id={item.id} size={20} />
              </span>
              <div>
                <strong>{item.name}</strong>
                <span>{item.tag} · {item.latency}</span>
              </div>
            </button>
          ))}
          <div className="web-ai-sdk-strip" aria-hidden="true">
            <span><VercelLogo width={14} height={14} /> AI SDK</span>
            <span><RagSearchLogo width={15} height={15} /> Vector RAG</span>
            <span><LangChainLogo width={15} height={15} /> Tool calls</span>
          </div>
        </div>

        {/* Interactive Split Stage */}
        <div className="web-ai-grid">
          <div className="web-ai-tabs" role="tablist" aria-label="AI website capabilities">
            {features.map((item, idx) => {
              const selected = item.id === activeFeature.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFeatureId(item.id);
                    setPromptIndex(0);
                  }}
                >
                  <span className="web-ai-tab-num">0{idx + 1}</span>
                  <div>
                    <strong>{item.label}</strong>
                    <span>{item.eyebrow}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="web-ai-stage" role="tabpanel">
            <div className="web-ai-stage-head">
              <div>
                <span className="web-ai-stage-eyebrow">{activeFeature.eyebrow}</span>
                <h3>{activeFeature.title}</h3>
                <p>{activeFeature.copy}</p>
              </div>
            </div>

            {/* Realistic Embedded Website AI Widget */}
            <div className="web-ai-widget">
              <div className="web-ai-widget-bar">
                <span className="web-ai-widget-brand">
                  <ModelIcon id={modelId} size={15} />
                  <strong>{activeModel.name}</strong>
                  <em>STREAMING</em>
                </span>
                <span className="web-ai-widget-status">
                  {featureId === "rag" ? (
                    <><Search size={13} /> Vector Index</>
                  ) : featureId === "quote" ? (
                    <><Wand2 size={13} /> JSON Tool Call</>
                  ) : featureId === "localize" ? (
                    <><Globe2 size={13} /> i18n Pipeline</>
                  ) : (
                    <><Bot size={13} /> Live Concierge</>
                  )}
                </span>
              </div>

              <div className="web-ai-prompts" role="group" aria-label="Try a live prompt">
                <span className="web-ai-try">Try a prompt:</span>
                {activeFeature.prompts.map((p, idx) => (
                  <button
                    key={p.label}
                    type="button"
                    aria-pressed={idx === promptIndex}
                    onClick={() => setPromptIndex(idx)}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="web-ai-stream" aria-live="polite">
                <div className="web-ai-bubble-user">
                  <span>VISITOR</span>
                  <p>{activePrompt.label.replace(/[“”]/g, "")}</p>
                </div>

                <div className="web-ai-bubble-ai">
                  <span className="web-ai-bubble-label">
                    <ModelIcon id={modelId} size={13} /> {activeModel.name.toUpperCase()} · GROUNDED ON YOUR SITE
                  </span>
                  <p>
                    {displayedText}
                    {!doneStreaming && <i className="web-ai-caret" aria-hidden="true" />}
                  </p>
                  <m.div
                    className="web-ai-result-foot"
                    initial={false}
                    animate={{ opacity: doneStreaming ? 1 : 0.45, y: doneStreaming ? 0 : 4 }}
                    transition={{ duration: 0.25 }}
                  >
                    <a className="web-ai-action-chip" href="#contact">
                      {activePrompt.action}
                    </a>
                    <span className="web-ai-meta-chip">
                      <Check size={13} aria-hidden="true" /> {activePrompt.badge}
                    </span>
                  </m.div>
                </div>
              </div>
            </div>

            <div className="web-ai-foot-cta">
              <span>Built with strict guardrails, rate limits &amp; your own API keys — zero vendor lock-in.</span>
              <a className="web-ai-link" href="#contact">
                Add AI to my website <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

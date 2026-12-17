"use client";

import Image from "next/image";
import { useReducedMotion, useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import {
  ClaudeLogo,
  GeminiLogo,
  LangChainLogo,
  MotionLogo,
  NextjsLogo,
  NodeLogo,
  OpenAILogo,
  PostgresLogo,
  RagSearchLogo,
  ReactLogo,
  SanityLogo,
  SupabaseLogo,
  TailwindLogo,
  TypeScriptLogo,
  VercelLogo,
} from "./logos";

const rowOne = [
  { name: "Next.js", role: "App Router & SSR", Icon: NextjsLogo, tone: "ink" },
  { name: "React 19", role: "Interactive UI", Icon: ReactLogo, tone: "cream" },
  { name: "TypeScript", role: "Type-safe builds", Icon: TypeScriptLogo, tone: "lime" },
  { name: "OpenAI", role: "GPT-4o & Agents", Icon: OpenAILogo, tone: "ink" },
  { name: "Claude", role: "Anthropic LLMs", Icon: ClaudeLogo, tone: "coral" },
  { name: "Gemini", role: "Multimodal AI", Icon: GeminiLogo, tone: "cream" },
  { name: "Vercel AI", role: "Streaming SDK", Icon: VercelLogo, tone: "lime" },
  { name: "Motion", role: "Scroll physics", Icon: MotionLogo, tone: "ink" },
] as const;

const rowTwo = [
  { name: "Tailwind CSS", role: "Design systems", Icon: TailwindLogo, tone: "cream" },
  { name: "Supabase", role: "Auth & Realtime", Icon: SupabaseLogo, tone: "lime" },
  { name: "PostgreSQL", role: "Reliable data", Icon: PostgresLogo, tone: "ink" },
  { name: "Sanity CMS", role: "Live editing", Icon: SanityLogo, tone: "coral" },
  { name: "Node.js", role: "Custom APIs", Icon: NodeLogo, tone: "cream" },
  { name: "Vector RAG", role: "Semantic search", Icon: RagSearchLogo, tone: "lime" },
  { name: "LangChain", role: "AI workflows", Icon: LangChainLogo, tone: "ink" },
] as const;

const externalTools = [
  { name: "WhatsApp", role: "Instant alerts", src: "/images/ecom/integrations/whatsapp.svg" },
  { name: "Stripe", role: "Global billing", src: "/images/ecom/integrations/stripe.svg" },
  { name: "Razorpay", role: "UPI & cards", src: "/images/ecom/integrations/razorpay.svg" },
  { name: "GA4 Analytics", role: "Clean attribution", src: "/images/ecom/integrations/analytics.svg" },
] as const;

export function WebTechShowcase() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start end", "end start"],
  });

  // Heavy mechanical counter-scroll drift linked directly to vertical scroll
  const leftDrift = useTransform(scrollYProgress, [0, 1], ["4%", "-14%"]);
  const rightDrift = useTransform(scrollYProgress, [0, 1], ["-14%", "4%"]);

  return (
    <div ref={wrapRef} className="web-tech-wall" aria-label="Technologies and AI stack we build with">
      <div className="studio-frame web-tech-header">
        <span>BUILT WITH MODERN WEB &amp; AI STACK</span>
        <p>Every tool chosen for speed, longevity and zero vendor lock-in.</p>
      </div>

      <div className="web-tech-tracks">
        <m.div className="web-tech-row" style={reduced ? undefined : { x: leftDrift }}>
          {rowOne.map(({ name, role, Icon, tone }) => (
            <div key={name} className={`web-tech-card is-${tone}`}>
              <span className="web-tech-mark">
                <Icon width={24} height={24} />
              </span>
              <div>
                <strong>{name}</strong>
                <span>{role}</span>
              </div>
            </div>
          ))}
        </m.div>

        <m.div className="web-tech-row" style={reduced ? undefined : { x: rightDrift }}>
          {rowTwo.map(({ name, role, Icon, tone }) => (
            <div key={name} className={`web-tech-card is-${tone}`}>
              <span className="web-tech-mark">
                <Icon width={24} height={24} />
              </span>
              <div>
                <strong>{name}</strong>
                <span>{role}</span>
              </div>
            </div>
          ))}
          {externalTools.map((tool) => (
            <div key={tool.name} className="web-tech-card is-cream">
              <span className="web-tech-mark is-img">
                <Image src={tool.src} alt={tool.name} width={22} height={22} />
              </span>
              <div>
                <strong>{tool.name}</strong>
                <span>{tool.role}</span>
              </div>
            </div>
          ))}
        </m.div>
      </div>
    </div>
  );
}

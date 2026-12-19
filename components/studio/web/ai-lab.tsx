"use client";

import Image from "next/image";
import { ArrowRight, ArrowUp, ArrowUpRight, FastForward, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ClaudeLogo, GeminiLogo, OpenAILogo } from "./logos";
import { generalReplies, matches, topics } from "./tune-questions";

const examples = [
  {
    name: "OpenAI GPT", short: "GPT", Logo: OpenAILogo, task: "Product recommendations", mobile: "Shopping",
    source: "Product catalogue", photo: "gel", greeting: "Shopping for a gift? Tell me your budget and I’ll check our shelves.",
    prompts: ["gift", "stock", "compare"],
  },
  {
    name: "Anthropic Claude", short: "Claude", Logo: ClaudeLogo, task: "Customer support", mobile: "Support",
    source: "Store policies", photo: "skin", greeting: "Have a question about your order? I can look up Dew’s shipping and returns policy.",
    prompts: ["returns", "shipping", "exchange"],
  },
  {
    name: "Google Gemini", short: "Gemini", Logo: GeminiLogo, task: "Appointment booking", mobile: "Booking",
    source: "Booking calendar", photo: "studio", greeting: "Planning a visit? I can check the studio calendar and help you choose a time.",
    prompts: ["slots", "reserve", "move"],
  },
];

export function WebAiLab() {
  const [example, setExample] = useState(examples[0]);
  return (
    <section id="ai-web" className="studio-section web-ai" aria-labelledby="web-ai-title">
      <div className="studio-frame tune-layout">
        <div className="tune-heading">
          <div className="tune-kicker">Website AI &amp; LLM integrations</div>
          <h2 id="web-ai-title">AI built into<br /><span>your site.</span></h2>
          <p>We connect your website to AI models and the tools you already use. Pick a model to try one example.</p>
          <div role="group" className="tune-models" aria-label="Choose a model integration example">
            {examples.map(item => (
              <button key={item.name} type="button" aria-pressed={item === example} aria-controls="integration-demo"
                onClick={() => setExample(item)}>
                <item.Logo width={38} height={38} />
                <span className="tune-full"><strong>{item.name}</strong><small>{item.task}</small></span>
                <span className="tune-short"><strong>{item.short}</strong><small>{item.mobile}</small></span>
                <ArrowRight size={21} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <IntegrationDemo key={example.name} example={example} />
      </div>
    </section>
  );
}

function IntegrationDemo({ example }: { example: typeof examples[number] }) {
  const [messages, setMessages] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [previous, setPrevious] = useState("");
  const [selected, setSelected] = useState(-1);
  const [wordCount, setWordCount] = useState<number | null>(null);
  const replying = wordCount !== null;
  const fallback = useRef(0);
  const input = useRef<HTMLTextAreaElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const follow = useRef(true);
  const related = example.prompts.filter(id => id !== previous);
  const suggestions = [...new Set([...matches(draft, true), ...related])].filter(id => example.prompts.includes(id));

  useEffect(() => {
    if (!replying) return;
    const words = messages[messages.length - 1].split(" ");
    let count = 0;
    function reveal() {
      count++;
      if (count >= words.length) {
        setWordCount(null);
        return;
      }
      setWordCount(count);
      const pause = /[.!?]$/.test(words[count - 1]) ? 185 : 65;
      timer = window.setTimeout(reveal, pause);
    }
    let timer = window.setTimeout(reveal, 680);
    return () => window.clearTimeout(timer);
  }, [messages, replying]);

  useEffect(() => {
    if (follow.current && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, wordCount, draft]);

  function send(text: string) {
    const question = text.trim();
    if (!question || replying) return;
    const id = matches(question)[0];
    const other = examples.find(item => item !== example && item.prompts.includes(id));
    const reply = other ? `Try the ${other.short} example for that. It shows how the website connects to Dew’s ${other.source.toLowerCase()}.`
      : id ? topics[id].answer : generalReplies[fallback.current++ % generalReplies.length];
    follow.current = true;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setWordCount(0);
    setMessages(current => [...current, question, reply]);
    if (id) setPrevious(id);
    setSelected(-1);
    setDraft("");
    if (window.matchMedia("(pointer:fine)").matches) input.current?.focus({ preventScroll: true });
  }

  function reset() {
    setWordCount(null);
    setMessages([]);
    setDraft("");
    setSelected(-1);
    setPrevious("");
    fallback.current = 0;
    follow.current = true;
    log.current?.scrollTo({ top: 0 });
  }

  return (
    <div className="tune-panel" id="integration-demo">
      <div className="tune-chat" data-start={messages.length === 0}>
        <div className="tune-store">
          <Image src={`/images/web/dew-${example.photo}.webp`} fill unoptimized alt="" />
          <strong>Dew.</strong>
          <span>Website demo</span>
        </div>
        <div className="tune-bar">
          <div className="tune-identity" aria-live="polite">
            {example.source} <ArrowRight size={16} aria-hidden="true" /> <example.Logo width={22} height={22} /> {example.short}
          </div>
          {(messages.length > 0 || draft) && (
            <button type="button" onClick={reset} aria-label="New chat" title="New chat"><RotateCcw size={18} /></button>
          )}
        </div>
        <div className="tune-thread">
          <div className="tune-log" tabIndex={messages.length ? 0 : -1} ref={log} role="log" aria-label="Conversation" aria-busy={replying}
            onScroll={event => {
              const el = event.currentTarget;
              follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
            }}>
            <div className="tune-message">
              <strong className="studio-sr">Assistant</strong>
              <p>{example.greeting}</p>
            </div>
            {messages.map((text, index) => (
              <div className="tune-message" data-user={index % 2 === 0} key={index}>
                <strong className="studio-sr">{index % 2 ? "Assistant" : "You"}</strong>
                {wordCount !== null && index === messages.length - 1 ? (
                  wordCount === 0 ? (
                    <span className="tune-typing" aria-hidden="true"><i /><i /><i /></span>
                  ) : (
                    <p className="tune-stream" aria-hidden="true">{text.split(" ").slice(0, wordCount).join(" ")}</p>
                  )
                ) : <p>{text}</p>}
              </div>
            ))}
          </div>
          <div className="tune-ideas" data-waiting={replying} aria-hidden={replying} role="group" aria-label={messages.length ? "Follow-up questions" : "Suggested questions"}>
            {suggestions.map((id, i) => (
              <button key={id} type="button" disabled={replying} data-selected={selected === i} onClick={() => send(topics[id].question)}>
                {topics[id].question} <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <span className="studio-sr" role="status">
          {replying ? "Assistant is typing…" : selected >= 0 ? topics[suggestions[selected]].question : ""}
        </span>
        <form className="tune-form" onSubmit={event => { event.preventDefault(); send(draft); }}>
          <textarea ref={input} rows={1} value={draft} maxLength={800}
            aria-label="Your question for the demo assistant" placeholder={messages.length ? "Ask a follow-up…" : "Ask a question…"}
            onChange={event => { setDraft(event.target.value); setSelected(-1); }}
            onKeyDown={event => {
              if (event.nativeEvent.isComposing || event.shiftKey) return;
              if (event.key === "ArrowUp" || event.key === "ArrowDown") {
                if (replying || draft.includes("\n")) return;
                event.preventDefault();
                const step = event.key === "ArrowUp" ? -1 : 1;
                setSelected(((selected < 0 && step < 0 ? 0 : selected) + step + suggestions.length) % suggestions.length);
              } else if (event.key === "Escape") {
                setSelected(-1);
              } else if (event.key === "Enter") {
                event.preventDefault();
                send(selected < 0 ? draft : topics[suggestions[selected]].question);
              }
            }} />
          {replying ? (
            <button key="skip" type="button" aria-label="Show full reply" title="Show full reply" onClick={() => {
              setWordCount(null);
              input.current?.focus({ preventScroll: true });
            }}><FastForward size={20} /></button>
          ) : (
            <button key="send" type="submit" aria-label="Send question" disabled={!draft.trim()}><ArrowUp size={22} /></button>
          )}
        </form>
      </div>
      <div className="tune-footer">
        <p>Simulated demo · Prepared replies</p>
        <a className="studio-text-link" href="#contact">Add AI to my site <ArrowUpRight size={18} aria-hidden="true" /></a>
      </div>
    </div>
  );
}

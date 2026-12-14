import { CalendarDays, Clapperboard, ListChecks, Plus } from "lucide-react";
import { PlatformLogo } from "./campaign-post";
import type { Post } from "./content-creation-content";
import { Reveal } from "./interactions";

const services = [
  {
    title: "Content strategy",
    Icon: CalendarDays,
    summary: "We audit your feeds and competitors, identify who you want to reach, and plan what to say on each channel.",
    deliverables: ["Audience and channel audit", "Content themes and recurring series", "Editorial calendar with a goal for each post"],
  },
  {
    title: "Creative production",
    Icon: Clapperboard,
    summary: "We turn the brief into scripts, shot lists, edits and graphics that fit how people use each platform.",
    deliverables: ["Short-form edits, carousels and graphics", "Hooks, captions and calls to action", "Covers, subtitles and platform-specific exports"],
  },
  {
    title: "Launch support",
    Icon: ListChecks,
    summary: "We sequence the campaign and prepare the handoff so your team knows what to publish, when, and why.",
    deliverables: ["Launch schedule and campaign rollout", "Publishing checklist and approved assets", "Link tracking plan for traffic goals"],
  },
];

const reachSignals = [
  {
    goal: "Reach new people",
    measure: "Non-follower reach, where available",
    response: "Test the opening shot, headline and cover on comparable posts to see which earns more attention.",
  },
  {
    goal: "Hold attention",
    measure: "Average watch time and completion rate",
    response: "Review where viewers drop off. Bring the payoff forward or trim the setup in the next edit.",
  },
  {
    goal: "Get shared or saved",
    measure: "Shares and saves relative to reach",
    response: "Turn subjects people return to into repeatable formats, such as a checklist, demo or short series.",
  },
  {
    goal: "Drive a next step",
    measure: "Link clicks and visits from tagged links",
    response: "Give each post one clear action and use tagged links to see which platforms send visitors to the destination.",
  },
];

const questions = [
  ["Which platforms should we focus on?", "We start with the channels your audience already uses and where your team can publish consistently. A product demo, a founder story and a hiring campaign may each need a different mix."],
  ["Can you work with our existing footage and brand assets?", "Yes. We review what you have, flag any gaps, and plan the cuts, graphics or new material needed for each format."],
  ["Can you help with one launch or an ongoing series?", "Yes. A launch can have a defined set of assets and a release calendar. An ongoing series adds a publishing cadence and regular reviews so the next batch reflects what people responded to."],
  ["Do you publish the posts or hand them over?", "We agree on publishing responsibilities in the brief. If your team publishes, we hand over approved files, captions, and a schedule. We can scope scheduling, moderation, or paid promotion separately if you need them."],
] as const;

export function ContentServices() {
  return (
    <section className="studio-section cc-section cc-services" aria-labelledby="cc-services-title">
      <div className="studio-frame">
        <div className="studio-section-intro cc-intro">
          <h2 id="cc-services-title">What we make.<br />What you get.</h2>
          <p>We plan the campaign, make the posts and prepare the rollout. Your team gets a clear brief and assets ready to publish.</p>
        </div>
        <div className="cc-service-grid">
          {services.map(({ title, Icon, summary, deliverables }, index) => (
            <Reveal key={title} className="cc-service" delay={index * .07}>
              <Icon size={22} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{summary}</p>
              <ul>{deliverables.map(item => <li key={item}>{item}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContentReach() {
  return (
    <section className="studio-section cc-section cc-reach" aria-labelledby="cc-reach-title">
      <div className="studio-frame">
        <div className="studio-section-intro cc-intro">
          <h2 id="cc-reach-title">Get seen.<br />Give people a reason to stay.</h2>
          <p>We use recent posts as a baseline, agree on what to measure, and test one creative change at a time. Each review informs the next batch.</p>
        </div>
        <ul className="cc-reach-list">
          {reachSignals.map(({ goal, measure, response }) => (
            <li key={goal}>
              <h3>{goal}</h3>
              <p><strong>What we track</strong>{measure}</p>
              <p><strong>What we change</strong>{response}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContentQuestions() {
  return (
    <section className="studio-section cc-section" id="faq" aria-labelledby="cc-questions-title">
      <div className="studio-frame cc-questions-grid">
        <h2 id="cc-questions-title">Before we start.</h2>
        <div className="cc-questions">
          {questions.map(([question, answer]) => (
            <details key={question} name="cc-questions">
              <summary>{question}<Plus size={19} className="studio-plus" aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}


const campaignJourney = [
  {
    platform: "instagram",
    format: "Instagram Reel",
    title: "Get discovered.",
    copy: "Show a cramped hallway before and after adding the bench. Open the seat to reveal where the shoes and bags went.",
  },
  {
    platform: "youtube",
    format: "YouTube film",
    title: "Make it worth following.",
    copy: "Take viewers into the workshop. Show how the bench is built, what fits inside and how much room the lid needs to open.",
  },
  {
    platform: "pinterest",
    format: "Pinterest shopping guide",
    title: "Make it easy to buy.",
    copy: "Create a saveable entryway guide with the bench dimensions and styling ideas. Link the Pin to the product page for finishes, pricing and delivery.",
  },
] as const satisfies readonly { platform: Post["id"]; format: string; title: string; copy: string }[];

export function ContentCampaignJourney() {
  return (
    <section className="studio-section cc-section cc-campaign-journey" aria-labelledby="cc-campaign-journey-title">
      <div className="studio-frame">
        <div className="studio-section-intro cc-intro">
          <h2 id="cc-campaign-journey-title">From first glance<br />to checkout.</h2>
          <p>Say a furniture maker is launching a storage bench for small homes. We’d show the problem it solves, answer shoppers’ questions, then give them a clear path to buy.</p>
        </div>
        <ol className="cc-campaign-journey-steps">
          {campaignJourney.map(({ platform, format, title, copy }, index) => (
            <li key={platform}>
              <Reveal delay={index * .07}>
                <p className="cc-campaign-format"><PlatformLogo id={platform} />{format}</p>
                <h3>{title}</h3>
                <p>{copy}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

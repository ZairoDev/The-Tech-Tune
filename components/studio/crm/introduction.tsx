import { ArrowUpRight, Check, ChevronDown, FileText, Globe, Phone, Plus, Search } from "lucide-react";
import Image from "next/image";
import { Asterisk } from "./shapes";
import { Reveal } from "../interactions";

const bars = [32, 44, 38, 56, 48, 70, 86];

function CardHead({ title }: { title: string }) {
  return (
    <header className="crm-net-head">
      <h3>{title}</h3>
      <ArrowUpRight size={18} aria-hidden="true" />
    </header>
  );
}

export function CRMIntroduction() {
  return (
    <section id="what" className="studio-section" aria-labelledby="crm-what-title">
      <div className="studio-frame">
        <div className="crm-net-bar">
          <p className="crm-net-index">01 / The connected business</p>
          <div className="crm-net-dots" aria-hidden="true"><i /><i /><i /></div>
        </div>
        <div className="studio-section-intro crm-net-intro">
          <Reveal>
            <h2 id="crm-what-title">
              Your business has<br />many moving parts.
              <span className="crm-accent">Make them move together.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.075}>
            <p>A CRM keeps customer information, sales activity, conversations, tasks and the way work moves in one place — so your business runs as one connected system.</p>
          </Reveal>
        </div>

        <div className="crm-net">
          <div className="crm-net-photo-wrap">
            <Image
              className="crm-net-photo"
              src="/images/crm/owner-portrait.png"
              alt="A business owner, with a sample of how a CRM can sit around the work."
              fill
              sizes="(max-width: 1050px) 100vw, 70vw"
            />
          </div>
          <svg className="crm-net-wires" viewBox="0 0 1000 680" preserveAspectRatio="none" aria-hidden="true">
            <path d="M280 210C308 210 328 300 345 330" />
            <path d="M720 188C692 188 672 286 655 318" />
            <path d="M280 470C312 468 330 430 345 410" />
            <path d="M720 500C688 488 670 450 655 428" />
            <circle cx="280" cy="210" r="4.5" />
            <circle cx="720" cy="188" r="4.5" />
            <circle cx="280" cy="470" r="4.5" />
            <circle cx="720" cy="500" r="4.5" />
          </svg>
          <Asterisk className="crm-net-star" />

          <article className="crm-net-card is-rel">
            <CardHead title="Customer relationships" />
            <p>Know your customers, every step of the way.</p>
            <div className="crm-sheet" aria-hidden="true">
              <div className="crm-net-person">
                <span className="crm-net-avatar">
                  <Image src="/images/crm/owner-portrait.png" alt="" fill sizes="40px" />
                </span>
                <span>
                  <strong>Amina Shah</strong>
                  <small>Founder · Harbour & Co.</small>
                </span>
                <em>Active customer</em>
                <i className="crm-net-more" />
              </div>
              <p className="crm-net-tabs"><b>Activity</b><span>Deals</span><span>Notes</span></p>
              <ul className="crm-net-log">
                <li><Phone size={14} /><strong>Proposal sent</strong><em>Today, 10:42 AM</em></li>
                <li><Check size={14} /><strong>Discovery call completed</strong><em>Yesterday</em></li>
                <li><FileText size={14} /><strong>Customer record created</strong><em>3 days ago</em></li>
              </ul>
            </div>
          </article>

          <article className="crm-net-card is-leads">
            <CardHead title="Lead management" />
            <p>Capture, qualify and move leads forward automatically.</p>
            <div className="crm-sheet crm-net-enquiry" aria-hidden="true">
              <span className="crm-net-globe"><Globe size={16} /></span>
              <strong>New website enquiry</strong>
              <em>2 min ago</em>
              <small>Product demo request</small>
            </div>
            <div className="crm-net-assign" aria-hidden="true">
              <span>Assign to</span>
              <b>RM</b>
              <strong>Rohan Mehta <ChevronDown size={14} /></strong>
              <em>Assign</em>
            </div>
          </article>

          <article className="crm-net-card is-desk" aria-label="Sample CRM workspace. The figures are illustrative.">
            <header className="crm-net-chrome">
              <span className="crm-net-lights" aria-hidden="true"><i /><i /><i /></span>
              <strong>CRM Workspace</strong>
              <em>Sample</em>
              <Search size={15} aria-hidden="true" />
            </header>
            <p className="crm-net-morning">Good morning, team</p>
            <h3>Your business, in sync.</h3>
            <div className="crm-net-metrics" aria-hidden="true">
              <p className="is-contacts"><span>Contacts</span><strong>2,480</strong><em>+12%</em></p>
              <p className="is-pipeline"><span>Pipeline</span><strong>₹85,00,000</strong><em>+24%</em></p>
              <p className="is-tasks"><span>Tasks</span><strong>18 open</strong><em>−3</em></p>
              <p className="is-insights"><span>Insights</span><ArrowUpRight size={16} /></p>
            </div>
          </article>

          <article className="crm-net-card is-team">
            <CardHead title="Team collaboration" />
            <p>Keep your team aligned, from follow-ups to final delivery.</p>
            <div className="crm-net-crew" aria-hidden="true">
              <span>MI</span><span>KD</span><span>NE</span>
              <b><Plus size={14} /></b>
              <p><Check size={14} /><strong>Task completed</strong><small>Proposal review</small><em>3/3 approvals</em></p>
            </div>
          </article>

          <article className="crm-net-card is-intel">
            <CardHead title="Business intelligence" />
            <p>Turn your customer and sales data into clear, actionable insights.</p>
            <div className="crm-net-value" aria-hidden="true">
              <span>Pipeline value</span>
              <strong>₹85,00,000</strong>
              <em>+24%<small>sample month</small></em>
            </div>
            <div className="crm-net-bars" aria-hidden="true">
              {bars.map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}
            </div>
          </article>
        </div>
        <p className="studio-sr">The numbers in this picture are a sample workspace, not a client result.</p>
      </div>
    </section>
  );
}

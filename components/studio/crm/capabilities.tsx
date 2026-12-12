import { ArrowUp, ArrowUpRight, Bell, Briefcase, Check, Home, List, Plus, UserRound, Zap } from "lucide-react";
import { CrmHeading } from "./heading";

const enquiries = [
  { src: "/images/crm/caps/enquiry-website.jpg", title: "Website Enquiry", time: "2 min ago", tone: "go" },
  { src: "/images/crm/caps/enquiry-demo.jpg", title: "Demo Request", time: "5 min ago", tone: "purple" },
  { src: "/images/crm/caps/enquiry-pricing.jpg", title: "Pricing Question", time: "8 min ago", tone: "ink" },
] as const;

const owners = [
  { src: "/images/crm/caps/owner-sales.jpg", title: "Sales", role: "Owner" },
  { src: "/images/crm/caps/owner-presales.jpg", title: "Pre-Sales", role: "Owner" },
  { src: "/images/crm/caps/owner-support.jpg", title: "Support", role: "Owner" },
] as const;

const tasks = [
  { label: "Call Harbour & Co", done: true },
  { label: "Send the proposal", done: false },
  { label: "Book the visit", done: false },
] as const;

const roles = [
  { name: "Sales", marks: [true, false, false] },
  { name: "Manager", marks: [true, true, false] },
  { name: "Admin", marks: [true, true, true] },
] as const;

function FeatureSpark() {
  return (
    <svg className="crm-spark" viewBox="0 0 80 80" fill="none" aria-hidden="true">
      <path d="M40 3v74M7 18l66 44M7 62 73 16" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      <path d="M11 40h58" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}

function Portrait({ src, alt }: { src: string; alt: string }) {
  return <img src={src} alt={alt} width={80} height={80} />;
}

export function CRMCapabilities() {
  return (
    <section id="capabilities" className="studio-section" aria-labelledby="crm-cap-title">
      <div className="studio-frame">
        <CrmHeading
          id="crm-cap-title"
          title={<>Everything your<br />team needs.</>}
          accent="Nothing it doesn’t."
          copy="The pieces we can shape around how your team sells, serves and follows up."
        />
        <div className="crm-caps">
          <article className="crm-cap crm-cap-leads">
            <div className="crm-lead-copy">
              <p className="crm-cap-kicker">01 / Features</p>
              <h3>Lead capture<br />and distribution</h3>
              <p>Enquiries land in one queue and go to a person, instead of waiting in a shared inbox.</p>
            </div>
            <FeatureSpark />
            <div className="crm-route" aria-hidden="true">
              <div className="crm-route-board">
                <div className="crm-enq">
                  <header>
                    New Enquiries
                    <b>24</b>
                  </header>
                  <ul>
                    {enquiries.map((enquiry) => (
                      <li key={enquiry.title}>
                        <Portrait src={enquiry.src} alt="" />
                        <span>
                          <strong>{enquiry.title}</strong>
                          <em><i className={`crm-dot crm-dot-${enquiry.tone}`} />{enquiry.time}</em>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <svg className="crm-route-lines" viewBox="0 0 48 160" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M1 80 C 20 80, 28 26, 47 26" />
                  <path d="M1 80 C 18 80, 30 80, 47 80" />
                  <path d="M1 80 C 20 80, 28 134, 47 134" />
                </svg>
                <ul className="crm-owners">
                  {owners.map((owner) => (
                    <li key={owner.title}>
                      <Portrait src={owner.src} alt="" />
                      <span>
                        <strong>{owner.title}</strong>
                        <em>{owner.role}</em>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="crm-slip" aria-hidden="true">
              <span>
                <small>From the site</small>
                <strong>Route to an owner</strong>
              </span>
              <ArrowUpRight size={18} strokeWidth={2.4} />
            </div>
          </article>

          <article className="crm-cap crm-cap-contacts">
            <div>
              <h3>Customer and<br />contact<br />management</h3>
              <p>The people you work with, and the history beside the name.</p>
            </div>
            <ul className="crm-contact-cards" aria-hidden="true">
              <li>
                <b>AS</b>
                <span><strong>Amina Shah</strong>Harbour & Co</span>
              </li>
              <li>
                <b className="is-lilac">RM</b>
                <span><strong>Rohan Mehta</strong>Lune & Parcel</span>
              </li>
            </ul>
          </article>

          <article className="crm-cap crm-cap-pipeline">
            <div>
              <h3>Sales<br />pipeline<br />management</h3>
              <p>Each deal has a stage, an owner and a next step the team can see.</p>
            </div>
            <div className="crm-pipe" aria-hidden="true">
              <div>
                <span>New</span>
                <strong>12</strong>
                <i /><i /><i />
              </div>
              <div className="is-hot">
                <span>In Progress</span>
                <strong>8</strong>
                <i /><i /><i />
              </div>
              <div>
                <span>Won</span>
                <strong>6</strong>
                <i /><i /><i />
              </div>
            </div>
          </article>

          <article className="crm-cap crm-cap-auto">
            <div>
              <h3>Workflow<br />automation</h3>
              <p>When something happens, the CRM can assign, reply or schedule the next task.</p>
            </div>
            <div className="crm-when" aria-hidden="true">
              <span className="crm-when-bolt"><Zap size={22} strokeWidth={2.4} /></span>
              <span>
                <small>When</small>
                a form arrives
                <small>Then</small>
                assign an owner
              </span>
            </div>
          </article>

          <article className="crm-cap crm-cap-tasks">
            <div>
              <h3>Tasks and<br />reminders</h3>
              <p>Follow-ups live on the record, with a time, not on a sticky note.</p>
            </div>
            <div className="crm-task-row" aria-hidden="true">
              <ul className="crm-checks">
                {tasks.map((task) => (
                  <li key={task.label}>
                    <i className={task.done ? "is-done" : undefined}>{task.done ? <Check size={12} strokeWidth={3} /> : null}</i>
                    {task.label}
                  </li>
                ))}
              </ul>
              <div className="crm-bell">
                <Bell size={26} strokeWidth={2.2} />
                <span className="crm-ticks" />
              </div>
            </div>
          </article>

          <article className="crm-cap crm-cap-reports">
            <div>
              <h3>Reporting and analytics</h3>
              <p>Open work, stuck work and what closed, drawn from the records themselves.</p>
            </div>
            <div className="crm-stats" aria-hidden="true">
              <article className="crm-stat crm-stat-deals">
                <span>Deals this month</span>
                <strong>48 <em><ArrowUp size={14} strokeWidth={2.6} />24%</em></strong>
              </article>
              <article className="crm-stat crm-stat-win">
                <div>
                  <span>Win rate</span>
                  <strong>72% <em><ArrowUp size={14} strokeWidth={2.6} />8%</em></strong>
                </div>
                <div className="crm-bars">
                  <i style={{ height: "42%" }} />
                  <i style={{ height: "68%" }} />
                  <i style={{ height: "50%" }} />
                  <i style={{ height: "86%" }} />
                  <i style={{ height: "74%" }} />
                  <i style={{ height: "100%" }} />
                </div>
              </article>
            </div>
          </article>

          <article className="crm-cap crm-cap-roles">
            <div>
              <h3>Role-based<br />access<br />control</h3>
              <p>A salesperson, a manager and an admin don’t have to see the same things.</p>
            </div>
            <ul className="crm-role-card" aria-hidden="true">
              {roles.map((role) => (
                <li key={role.name}>
                  <UserRound size={16} strokeWidth={2.2} />
                  <span>{role.name}</span>
                  {role.marks.map((on, index) => (
                    <i key={`${role.name}-${index}`} data-on={on ? "1" : undefined} />
                  ))}
                </li>
              ))}
            </ul>
          </article>

          <article className="crm-cap crm-cap-modules">
            <div>
              <h3>Custom modules</h3>
              <p>Properties, admissions, jobs, or whatever the business actually tracks.</p>
            </div>
            <div className="crm-mod-row" aria-hidden="true">
              <article className="crm-mod crm-mod-properties">
                <Home size={26} strokeWidth={2.2} />
                <span>Properties</span>
              </article>
              <article className="crm-mod crm-mod-admissions">
                <List size={26} strokeWidth={2.2} />
                <span>Admissions</span>
              </article>
              <article className="crm-mod crm-mod-jobs">
                <Briefcase size={26} strokeWidth={2.2} />
                <span>Jobs</span>
              </article>
              <article className="crm-mod crm-mod-add">
                <Plus size={26} strokeWidth={2.2} />
                <span>Add Module</span>
              </article>
            </div>
          </article>

          <article className="crm-cap crm-cap-mobile">
            <div>
              <h3>Mobile-responsive interfaces</h3>
              <p>The same CRM on a phone, for the tasks people do away from a desk.</p>
            </div>
            <div className="crm-handset-wrap" aria-hidden="true">
              <span className="crm-ticks crm-ticks-phone" />
              <div className="crm-handset">
                <div className="crm-handset-screen">
                  <div className="crm-handset-status"><span>9:41</span><i /></div>
                  <strong>TuneDesk</strong>
                  <ul>
                    <li>
                      <i />
                      <span><b>Harbour & Co</b><small>Follow-up today</small></span>
                    </li>
                    <li>
                      <i className="is-hot" />
                      <span><b>Kim & Co</b><small>Proposal sent</small></span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

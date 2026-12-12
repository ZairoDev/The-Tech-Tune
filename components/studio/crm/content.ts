import { SITE } from "@/lib/site";

export const crmMailto = `${SITE.emailHref}?subject=${encodeURIComponent("CRM with The Tech Tune")}&body=${encodeURIComponent("Hi The Tech Tune,\n\nI'd like a CRM built around how we work.\n\nHow the team handles leads today:\n")}`;

export const pipelineStages = [
  { id: "new", label: "New" },
  { id: "assigned", label: "Assigned" },
  { id: "progress", label: "In Progress" },
  { id: "won", label: "Won" },
] as const;

export type PipelineStageId = (typeof pipelineStages)[number]["id"];

export function isPipelineStage(value: string): value is PipelineStageId {
  return pipelineStages.some((stage) => stage.id === value);
}

export type DemoLead = {
  id: string;
  company: string;
  person: string;
  note: string;
  stage: PipelineStageId;
  owner: string;
};

export const demoLeads: DemoLead[] = [
  { id: "harbour", company: "Harbour & Co", person: "Amina Shah", note: "Website form", stage: "new", owner: "Unassigned" },
  { id: "fieldnote", company: "Fieldnote Studio", person: "Leo Martins", note: "Referral", stage: "new", owner: "Unassigned" },
  { id: "northwind", company: "Northwind Atelier", person: "Priya Nair", note: "Asked for a proposal", stage: "assigned", owner: "Meera Iyer" },
  { id: "paperlane", company: "Paperlane School", person: "Sara Iqbal", note: "Campus visit requested", stage: "assigned", owner: "Kabir Das" },
  { id: "kiln", company: "Kiln & Co", person: "Jonah Adeyemi", note: "Pricing conversation", stage: "progress", owner: "Noor Elahi" },
  { id: "parcel", company: "Line & Parcel", person: "Rohan Mehta", note: "Wholesale terms agreed", stage: "won", owner: "Meera Iyer" },
];

export const sampleActivity = [
  { id: "a1", time: "09:40", text: "Meera Iyer wrote a note on Harbour & Co." },
  { id: "a2", time: "11:15", text: "Kabir Das set a visit for Paperlane School." },
  { id: "a3", time: "14:05", text: "Noor Elahi moved Kiln & Co to In Progress." },
  { id: "a4", time: "16:20", text: "Line & Parcel was marked Won." },
] as const;

export type DemoContact = {
  id: string;
  name: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  owner: string;
  channel: string;
  note: string;
};

export const demoContacts: DemoContact[] = [
  { id: "amina", name: "Amina Shah", company: "Harbour & Co", role: "Operations lead", email: "amina.shah@example.com", phone: "+91 90000 10021", owner: "Meera Iyer", channel: "Website", note: "Asked about a site visit for a 2BHK in Kakadeo." },
  { id: "leo", name: "Leo Martins", company: "Fieldnote Studio", role: "Founder", email: "leo.martins@example.com", phone: "+91 90000 10022", owner: "Unassigned", channel: "Referral", note: "Wants a brand and a site. Came by referral." },
  { id: "priya", name: "Priya Nair", company: "Northwind Atelier", role: "Buyer", email: "priya.nair@example.com", phone: "+91 90000 10023", owner: "Meera Iyer", channel: "Email", note: "Comparing two proposals." },
  { id: "sara", name: "Sara Iqbal", company: "Paperlane School", role: "Admissions", email: "sara.iqbal@example.com", phone: "+91 90000 10024", owner: "Kabir Das", channel: "Website", note: "Needs a counselling slot for Class 6." },
  { id: "jonah", name: "Jonah Adeyemi", company: "Kiln & Co", role: "Director", email: "jonah.adeyemi@example.com", phone: "+91 90000 10025", owner: "Noor Elahi", channel: "WhatsApp", note: "Asked what a first release can include." },
  { id: "rohan", name: "Rohan Mehta", company: "Line & Parcel", role: "Wholesale", email: "rohan.mehta@example.com", phone: "+91 90000 10026", owner: "Meera Iyer", channel: "Website", note: "Repeat order after the first shipment." },
];

export const deskRules = [
  { id: "form", when: "A website form is submitted", then: "Create a lead in New" },
  { id: "owner", when: "The lead has no owner", then: "Assign the person on duty" },
  { id: "reply", when: "An owner is set", then: "Send a short acknowledgement" },
  { id: "wait", when: "Two days pass with no reply", then: "Add a follow-up task" },
] as const;

export const reportFunnel = [
  { label: "Enquiries", value: 40 },
  { label: "Qualified", value: 18 },
  { label: "Proposals", value: 7 },
  { label: "Won", value: 4 },
] as const;

export const reportSources = [
  { label: "Website", value: 22 },
  { label: "Referral", value: 11 },
  { label: "WhatsApp", value: 7 },
] as const;

export const flowSteps = [
  { title: "Website enquiry", signal: "Form received", body: "Someone writes in from a form on your site. The message has a name, a way to reply, and what they need." },
  { title: "Lead captured", signal: "Record opened", body: "The CRM creates a lead and keeps the message on it, so the enquiry is not only sitting in an inbox." },
  { title: "Owner assigned", signal: "Owner set", body: "A rule gives the lead to one person. The team can see who is responsible for the next step." },
  { title: "Acknowledgement sent", signal: "Reply queued", body: "The enquirer gets a short reply that a person has their message. The reply is logged on the lead." },
  { title: "Follow-up scheduled", signal: "Task added", body: "A task lands with the owner, with a time, so the conversation does not depend on memory." },
  { title: "Pipeline updated", signal: "Stage moved", body: "The lead sits in the right stage. The team can see it without asking someone to update a sheet." },
] as const;

export const industries = [
  {
    id: "property",
    label: "Real estate",
    tone: "purple",
    mark: "Visit",
    detail: "A buyer asks about a home. The CRM keeps the property, the people interested, the visit and the person who owns the next step.",
    uses: ["Assign a site visit to one agent", "Keep every enquiry on the property", "See which follow-ups have no date"],
    stages: ["Enquiry", "Visit", "Negotiation", "Booked"],
    records: [
      { name: "2BHK, Kakadeo", stage: "Visit", owner: "Meera Iyer" },
      { name: "Corner plot", stage: "Enquiry", owner: "Unassigned" },
    ],
  },
  {
    id: "education",
    label: "Education",
    tone: "lime",
    mark: "Class",
    detail: "An admissions enquiry should not live in one counsellor’s inbox. Notes, visits and the application stage stay on the student.",
    uses: ["Assign a counsellor", "Track the application checklist", "Remind the team about a campus visit"],
    stages: ["Enquiry", "Counselling", "Application", "Enrolled"],
    records: [
      { name: "Class 6, Paperlane", stage: "Counselling", owner: "Kabir Das" },
      { name: "Weekend batch", stage: "Enquiry", owner: "Unassigned" },
    ],
  },
  {
    id: "commerce",
    label: "eCommerce and retail",
    tone: "coral",
    mark: "Order",
    detail: "Wholesale accounts, repeat orders and after-sales care can sit with the customer, beside the shop rather than inside a spreadsheet.",
    uses: ["Give each account an owner", "See the last order beside the note", "Keep a care request on the same record"],
    stages: ["Account", "First order", "Repeat", "Care"],
    records: [
      { name: "Line & Parcel", stage: "First order", owner: "Meera Iyer" },
      { name: "Returned parcel", stage: "Care", owner: "Kabir Das" },
    ],
  },
  {
    id: "agencies",
    label: "Agencies",
    tone: "lilac",
    mark: "Brief",
    detail: "A brief, a proposal and a retainer are one client relationship. The desk shows who is writing, who is waiting and what is next.",
    uses: ["Move a proposal through review", "Hand a won brief to the project team", "See retainers that need a renewal note"],
    stages: ["Brief", "Proposal", "Active", "Retainer"],
    records: [
      { name: "Fieldnote rebrand", stage: "Proposal", owner: "Noor Elahi" },
      { name: "Kiln campaign", stage: "Active", owner: "Kabir Das" },
    ],
  },
  {
    id: "services",
    label: "Service businesses",
    tone: "sand",
    mark: "Job",
    detail: "A request comes in, someone is scheduled, the visit happens, and the history stays for the next time they call.",
    uses: ["Assign the job to one person", "Keep visit notes on the customer", "See repeat work without a new sheet"],
    stages: ["Request", "Scheduled", "On site", "Complete"],
    records: [
      { name: "Annual service", stage: "Scheduled", owner: "Kabir Das" },
      { name: "Emergency call", stage: "Request", owner: "Unassigned" },
    ],
  },
  {
    id: "b2b",
    label: "B2B sales",
    tone: "paper",
    mark: "Deal",
    detail: "Longer sales have more than one person on the buyer side, and a next step that is easy to lose. The CRM holds the account, the contacts and the stage.",
    uses: ["Keep several contacts on one account", "Track the proposal", "Review the pipeline without a private sheet"],
    stages: ["Lead", "Discovery", "Proposal", "Won"],
    records: [
      { name: "Northwind supply", stage: "Discovery", owner: "Meera Iyer" },
      { name: "Harbour renewal", stage: "Proposal", owner: "Noor Elahi" },
    ],
  },
  {
    id: "hr",
    label: "HR",
    tone: "lilac",
    mark: "Role",
    detail: "A role opens, people apply, and the hire stays with one owner. Interviews, notes and the offer live on the same record.",
    uses: ["Assign each role to one person", "Keep interviews on the candidate", "See offers that still need a date"],
    stages: ["Role", "Interview", "Offer", "Hired"],
    records: [
      { name: "Product lead", stage: "Interview", owner: "Meera Iyer" },
      { name: "Designer", stage: "Offer", owner: "Noor Elahi" },
    ],
  },
] as const;

export type IndustryId = (typeof industries)[number]["id"];

export const integrationCards = [
  { name: "WhatsApp Business", note: "Log the chat on the customer when the WhatsApp Business API allows it.", tone: "lime", kind: "whatsapp" },
  { name: "Email", note: "File the thread on the record through a mail provider we can connect.", tone: "purple", kind: "mail" },
  { name: "Calendars", note: "Put a follow-up on the owner’s calendar when that calendar offers a connection.", tone: "cream", kind: "calendar" },
  { name: "Payment systems", note: "Show payment status beside the customer, for a gateway that fits the business.", tone: "coral", kind: "payment" },
  { name: "Website forms", note: "An enquiry from your site can open a lead with the message attached.", tone: "paper", kind: "form" },
  { name: "Accounting platforms", note: "Share a customer or invoice reference when the accounts tool has an API or an export.", tone: "lilac", kind: "accounts" },
  { name: "External APIs", note: "Other systems can be connected one by one, after we check what each API supports.", tone: "sand", kind: "api" },
] as const;

export const comparison = [
  { general: "Workflows written for a typical sales team.", custom: "Workflows that follow the steps your team already takes." },
  { general: "A fixed set of contact fields.", custom: "Records shaped around your customers, properties, students or jobs." },
  { general: "Screens laid out for a general user.", custom: "Interfaces for the jobs your people do each day." },
  { general: "Permission settings you have to work within.", custom: "Access set by role, team or record." },
  { general: "Integrations chosen from a vendor’s list.", custom: "Connections to the tools you choose, when those tools allow it." },
  { general: "Growth tied to a vendor’s editions.", custom: "Modules added as the business changes, scoped with you." },
  { general: "Data held under the vendor’s product terms.", custom: "Where data lives, and who can export it, agreed before we build." },
  { general: "Changes that wait on a vendor roadmap.", custom: "Maintenance and improvements scoped with you after launch." },
] as const;

export const processStages = [
  { title: "Discover", tone: "discover", description: "We learn the business, the people, the process and where it breaks.", output: "A brief we can build from", mark: "discover" },
  { title: "Architect", tone: "architect", description: "We define the data, the workflows, who can see what, and which tools need to connect.", output: "A map of the data, roles and paths", mark: "architect" },
  { title: "Design", tone: "design", description: "We map the journeys, then draw the screens your team will actually use.", output: "Screens your team can react to", mark: "design" },
  { title: "Develop", tone: "develop", description: "We build the interface, the logic, the database and the integrations we scoped.", output: "A working CRM, front to back", mark: "develop" },
  { title: "Test", tone: "test", description: "We check the tasks, the permissions, the usability and how it performs.", output: "A pass against real tasks", mark: "test" },
  { title: "Launch & Grow", tone: "launch", description: "We deploy it, train the people using it, and keep improving what they find.", output: "A live system, and what we’ll improve next", mark: "launch" },
] as const;

export const faqs = [
  { q: "What is a CRM and why does my business need one?", a: "A CRM is the system that holds your customers, conversations and next steps together. It earns its place when leads, follow-ups and history are scattered across sheets, inboxes and chats, and the team cannot see who owns what." },
  { q: "What is the difference between a custom CRM and a ready-made CRM?", a: "A ready-made CRM is a product built for many businesses. You adapt your process to it. A custom CRM is software we design around your workflows, your data and your team. You trade a longer build for a system that matches how you work." },
  { q: "How much does custom CRM development cost?", a: "It depends on the workflows, the integrations and how many people will use it. We don’t publish a fixed price. After a discovery conversation we scope the work and send a quote." },
  { q: "How long does development take?", a: "A focused desk and a system with several modules, a migration and integrations take different amounts of time. We’ll estimate a range once the scope is clear. We don’t promise a delivery date before that." },
  { q: "Can you integrate my existing software?", a: "Often, when the other tool has an API or a reliable export. We’ll check what each connection can actually do while we scope the project, and we’ll say so if something isn’t possible." },
  { q: "Can you migrate existing customer data?", a: "Yes, when the current system can export it in a usable form. We map the fields, test a sample, then move the records. Messy source data needs a cleanup step, and we’ll tell you that before we start." },
  { q: "Can the CRM work on mobile devices?", a: "Yes. We design the interface for phones and tablets, and we test the tasks your team does away from a desk." },
  { q: "How will customer data be protected?", a: "We design access by role, use encrypted connections, and keep secrets off the public site. Hosting, backups and any compliance needs are agreed in the project. We don’t claim a certification we don’t hold." },
  { q: "Can different employees have different permissions?", a: "Yes. We can limit what each role can see and change. A salesperson might see their own leads, while a manager sees the team." },
  { q: "Do you provide maintenance and support?", a: "We can scope ongoing maintenance and support with the build. We’ll agree what is covered, and who handles updates, before launch." },
] as const;

export const studioLinks = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "#contact" },
] as const;

export const services = [
  { kind: "design", title: "Digital Design", description: "Brand identities and digital experiences that feel like you.", detail: "Brand identity · UI/UX · Art direction", links: [{ href: "/design", label: "Digital design" }] },
  { kind: "develop", title: "Web Development", description: "Fast, accessible websites and products that are built to last.", detail: "Websites · E-commerce · Web apps", links: [{ href: "/web", label: "Website development" }, { href: "/ecom", label: "E-commerce" }, { href: "/crm", label: "CRM" }, { href: "/rental", label: "Rental platforms" }] },
  { kind: "mobile", title: "Mobile Development", description: "Useful, thoughtful apps for the people who keep your business moving.", detail: "iOS · Android · Product design", links: [{ href: "/mobile", label: "Mobile app development" }] },
  { kind: "grow", title: "Social & Growth", description: "Give people a reason to find you, follow you and come back.", detail: "Social content · SEO · Campaign creative", links: [{ href: "/seo", label: "SEO" }, { href: "/cc", label: "Content creation" }] },
  { kind: "strategy", title: "Digital Strategy", description: "Find the right problem to solve before investing in the solution.", detail: "Research · Positioning · Roadmaps", links: [] },

] as const;

export const stages = [
  { title: "Discover", description: "We listen, ask questions and learn how your business works. Together, we define the audience, the problem and what a good outcome looks like.", output: "A brief we can build from", glyph: "strategy" },
  { title: "Design", description: "We explore ideas, give them a visual direction and prototype the important parts. You can try the experience and give feedback before we build it.", output: "A direction you can see and test", glyph: "design" },
  { title: "Develop", description: "We turn the design into a fast, accessible site or product, then test how it behaves on real devices before it goes live.", output: "A product ready to launch", glyph: "develop" },
  { title: "Grow", description: "After launch, we look at how people use the experience and decide what to improve, from content and search to the journeys that matter most.", output: "A practical plan for what comes next", glyph: "grow" },
] as const;

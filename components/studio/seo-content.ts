import cords from "@/public/images/portfolio/project-3/cords-craft-creative.webp";
import holidays from "@/public/images/portfolio/project-1/rental.png";
import page from "@/public/images/portfolio/project-2/vacationsaga.png";

export const examples = [
  {
    name: "Cords Craft", query: "leather bags for work", terms: "shop store shopping handbag accessories office tote",
    title: "Leather work bags | Cords Craft",
    snippet: "Compare leather bags for the office by size, strap length and laptop fit.",
    destination: "Show the work bags first. Put dimensions beside each bag so a shopper can check the fit before buying.",
    action: "Shop work bags",
    still: { src: cords, fit: "contain" as const, alt: "Two leather bags from the Cords Craft campaign." },
  },
  {
    name: "Vacation Saga", query: "places to stay in Crete", terms: "stays greece chania vacation resort booking hotel",
    title: "Places to stay in Crete | Vacation Saga",
    snippet: "Explore stays in Crete by neighbourhood. Choose your dates and check availability for your group.",
    destination: "Open on Crete, with dates and guest count ready to fill in. A visitor who already picked the island shouldn’t have to find it again.",
    action: "Check availability",
    still: { src: page, alt: "Vacation Saga’s destination and stay search.", position: "center top" },
  },
  {
    name: "HolidaysEra", query: "holiday homes for families", terms: "rental guests family children property rentals",
    title: "Family holiday homes | HolidaysEra",
    snippet: "Find a holiday rental with room for the whole family. Compare bedrooms, guest capacity and amenities.",
    destination: "Lead with sleeping arrangements and family amenities, then give guests a way to ask the host about the details.",
    action: "Enquire about a home",
    still: { src: holidays, alt: "HolidaysEra’s holiday rental homepage.", position: "center top" },
  },
];

export const services = [
  {
    name: "Search research", output: "A keyword map",
    detail: "We group the phrases people use by what they want to do. Each group gets a page and a clear next step.",
    sample: "“Fresh croissants near me”", note: "Send local shoppers to the bakery’s opening hours and pickup menu.",
  },
  {
    name: "Technical SEO", output: "A prioritised fix list",
    detail: "We check which pages search engines can reach, repair broken links and redirects, and test mobile load times.",
    sample: "Home → Menu → Croissants", note: "Give each pastry a permanent link instead of hiding the entire menu in a PDF.",
  },
  {
    name: "Content & links", output: "Page briefs and copy",
    detail: "We write titles, headings and answers that help customers choose. Related pages link to the next useful step.",
    sample: "Butter croissants, fresh at 8 am.", note: "Include the bake time, price and a link to reserve a batch before the morning rush.",
  },
  {
    name: "Local SEO", output: "A local listing review",
    detail: "We check your business profile, service areas and location pages against the details customers see on your site.",
    sample: "Kakao Bakery · Kanpur", note: "Keep opening hours, pickup directions and the phone number consistent across the site and map listing.",
  },
];

export const metrics = [
  { title: "Appearances", values: [1200, 1480, 1420, 1850, 2100, 2400], note: "How often did the site appear in search? We look for relevant queries where your pages are starting to show up." },
  { title: "Clicks", values: [72, 83, 96, 111, 105, 144], note: "Which results brought people to the site? We revisit titles on pages that appear often but rarely get clicks." },
  { title: "Enquiries", values: [4, 7, 5, 9, 12, 10], note: "Which visits ended in an enquiry? Here clicks rose in June while enquiries fell. We’d check the landing page and test the form on a phone." },
];

export const questions = [
  ["Can you work with my existing site?", "Yes. We start with the pages that already bring people in, check what’s holding them back and agree on changes with your team. We can make the fixes or work with your developer."],
  ["How long will SEO take?", "It depends on the site, the competition and the changes involved. We agree on a baseline first, then review which pages are being found, clicked and used over the following months."],
  ["Can you guarantee first place?", "No. We can commit to the work, show you the changes and report what happened. Search results vary by query, location and time."],
  ["What if we’re redesigning?", "We map valuable pages to their new addresses, plan redirects and test links before launch. After the move, we monitor the affected pages for lost traffic and errors."],
  ["What should I send you?", "A website address, the places you serve and one thing you want more people to do. If you’re starting from scratch, tell us what you sell and who it’s for."],
];

export const reading = [
  { href: "/seocontent", label: "SEO content" },
  { href: "/blogpost", label: "Blog posts" },
  { href: "/websitecontent", label: "Website content" },
];

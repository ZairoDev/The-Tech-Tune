import type { StudioStill } from "./shot";
import cords from "@/public/images/portfolio/project-3/cords-craft-creative.webp";
import destinations from "@/public/images/portfolio/project-2/vsp2.png";
import phone from "@/public/images/portfolio/project-2/vsmobile.png";
import saga from "@/public/images/portfolio/project-2/vacationsaga.png";

export const collage = {
  main: {
    src: cords,
    alt: "Cords Craft campaign, with the wordmark and two leather bags.",
    position: "center center",
  },
  top: {
    src: saga,
    alt: "Vacation Saga, with a coastal village and a destination headline.",
    position: "center 30%",
  },
  phone: {
    src: phone,
    alt: "Vacation Saga on a phone, with countries and a property card.",
    position: "center top",
  },
  cities: {
    src: destinations,
    alt: "Vacation Saga destination catalogue, with stays in several cities.",
    position: "center 40%",
  },
} satisfies Record<string, StudioStill>;

export const formats = [
  { href: "/websitecontent", title: "Website content", copy: "The words on the pages people actually read." },
  { href: "/productdescription", title: "Product descriptions", copy: "Catalogue copy that says what the thing is." },
  { href: "/blogpost", title: "Blog posts", copy: "A piece that answers one question and stays readable." },
  { href: "/article", title: "Articles", copy: "Longer writing, still in the brand's voice." },
] as const;

export const frames = [
  { label: "Campaign", still: collage.main, caption: "Cords Craft, the still and the wordmark together." },
  { label: "Place", still: collage.top, caption: "Vacation Saga, a destination before the paragraph." },
  { label: "Feed", still: collage.phone, caption: "The same stay, framed for a smaller screen." },
] as const;

import type { StudioStill } from "./shot";
import phone from "@/public/images/portfolio/project-2/vsmobile.png";
import shipped from "@/public/images/portfolio/project-2/vacationsaga.png";

export const shippedStill: StudioStill = {
  src: shipped,
  alt: "Vacation Saga as shipped, with the destination headline and stay search.",
  position: "center top",
};

export const phoneStill: StudioStill = {
  src: phone,
  alt: "Vacation Saga on a phone, with countries and a property in Athens.",
  position: "center top",
  fit: "cover",
};

export const chips = [
  { name: "Ink", token: "var(--studio-ink)" },
  { name: "Coral", token: "var(--studio-coral)" },
  { name: "Lime", token: "var(--studio-lime)" },
  { name: "Purple", token: "var(--studio-purple)" },
  { name: "Paper", token: "var(--studio-paper)" },
] as const;

export const practices = [
  { title: "Brand identity", copy: "A mark, a voice and a set of rules the rest of the work can use." },
  { title: "UI and UX", copy: "Screens you can try before they are built, with the people who will use them in mind." },
  { title: "Art direction", copy: "Type, photography and layout that belong to the same piece of work." },
] as const;

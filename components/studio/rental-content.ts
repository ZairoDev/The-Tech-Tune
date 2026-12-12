import type { StudioStill } from "./shot";
import holidays from "@/public/images/portfolio/project-1/rental.png";
import catalogue from "@/public/images/portfolio/project-2/vsp2.png";
import search from "@/public/images/portfolio/project-2/vacationsaga.png";

export type StayListing = {
  id: string;
  name: string;
  place: string;
  note: string;
  match: readonly string[];
  still: StudioStill;
};

export const heroStill: StudioStill = {
  src: search,
  alt: "Vacation Saga, with a coastal village and a search for a stay.",
  position: "68% 46%",
};

export const places = ["Anywhere", "Athens", "Chania", "Thessaloniki", "Milan", "Rome"] as const;

export const listings: readonly StayListing[] = [
  {
    id: "search",
    name: "Vacation Saga",
    place: "The search",
    note: "A destination headline, then dates and a way to look.",
    match: ["Anywhere", "Athens", "Chania"],
    still: {
      src: search,
      alt: "Vacation Saga website, with the destination headline and stay search.",
      position: "16% 34%",
    },
  },
  {
    id: "cities",
    name: "The catalogue",
    place: "Athens to Rome",
    note: "Stays in Athens, Chania, Thessaloniki, Milan and Rome.",
    match: ["Anywhere", "Athens", "Chania", "Thessaloniki", "Milan", "Rome"],
    still: {
      src: catalogue,
      alt: "Vacation Saga destinations, with stays across several cities.",
      position: "center 38%",
    },
  },
  {
    id: "holidays",
    name: "HolidaysEra",
    place: "Location, dates, guests",
    note: "A rental homepage that starts with the search a guest already has.",
    match: ["Anywhere"],
    still: {
      src: holidays,
      alt: "HolidaysEra rental homepage with a search for location, dates and guests.",
      position: "center top",
    },
  },
];

export const stayRows = [
  { title: "Listings first", note: "Photos, amenities and the price sit ahead of a story about the company." },
  { title: "Availability in the open", note: "Dates and the next step are on the page, not buried under it." },
  { title: "An enquiry with a stay attached", note: "The ask names the listing. It does not land in a general inbox." },
  { title: "A desk for the team", note: "Listing updates and enquiries live where the day already happens." },
  { title: "Search the way guests search", note: "Place, date and party, which is how people look." },
] as const;

export const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export const sampleMonth = { year: 2026, month: 11, label: "December 2026" } as const;

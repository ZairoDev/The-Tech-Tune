import type { StudioStill } from "./shot";
import cords from "@/public/images/portfolio/project-3/cords-craft-creative.webp";
import holidays from "@/public/images/portfolio/project-1/rental.png";
import page from "@/public/images/portfolio/project-2/vacationsaga.png";

export type SearchResult = {
  id: string;
  title: string;
  kind: string;
  snippet: string;
  terms: string;
  still: StudioStill;
};

export const results: readonly SearchResult[] = [
  {
    id: "saga",
    title: "Vacation Saga",
    kind: "Shipped work",
    snippet: "A digital experience for discovering and booking exceptional stays.",
    terms: "stay stays booking holiday vacation greece athens chania destination",
    still: {
      src: page,
      alt: "Vacation Saga homepage, with a destination headline and a stay search.",
      position: "center top",
    },
  },
  {
    id: "holidays",
    title: "HolidaysEra",
    kind: "Shipped work",
    snippet: "A rental homepage with a search for location, dates and guests.",
    terms: "rental holiday home location dates guests property",
    still: {
      src: holidays,
      alt: "HolidaysEra search for a holiday home, with location, dates and guests.",
      position: "center top",
    },
  },
  {
    id: "cords",
    title: "Cords Craft",
    kind: "Shipped work",
    snippet: "A distinctive digital storefront for a modern accessories brand.",
    terms: "shop store storefront bags leather accessories product",
    still: {
      src: cords,
      alt: "Cords Craft campaign, with the wordmark and two leather bags.",
      position: "center center",
    },
  },
];

export const passages = [
  { verb: "Map", copy: "The queries people already type, including the local ones." },
  { verb: "Write", copy: "A page that answers one of them, and still reads out loud." },
  { verb: "Ship", copy: "Titles, headings, links and metadata a search system can follow." },
  { verb: "Watch", copy: "What the pages are doing, and what to fix next. No rank is promised here." },
] as const;

export const reportRows = [
  { title: "Titles people click", note: "The snippet says what the page is, in words a searcher already used." },
  { title: "A structure search can follow", note: "Pages, headings and links line up, so nothing important is buried." },
  { title: "Writing for the question", note: "Copy that answers one query, and still sounds like the brand." },
  { title: "The technical basics", note: "Speed, metadata and a site that loads as cleanly as it reads." },
  { title: "Local, when the search is local", note: "The listing and the place sit where nearby searches look." },
  { title: "Work that outlasts a campaign", note: "The page keeps earning visits after the ads stop." },
] as const;

export const reading = [
  { href: "/seocontent", label: "SEO content" },
  { href: "/blogpost", label: "Blog posts" },
  { href: "/websitecontent", label: "Website content" },
] as const;

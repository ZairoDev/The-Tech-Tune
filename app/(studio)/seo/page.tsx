import type { Metadata } from "next";
import SeoPage from "@/components/studio/seo";
import "./seo.css";

const title = "SEO services in Kanpur — The Tech Tune";
const description = "Help customers find your business with technical SEO, local search and content. Explore The Tech Tune’s search examples and request a site review.";
const images = [{ url: "/images/seo/portrait.webp", width: 1254, height: 1254, alt: "Looking through a magnifying glass" }];

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/seo" },
  openGraph: { type: "website", url: "/seo", siteName: "The Tech Tune", title, description, images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function Page() {
  return <SeoPage />;
}

import type { Metadata } from "next";
import SeoPage from "@/components/studio/seo";
import "./seo.css";

const description = "Structure, titles and writing so the right people find a site after a campaign ends. By The Tech Tune.";

export const metadata: Metadata = {
  title: "SEO — The Tech Tune",
  description,
  alternates: { canonical: "/seo" },
  openGraph: {
    type: "website",
    url: "/seo",
    siteName: "The Tech Tune",
    title: "Be there when they search.",
    description,
  },
  twitter: { card: "summary_large_image", title: "Be there when they search.", description },
};

export default function Page() {
  return <SeoPage />;
}

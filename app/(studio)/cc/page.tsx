import type { Metadata } from "next";
import ContentCreationPage from "@/components/studio/content-creation";
import "./cc.css";

const description = "Copy, articles and product narratives in the brand's voice, written for the page they live on. By The Tech Tune.";

export const metadata: Metadata = {
  title: "Content creation — The Tech Tune",
  description,
  alternates: { canonical: "/cc" },
  openGraph: {
    type: "website",
    url: "/cc",
    siteName: "The Tech Tune",
    title: "Say it so they stay.",
    description,
  },
  twitter: { card: "summary_large_image", title: "Say it so they stay.", description },
};

export default function Page() {
  return <ContentCreationPage />;
}

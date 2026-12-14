import type { Metadata } from "next";
import ContentCreationPage from "@/components/studio/content-creation";
import "./cc.css";

const description = "Original campaign ideas, production and publishing assets for YouTube, Instagram, LinkedIn, X, TikTok, Facebook and Pinterest.";

export const metadata: Metadata = {
  title: "Content creation — The Tech Tune",
  description,
  alternates: { canonical: "/cc" },
  openGraph: {
    type: "website",
    url: "/cc",
    siteName: "The Tech Tune",
    title: "Different feeds. Different ideas.",
    description,
    images: ["/images/cc/collage-4k.webp"],
  },
  twitter: { card: "summary_large_image", title: "Different feeds. Different ideas.", description },
};

export default function Page() {
  return <ContentCreationPage />;
}

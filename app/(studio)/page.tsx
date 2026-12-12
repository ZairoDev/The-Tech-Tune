import type { Metadata } from "next";
import StudioHome from "@/components/studio/home";
import { StudioMotion } from "@/components/studio/interactions";

const description = "The Tech Tune is a creative digital studio in Kanpur. We design brands and digital products, build websites, and help ambitious businesses grow.";

export const metadata: Metadata = {
  title: "The Tech Tune — Creative Digital Studio",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "The Tech Tune",
    title: "The Tech Tune — We make digital click.",
    description,
  },
  twitter: { card: "summary_large_image", title: "The Tech Tune — We make digital click.", description },
};

export default function HomePage() {
  return <StudioMotion><StudioHome /></StudioMotion>;
}

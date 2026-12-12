import type { Metadata } from "next";
import RentalPage from "@/components/studio/rental";
import "./rental.css";

const description = "Rental sites where the listing, the dates and the enquiry share one view. Designed and built by The Tech Tune.";

export const metadata: Metadata = {
  title: "Rental platforms — The Tech Tune",
  description,
  alternates: { canonical: "/rental" },
  openGraph: {
    type: "website",
    url: "/rental",
    siteName: "The Tech Tune",
    title: "A place to stay. A page that asks.",
    description,
  },
  twitter: { card: "summary_large_image", title: "A place to stay. A page that asks.", description },
};

export default function Page() {
  return <RentalPage />;
}

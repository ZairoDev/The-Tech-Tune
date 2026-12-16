import type { Metadata } from "next";
import MobileDevelopmentPage from "@/components/studio/mobile/page-content";
import "./mobile.css";

const title = "iOS & Android App Development | The Tech Tune";
const description = "Plan, design and build iOS and Android apps around your customers and business. The Tech Tune creates useful mobile products from first idea to launch.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/mobile" },
  openGraph: { type: "website", url: "/mobile", siteName: "The Tech Tune", title, description },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return <MobileDevelopmentPage />;
}

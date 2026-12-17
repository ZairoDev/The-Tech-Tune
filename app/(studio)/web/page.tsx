import type { Metadata } from "next";
import WebDevelopmentPage from "@/components/studio/web/page-content";
import "./web.css";

const title = "Website Development | The Tech Tune";
const description =
  "Custom website development designed and engineered around your business — fast on real phones, accessible, easy to update and built to last.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/web" },
  openGraph: {
    type: "website",
    url: "/web",
    siteName: "The Tech Tune",
    title,
    description,
  },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return <WebDevelopmentPage />;
}

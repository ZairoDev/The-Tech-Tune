import type { Metadata } from "next";
import CrmPage from "@/components/studio/crm/page-content";
import "./crm.css";

const title = "Custom CRM Development & Design | The Tech Tune";
const description = "The Tech Tune designs and develops custom CRM systems for lead management, customer relationships, sales automation, reporting and connected business workflows.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/crm" },
  openGraph: {
    type: "website",
    url: "/crm",
    siteName: "The Tech Tune",
    title,
    description,
  },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return <CrmPage />;
}

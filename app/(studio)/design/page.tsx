import type { Metadata } from "next";
import DesignPage from "@/components/studio/design";
import "./design.css";

const description = "Brand identity, interface design and art direction, from a wire you can try to a screen you can ship. By The Tech Tune.";

export const metadata: Metadata = {
  title: "Digital design — The Tech Tune",
  description,
  alternates: { canonical: "/design" },
  openGraph: {
    type: "website",
    url: "/design",
    siteName: "The Tech Tune",
    title: "Sketch it. Then ship it.",
    description,
  },
  twitter: { card: "summary_large_image", title: "Sketch it. Then ship it.", description },
};

export default function Page() {
  return <DesignPage />;
}

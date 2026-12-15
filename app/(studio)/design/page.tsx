import type { Metadata } from "next";
import DesignPage from "@/components/studio/design";
import "./design.css";
import "./canvas.css";
import "./comparison.css";
import "./responsive.css";

const description =
  "Brand identity, interface design and art direction, from first sketches to interactive prototypes and launch-ready assets. By The Tech Tune.";

export const metadata: Metadata = {
  title: "Digital design — The Tech Tune",
  description,
  alternates: { canonical: "/design" },
  openGraph: {
    type: "website",
    url: "/design",
    siteName: "The Tech Tune",
    title: "Design people remember.",
    description,
  },
  twitter: { card: "summary_large_image", title: "Design people remember.", description },
};

export default function Page() {
  return <DesignPage/>;
}

import type { Metadata } from "next";
import EcomPage from "@/components/studio/ecom/page-content";
import "./ecom.css";

const title = "Custom eCommerce Development | The Tech Tune";
const description = "We build custom eCommerce storefronts and admin dashboards together, with catalogue, checkout, inventory, payments and order management built around your business.";
const socialImage = { url: "/images/ecom/day-bag.webp", alt: "Leather handbag from the sample storefront on The Tech Tune’s eCommerce development page" };

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/ecom" },
  openGraph: {
    type: "website",
    url: "/ecom",
    siteName: "The Tech Tune",
    title,
    description,
    images: [socialImage],
  },
  twitter: { card: "summary_large_image", title, description, images: [socialImage] },
};

export default function Page() {
  return <EcomPage />;
}

"use client";

import { PhotoWheel, type WheelPhoto } from "@/components/ui/photo-wheel";

const integrations: WheelPhoto[] = [
  { src: "/images/ecom/integrations/whatsapp.svg", alt: "WhatsApp: order updates on chat." },
  { src: "/images/ecom/integrations/delhivery.svg", alt: "Delhivery: pan-India dispatch." },
  { src: "/images/ecom/integrations/shiprocket.svg", alt: "Shiprocket: courier and tracking." },
  { src: "/images/ecom/integrations/razorpay.svg", alt: "Razorpay: UPI, cards and wallets." },
  { src: "/images/ecom/integrations/stripe.svg", alt: "Stripe: global checkout." },
  { src: "/images/ecom/integrations/instamojo.svg", alt: "Instamojo: payment links." },
  { src: "/images/ecom/integrations/mailchimp.svg", alt: "Mailchimp: campaigns and lists." },
  { src: "/images/ecom/integrations/meta.svg", alt: "Meta: social catalogue connection." },
  { src: "/images/ecom/integrations/analytics.svg", alt: "Google Analytics: store performance reporting." },
];

/** Studio-themed PhotoWheel of commerce integrations for the ecom page. */
export function IntegrationsWheel() {
  return (
    <PhotoWheel items={integrations} speed={1} drift={3.2} className="shop-photo-wheel">
      <header className="shop-integrations-copy">
        <p className="studio-hero-label"><span /> Integrations</p>
        <h2 id="shop-integrations-title">
          The tools you<br />
          already use.<br />
          Wired into one<br />
          shop.
        </h2>
        
      </header>
    </PhotoWheel>
  );
}

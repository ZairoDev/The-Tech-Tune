"use client";

import { ArrowDownRight, Bell, CreditCard, Package, PackageCheck, Search, ShoppingBag, Truck } from "lucide-react";
import { useReducedMotion, useScroll } from "motion/react";
import * as m from "motion/react-m";
import { useRef, useState } from "react";

const steps = [
  { label: "Discover", view: "Storefront", description: "A shopper finds the right product through search, filters or a collection.", Mark: Search },
  { label: "Add to cart", view: "Storefront", description: "They pick a variant and quantity. The bag keeps their choices ready for checkout.", Mark: ShoppingBag },
  { label: "Checkout", view: "Storefront", description: "They choose a delivery address and shipping method, and apply an eligible discount.", Mark: Package },
  { label: "Payment", view: "Storefront → Admin", description: "The payment gateway confirms the transaction. The shopper gets a receipt, and the order goes to the admin.", Mark: CreditCard },
  { label: "Order received", view: "Admin", description: "Your team sees the paid order, its stock allocation and the items they need to pack.", Mark: Bell },
  { label: "Packed & shipped", view: "Admin → Customer", description: "Your team dispatches the parcel and shares a tracking link with the customer.", Mark: Truck },
  { label: "Delivered", view: "Customer", description: "The parcel arrives. The customer can see the final status in their order history.", Mark: PackageCheck },
] as const;

export function OrderJourney() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "end 48%"] });
  const { Mark, description, label, view } = steps[active];

  return (
    <div ref={ref} className="shop-journey-demo">
      <div className="shop-journey-track" aria-hidden="true"><m.span style={{ scaleX: reduced ? 1 : scrollYProgress }} /></div>
      <ol className="shop-journey-steps" aria-label="Order journey steps">
        {steps.map(({ label, Mark }, index) => (
          <li key={label}>
            <button type="button" aria-pressed={index === active} aria-controls="shop-step-detail" onClick={() => setActive(index)}>
              <span className="shop-step-number">0{index + 1}</span><span className="shop-step-icon"><Mark aria-hidden="true" size={22} /></span><strong>{label}</strong>
            </button>
          </li>
        ))}
      </ol>
      <div id="shop-step-detail" className="shop-journey-detail" aria-live="polite">
        <div key={label} className="shop-journey-detail-inner shop-panel-in">
          <span className="shop-journey-detail-mark" aria-hidden="true"><Mark size={52} strokeWidth={1.35} /><ArrowDownRight size={22} /></span>
          <div><p>{view}</p><h3>{label}</h3></div>
          <p>{description}</p>
        </div>
      </div>
    </div>
  );
}

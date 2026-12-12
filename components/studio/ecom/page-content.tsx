import { ArrowDown, ArrowDownRight, ArrowUpRight, Boxes, ChevronRight, LayoutGrid, Package, Plus, ShoppingBag, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { WaveMark } from "../art";
import { StudioFooter } from "../chrome";
import { Reveal, StudioMotion } from "../interactions";
import { AdminStill } from "./admin-art";
import { AdminShowcase } from "./admin";
import { OrderJourney } from "./commerce-flow";
import { IntegrationsWheel } from "./integrations-wheel";
import { products } from "./demo-data";
import { DemoSessionProvider } from "./demo-session";
import { HeroArtwork, ShopHeader } from "./page-interactions";
import { StorefrontDemo } from "./storefront";
import { StorefrontStill } from "./storefront-art";

const mailto = `${SITE.emailHref}?subject=Ecommerce%20website%20with%20The%20Tech%20Tune&body=Hi%20The%20Tech%20Tune%2C%0A%0AI%E2%80%99d%20like%20you%20to%20build%20our%20shop.%0A%0AWhat%20we%20sell%3A%0A`;

const process = [
  { title: "Discover", description: "We get to know your brand, your range and how your team works today.", output: "A brief we can build from.", Mark: LayoutGrid },
  { title: "Design", description: "We design the shopping experience and map what your team needs in the admin.", output: "A storefront and admin prototype.", Mark: Sparkles },
  { title: "Develop", description: "We build both sides together, connect your tools and test the order journey.", output: "A working store and order desk.", Mark: Boxes },
  { title: "Launch", description: "We test payments, delivery and mobile buying, deploy the shop and get your team ready.", output: "A live shop your team can run.", Mark: Package },
] as const;

const faq = [
  ["Can you build a completely custom eCommerce website?", "Yes. We design the storefront and admin around what you sell and how you operate, from product options and collections to pricing and order workflows."],
  ["Will I get an admin dashboard?", "Yes. The admin gives your team a place to manage products, orders, stock, customers and discounts, with reporting and permissions scoped to your needs."],
  ["Can I manage my own products and inventory?", "Yes. You can update products, images, variants, prices and stock in the admin. We can also build low stock alerts and rules for how availability is shown."],
  ["Can customers track their orders?", "Yes. We can show order status in the customer account and share tracking information as the order ships, using the updates your delivery provider makes available."],
  ["Can you integrate payment gateways?", "Yes. We can connect a gateway that fits your market and checkout, then test the payment, confirmation and refund flows it supports."],
  ["Can you integrate shipping providers?", "Yes. We can connect shipping rates, dispatch and tracking where the provider’s APIs support them. We’ll confirm those options when we scope the project."],
  ["Will my store work on mobile?", "Yes. We design and test product browsing, checkout and the customer account across phones, tablets and desktops."],
  ["Can the platform scale as my business grows?", "We plan for more products, orders and integrations without assuming every shop needs the same setup. We discuss expected traffic, catalogue size and operating needs before choosing the architecture."],
  ["Do you provide maintenance and support?", "We can scope ongoing maintenance and support as part of your project. We’ll agree what’s covered and who handles updates before launch."],
] as const;

function SectionHeading({ id, title, copy }: { id: string; title: ReactNode; copy: string }) {
  return (
    <div className="studio-section-intro shop-intro">
      <Reveal><h2 id={id}>{title}</h2></Reveal>
      <Reveal delay={0.075}><p>{copy}</p></Reveal>
    </div>
  );
}

function Hero() {
  return (
    <>
      <section className="studio-frame shop-hero" aria-labelledby="shop-title">
        <div className="shop-hero-copy">
          <p className="studio-hero-label"><span /> eCommerce development</p>
          <h1 id="shop-title">
            <span className="shop-hero-line">We build<br className="shop-hero-break" /> your shop.</span>
            <span className="shop-hero-line shop-hero-accent">You run your business.</span>
          </h1>
          <p className="shop-hero-lead">From beautiful storefronts to powerful admin dashboards, we build complete eCommerce systems that help brands sell, manage and grow.</p>
          <div className="studio-hero-actions">
            <a className="studio-button studio-button-coral" href="#contact">Build my shop <ArrowUpRight size={20} aria-hidden="true" /></a>
            <a className="studio-text-link" href="#interface">Explore what we build <ArrowDownRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
        <HeroArtwork>
          <svg className="shop-orbits" viewBox="0 0 640 640" aria-hidden="true">
            {Array.from({ length: 10 }, (_, index) => <circle key={index} cx="320" cy="320" r={83 + index * 26} strokeDasharray={`${120 + index * 12} ${23 + index * 2}`} strokeDashoffset={index * 24} />)}
          </svg>
          <div className="shop-hero-visuals" aria-hidden="true">
            <span className="shop-art-star"><Sparkles size={42} strokeWidth={1.5} /></span>
            <span className="shop-art-package"><Package size={28} strokeWidth={1.5} /></span>
            <span className="shop-art-label studio-art-label"><i /> TWO SIDES OF ONE SHOP</span>
            <div className="shop-hero-store"><StorefrontStill priority /></div>
            <div className="shop-hero-admin"><AdminStill /></div>
            <span className="shop-art-caption">STOREFRONT + ORDER DESK · ILLUSTRATIVE DEMO</span>
          </div>
          <p className="studio-sr">The Stillform sample storefront and the admin dashboard that receives its orders.</p>
        </HeroArtwork>
      </section>
      <div className="studio-signal-strip shop-signal">
        <div className="studio-frame">
          <WaveMark /><p>One shop. Both sides.</p><span>Catalogue · Checkout · Order desk</span>
          <a href="#interface" aria-label="Explore the two sides"><ArrowDown size={20} aria-hidden="true" /></a>
        </div>
      </div>
    </>
  );
}

function TwoSides() {
  return (
    <section id="interface" className="studio-section shop-sides" aria-labelledby="shop-sides-title">
      <div className="studio-frame">
        <SectionHeading id="shop-sides-title" title={<>The two sides<br />of eCommerce.</>} copy="The shop your customers buy from and the system your team runs. Designed to work together." />
        <div className="shop-side-grid">
          <Reveal className="shop-side shop-side-store" delay={0.045}>
            <article>
              <span className="shop-index">01 / Customer-facing</span><h3>The storefront</h3>
              <p>Everything your customers see, explore and interact with.</p>
              <div className="shop-side-storefront" aria-hidden="true"><StorefrontStill /></div>
              <a className="studio-text-link" href="#storefront">Try the storefront <ArrowDownRight size={17} aria-hidden="true" /></a>
            </article>
          </Reveal>
          <Reveal className="shop-side shop-side-admin" delay={0.12}>
            <article>
              <span className="shop-index">02 / Behind the counter</span><h3>The admin panel</h3>
              <p>Everything your business needs to manage and grow.</p>
              <div className="shop-side-dashboard" aria-hidden="true"><AdminStill /><div><Boxes size={17} /> Stock alerts <span>2 products</span></div></div>
              <a className="studio-text-link" href="#admin">Open the admin demo <ArrowDownRight size={17} aria-hidden="true" /></a>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CustomBuild() {
  return (
    <section className="studio-section shop-custom" aria-labelledby="shop-custom-title">
      <div className="studio-frame">
        <SectionHeading id="shop-custom-title" title={<>Your business isn&apos;t a template.<br />Your shop shouldn&apos;t be one.</>} copy="Tell us what you sell and how you run things. We’ll shape the storefront and admin around both." />
        <div className="shop-capabilities">
          <Reveal className="shop-capability-front" delay={0.045}>
            <ShoppingBag size={36} strokeWidth={1.5} aria-hidden="true" /><h3>Made for what you sell.</h3>
            <ul><li>Custom storefront design</li><li>Product structures that fit your range</li><li>Flexible pricing and discounts</li><li>SEO and performance optimization</li></ul>
          </Reveal>
          <Reveal className="shop-capability-back" delay={0.12}>
            <Boxes size={36} strokeWidth={1.5} aria-hidden="true" /><h3>Made for how you work.</h3>
            <ul><li>Business-specific workflows</li><li>Advanced inventory management</li><li>Team roles and custom admin permissions</li><li>Secure handling of store and customer data</li><li>Architecture that can grow with the shop</li></ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="studio-section shop-process" aria-labelledby="shop-process-title">
      <div className="studio-frame">
        <SectionHeading id="shop-process-title" title={<>From your idea<br />to your online store.</>} copy="Four stages, with something concrete to work from at each one." />
        <ol className="shop-process-grid">
          {process.map(({ title, description, output, Mark }, index) => <li key={title}>
            <Reveal delay={index * 0.06}>
              <span className="shop-index">0{index + 1} <Mark size={20} aria-hidden="true" /></span>
              <h3>{title}</h3><p>{description}</p><strong><ChevronRight size={15} aria-hidden="true" />{output}</strong>
            </Reveal>
          </li>)}
        </ol>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="studio-section shop-faq" id="faq" aria-labelledby="shop-faq-title">
      <div className="studio-frame shop-faq-grid">
        <Reveal><h2 id="shop-faq-title">Good questions.<br />Straight answers.</h2><p>What to know before we build your shop.</p></Reveal>
        <div className="shop-questions">
          {faq.map(([question, answer]) => <details key={question} name="shop-questions">
            <summary>{question}<Plus size={19} className="studio-plus" aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>)}
        </div>
      </div>
    </section>
  );
}

export default function EcomPage() {
  return (
    <StudioMotion>
      <div className="shop-page" id="top">
        <a className="studio-skip" href="#main-content">Skip to content</a>
        <ShopHeader />
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <TwoSides />
          <DemoSessionProvider>
            <section id="storefront" className="studio-section shop-store-section" aria-labelledby="shop-store-title">
              <div className="studio-frame">
                <SectionHeading id="shop-store-title" title={<>Every click should<br />feel effortless.</>} copy="Try the sample storefront: find a product, save a favourite, or place a demo order and follow it into the admin." />
                <StorefrontDemo />
                <details className="shop-photo-credits"><summary>Demo photography <Plus size={14} className="studio-plus" aria-hidden="true" /></summary>
                  <p>{products.map((item) => <a key={item.id} href={item.source}>{item.photographer}</a>)} <a href="https://www.pexels.com/license/">Pexels license</a></p>
                </details>
              </div>
            </section>
            <section id="admin" className="studio-section shop-admin-section" aria-labelledby="shop-admin-title">
              <div className="studio-frame">
                <SectionHeading id="shop-admin-title" title={<>Behind every great shop<br />is a powerful system.</>} copy="A complete control centre that puts your entire business in one place. Try the views below, or find the order you placed in the demo storefront." />
                <AdminShowcase />
              </div>
            </section>
          </DemoSessionProvider>
          <section id="journey" className="studio-section shop-journey" aria-labelledby="shop-journey-title">
            <div className="studio-frame">
              <SectionHeading id="shop-journey-title" title={<>From the first click<br />to the final doorstep.</>} copy="Follow an order from the shop window to delivery. Select a step to see what happens on each side." />
              <OrderJourney />
            </div>
          </section>
          <section id="integrations" className="shop-integrations" aria-labelledby="shop-integrations-title">
            <IntegrationsWheel />
          </section>
          <CustomBuild />
          <Process />
          <Questions />
          <section id="contact" className="studio-contact studio-section" aria-labelledby="shop-close-title">
            <div className="studio-frame studio-contact-grid">
              <Reveal><h2 id="shop-close-title">Your products deserve<br />a great shop.</h2></Reveal>
              <Reveal className="studio-contact-aside" delay={0.075}>
                <p>A beautiful storefront. A powerful admin panel. One complete eCommerce solution.</p>
                <a className="studio-button studio-button-ink" href={mailto}>Let&apos;s build your shop <ArrowUpRight size={22} aria-hidden="true" /></a>
                <a className="studio-text-link" href="/productdescription">Product descriptions <ArrowUpRight size={16} aria-hidden="true" /></a>
              </Reveal>
            </div>
          </section>
        </main>
        <StudioFooter sharePath="/ecom" atHome={false} />
      </div>
    </StudioMotion>
  );
}

"use client";

import { ArrowDownRight, ArrowUpRight, Check, Heart, Minus, Plus, Search, ShoppingBag, Star } from "lucide-react";
import { useRef, useState } from "react";
import { money, offerCode, offerRate, products, recentOrders, type Product } from "./demo-data";
import { useDemoSession } from "./demo-session";
import { ShowcaseTabs } from "./showcase-tabs";
import { ProductImage } from "./storefront-art";

const shopTabs = [
  { id: "discover", label: "Discover", note: "Catalogue, search & filters" },
  { id: "explore", label: "Explore", note: "Galleries, variants & reviews" },
  { id: "purchase", label: "Purchase", note: "Cart, discounts & checkout" },
  { id: "account", label: "Account", note: "Addresses, wishlist & orders" },
] as const;
const variants = ["Classic", "Contrast"] as const;
type Variant = (typeof variants)[number];
type CartLine = { product: Product; variant: Variant; quantity: number };
const lineKey = ({ product, variant }: CartLine) => `${product.id}-${variant}`;

export function StorefrontDemo() {
  const [active, setActive] = useState<(typeof shopTabs)[number]["id"]>("discover");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [product, setProduct] = useState<Product>(products[0]);
  const [variant, setVariant] = useState<Variant>(variants[0]);
  const [detail, setDetail] = useState(false);
  const [wishlist, setWishlist] = useState<Product["id"][]>([]);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(false);
  const [couponMessage, setCouponMessage] = useState("");
  const [announcement, setAnnouncement] = useState("");
  const { order, placeOrder } = useDemoSession();
  const changeFocus = useRef<HTMLDivElement>(null);
  const shipping = 8;
  const subtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const savings = discount ? Math.round(subtotal * offerRate * 100) / 100 : 0;
  const total = subtotal ? subtotal + shipping - savings : 0;
  const items = cart.reduce((count, item) => count + item.quantity, 0);
  const results = products.filter((item) => (category === "All" || item.category === category)
    && `${item.name} ${item.category}`.toLowerCase().includes(query.trim().toLowerCase()));

  function navigate(tab: typeof active) {
    setActive(tab);
    requestAnimationFrame(() => changeFocus.current?.focus({ preventScroll: true }));
  }

  function explore(item: Product) {
    setProduct(item);
    setVariant(variants[0]);
    setDetail(false);
    navigate("explore");
  }

  function add(item: Product, style: Variant = variants[0]) {
    setCart((current) => {
      const line = current.find((entry) => entry.product.id === item.id && entry.variant === style);
      return line
        ? current.map((entry) => entry === line ? { ...entry, quantity: entry.quantity + 1 } : entry)
        : [...current, { product: item, variant: style, quantity: 1 }];
    });
    setAnnouncement(`${item.name} added to your demo bag.`);
  }

  function changeQuantity(key: string, delta: number) {
    setCart((current) => current.map((item) => lineKey(item) === key ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0));
  }

  function save() {
    const saved = wishlist.includes(product.id);
    setWishlist((current) => saved ? current.filter((id) => id !== product.id) : [...current, product.id]);
    setAnnouncement(saved ? `${product.name} removed from your wishlist.` : `${product.name} saved to your wishlist.`);
  }

  return (
    <ShowcaseTabs label="Storefront experience" options={shopTabs} active={active} onChange={setActive} className="shop-store-tabs">
      <div className="shop-live-store" data-ui="">
        <div className="shop-store-bar">
          <strong>Stillform<span>.</span></strong>
          <span className="shop-demo-label">Sample storefront</span>
          <button type="button" className="shop-demo-utility" onClick={() => navigate("purchase")} aria-label={`View demo bag, ${items} items`}><ShoppingBag size={17} /> {items}</button>
        </div>
        <div className="shop-store-body" ref={changeFocus} tabIndex={-1} aria-label={`${active} preview`}>
          {active === "discover" && (
            <>
              <div className="shop-collection-head">
                <h3>The carry edit</h3>
                <label className="shop-search"><Search size={16} aria-hidden="true" /><input value={query} onChange={(event) => setQuery(event.target.value)} type="search" aria-label="Search demo products" placeholder="Search products" /></label>
              </div>
              <div className="shop-filters" role="group" aria-label="Product category">
                {["All", "Handbags", "Travel"].map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
              </div>
              <div className="shop-product-grid">
                {results.map((item) => (
                  <article key={item.id}>
                    <ProductImage product={item} />
                    <div className="shop-product-info">
                      <button type="button" onClick={() => explore(item)}>{item.name}<span>{money(item.price)}</span></button>
                      <button type="button" className="shop-add" onClick={() => add(item)} aria-label={`Add ${item.name} to bag`}><Plus size={18} /></button>
                    </div>
                  </article>
                ))}
                {!results.length && <p>No products match. Try another name or category.</p>}
              </div>
            </>
          )}
          {active === "explore" && (
            <div className="shop-product-detail">
              <div>
                <ProductImage product={product} detail={detail} sizes="(max-width: 760px) 85vw, 42vw" />
                <div className="shop-filters" role="group" aria-label="Product gallery">
                  <button type="button" aria-pressed={!detail} onClick={() => setDetail(false)}>Full view</button>
                  <button type="button" aria-pressed={detail} onClick={() => setDetail(true)}>Detail crop</button>
                </div>
              </div>
              <div className="shop-product-description">
                <span>{product.category} / The carry edit</span>
                <h3>{product.name}</h3>
                <strong>{money(product.price)}</strong>
                <p>{product.description}</p>
                <label className="shop-variant">Finish <select value={variant} onChange={(event) => setVariant(event.target.value === "Contrast" ? "Contrast" : "Classic")}>{variants.map((item) => <option key={item}>{item}</option>)}</select></label>
                <div className="shop-demo-actions">
                  <button type="button" onClick={() => add(product, variant)} className="shop-demo-button">Add to bag <Plus size={16} /></button>
                  <button type="button" aria-label="Save to wishlist" aria-pressed={wishlist.includes(product.id)} onClick={save} className="shop-demo-utility"><Heart size={19} /></button>
                </div>
                <p className="shop-review"><Star size={15} /> <span><strong>Sample review · 5 out of 5</strong><br />“The front pocket keeps my keys easy to find.”</span></p>
              </div>
            </div>
          )}
          {active === "purchase" && (
            <div className="shop-checkout">
              <div>
                <h3>Your bag</h3>
                {cart.length ? <ul className="shop-cart-list">
                  {cart.map((item) => <li key={lineKey(item)}>
                    <ProductImage product={item.product} sizes="72px" />
                    <div><strong>{item.product.name}</strong><p>{item.variant} · {money(item.product.price)}</p>
                      <div className="shop-quantity">
                        <button type="button" aria-label={`Remove one ${item.product.name}, ${item.variant}`} onClick={() => changeQuantity(lineKey(item), -1)}><Minus size={13} /></button>
                        <span>{item.quantity}</span>
                        <button type="button" aria-label={`Add one ${item.product.name}, ${item.variant}`} onClick={() => changeQuantity(lineKey(item), 1)}><Plus size={13} /></button>
                      </div>
                    </div>
                  </li>)}
                </ul> : <p className="shop-demo-empty">Your demo bag is empty. <button type="button" onClick={() => navigate("discover")}>Browse the catalogue <ArrowDownRight size={14} /></button></p>}
              </div>
              <div className="shop-checkout-summary">
                <strong>Demo checkout</strong>
                <p>Standard shipping · Sample delivery address</p>
                <form className="shop-coupon" onSubmit={(event) => {
                  event.preventDefault();
                  const valid = coupon.trim().toUpperCase() === offerCode;
                  setDiscount(valid);
                  setCouponMessage(valid ? "10% discount applied." : `Try ${offerCode} for the demo discount.`);
                }}>
                  <label htmlFor="shop-coupon">Discount code</label>
                  <div><input id="shop-coupon" placeholder={offerCode} autoComplete="off" maxLength={24} value={coupon} onChange={(event) => setCoupon(event.target.value)} /><button type="submit">Apply</button></div>
                  <p role="status">{couponMessage}</p>
                </form>
                <dl><div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div><div><dt>Shipping</dt><dd>{money(subtotal ? shipping : 0)}</dd></div>{discount && <div><dt>Discount</dt><dd>−{money(savings)}</dd></div>}<div><dt>Total</dt><dd>{money(total)}</dd></div></dl>
                <button type="button" disabled={!cart.length || !!order} className="shop-demo-button" onClick={() => {
                  placeOrder(total);
                  setCart([]);
                  setAnnouncement("Demo order ST-1048 received. View it in the admin preview.");
                }}>Place demo order <ArrowUpRight size={16} /></button>
                {order && <a className="shop-order-link" href="#admin"><Check size={16} /> {order.id} received. See it in the admin.</a>}
                <small>No payment or personal details collected. One order per visit.</small>
              </div>
            </div>
          )}
          {active === "account" && (
            <div className="shop-account">
              <h3>Your account</h3>
              <div className="shop-account-grid">
                <article><strong>Profile & address</strong><p>Demo shopper</p><p>24 Sample Lane · Standard delivery</p></article>
                <article><strong>Order history & tracking</strong>{[...(order ? [order] : []), recentOrders[3]].map((item) => <p key={item.id}>{item.id} · {item.status} · {money(item.total)}</p>)}</article>
                <article><strong>Wishlist</strong>{wishlist.length ? products.filter((item) => wishlist.includes(item.id)).map((item) => <p key={item.id}><button type="button" onClick={() => explore(item)}>{item.name}</button></p>) : <p>Save something from a product page to see it here.</p>}</article>
              </div>
            </div>
          )}
        </div>
        <div className="shop-demo-announcement" role="status">{announcement}</div>
      </div>
    </ShowcaseTabs>
  );
}

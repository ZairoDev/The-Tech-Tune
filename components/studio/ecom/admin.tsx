"use client";

import { AlertCircle, ArrowUpRight, BarChart3, Boxes, CreditCard, Grid2X2, LayoutDashboard, Package, Plus, Settings, ShoppingBag, Tag, Users } from "lucide-react";
import { useInView } from "motion/react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { SalesChart } from "./admin-art";
import { getSales, money, offerCode, products, recentOrders, type Order, type Product } from "./demo-data";
import { useDemoSession } from "./demo-session";
import { ShowcaseTabs } from "./showcase-tabs";
import { ProductImage } from "./storefront-art";

const views = [
  { id: "overview", label: "Overview", Mark: LayoutDashboard },
  { id: "products", label: "Products", Mark: ShoppingBag },
  { id: "categories", label: "Categories", Mark: Grid2X2 },
  { id: "orders", label: "Orders", Mark: Package },
  { id: "customers", label: "Customers", Mark: Users },
  { id: "inventory", label: "Inventory", Mark: Boxes },
  { id: "discounts", label: "Discounts", Mark: Tag },
  { id: "payments", label: "Payments", Mark: CreditCard },
  { id: "analytics", label: "Analytics", Mark: BarChart3 },
  { id: "settings", label: "Settings", Mark: Settings },
] as const;
type AdminView = (typeof views)[number]["id"];
const adminTabs = views.map(({ id, label, Mark }) => ({ id, label, icon: <Mark size={17} aria-hidden="true" /> }));

type CatalogProduct = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: Product["image"] | null;
  alt: string;
};

const starterCatalog: CatalogProduct[] = products.map((item) => ({
  id: item.id,
  name: item.name,
  category: item.category,
  price: item.price,
  stock: item.stock,
  image: item.image,
  alt: item.alt,
}));
const starterCategories = [...new Set(starterCatalog.map((item) => item.category))];

function Counter({ value, currency = false }: { value: number; currency?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const animated = useRef(false);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    const node = ref.current;
    if (!node || animated.current || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      animated.current = true;
      observer.disconnect();
      const start = performance.now();
      function tick(now: number) {
        const progress = Math.min(1, (now - start) / 625);
        setShown(value * (1 - (1 - progress) ** 3));
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    observer.observe(node);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  // Keep the underlying value available immediately; only the visual entrance counts up.
  return <><span className="studio-sr">{currency ? money(value) : value}</span><span ref={ref} aria-hidden="true">{currency ? money(shown) : Math.round(shown)}</span></>;
}

function AdminTable({ label, columns, rows }: { label: string; columns: readonly string[]; rows: ReactNode[][] }) {
  return (
    <div className="shop-table-wrap" role="region" aria-label={`${label} table`} tabIndex={0}>
      <table className="shop-admin-table">
        <caption className="studio-sr">{label}</caption>
        <thead><tr>{columns.map((column) => <th scope="col" key={column}>{column}</th>)}</tr></thead>
        <tbody>{rows.map((row, index) => <tr key={index}>{row.map((cell, cellIndex) => cellIndex === 0
          ? <th scope="row" key={cellIndex}>{cell}</th> : <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function ProductThumb({ item }: { item: CatalogProduct }) {
  const source = products.find((product) => product.id === item.id);
  if (source) return <ProductImage product={source} sizes="42px" />;
  const initials = item.name.split(" ").filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
  return <span className="shop-admin-mark" aria-hidden="true">{initials || "New"}</span>;
}

function ProductComposer({ categories, onSave, onCancel }: {
  categories: readonly string[];
  onSave: (product: { name: string; category: string; price: number }) => void;
  onCancel: () => void;
}) {
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState(categories[0] ?? "");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => { nameRef.current?.focus(); }, []);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = name.trim();
    const amount = Number(price);
    if (!clean) {
      setError("Add a product name to save it.");
      nameRef.current?.focus();
      return;
    }
    if (!categories.includes(category)) {
      setError("Choose a category first. Add one in Categories if the list is empty.");
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      setError("Enter a price above zero.");
      return;
    }
    onSave({ name: clean, category, price: Math.round(amount * 100) / 100 });
  }

  return (
    <form className="shop-admin-form" onSubmit={save}>
      <div className="shop-admin-form-grid">
        <label className="shop-admin-field">Product name
          <input ref={nameRef} value={name} maxLength={60} autoComplete="off" onChange={(event) => setName(event.target.value)} />
        </label>
        <label className="shop-admin-field">Category
          <select value={category} onChange={(event) => setCategory(event.target.value)}>
            {categories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </label>
        <label className="shop-admin-field">Price
          <input inputMode="decimal" value={price} placeholder="96" autoComplete="off" onChange={(event) => setPrice(event.target.value)} />
        </label>
      </div>
      {error && <p className="shop-admin-form-error" role="alert">{error}</p>}
      <div className="shop-admin-form-actions">
        <button className="shop-demo-button" type="submit">Save product</button>
        <button className="shop-admin-link" type="button" onClick={onCancel}>Cancel</button>
        <p>Saved in this demo, with 12 units in stock.</p>
      </div>
    </form>
  );
}

function CategoryComposer({ categories, onSave, onCancel }: {
  categories: readonly string[];
  onSave: (name: string) => void;
  onCancel: () => void;
}) {
  const nameRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  useEffect(() => { nameRef.current?.focus(); }, []);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = name.trim();
    if (!clean) {
      setError("Add a category name to save it.");
      nameRef.current?.focus();
      return;
    }
    if (categories.some((item) => item.toLowerCase() === clean.toLowerCase())) {
      setError("That category is already in the shop.");
      nameRef.current?.focus();
      return;
    }
    onSave(clean);
  }

  return (
    <form className="shop-admin-form" onSubmit={save}>
      <label className="shop-admin-field">Category name
        <input ref={nameRef} value={name} maxLength={40} autoComplete="off" onChange={(event) => setName(event.target.value)} />
      </label>
      {error && <p className="shop-admin-form-error" role="alert">{error}</p>}
      <div className="shop-admin-form-actions">
        <button className="shop-demo-button" type="submit">Save category</button>
        <button className="shop-admin-link" type="button" onClick={onCancel}>Cancel</button>
        <p>It shows up here, and in Add product.</p>
      </div>
    </form>
  );
}

function OrdersTable({ orders }: { orders: readonly Order[] }) {
  return <AdminTable label="Recent orders" columns={["Order", "Customer", "Status", "Total"]} rows={orders.map((order) => [
    order.id, order.customer, <span key="status" className={`shop-status shop-status-${order.status.toLowerCase()}`}>{order.status}</span>, money(order.total),
  ])} />;
}

function AdminViewContent({ active, order, select, catalog, categories }: {
  active: AdminView;
  order: Order | null;
  select: (view: AdminView) => void;
  catalog: readonly CatalogProduct[];
  categories: readonly string[];
}) {
  const orders = order ? [order, ...recentOrders] : recentOrders;
  const sales = getSales(order);
  const revenue = sales.reduce((sum, day) => sum + day.revenue, 0);
  const orderCount = sales.reduce((sum, day) => sum + day.orders, 0);
  const customerCount = sales.reduce((sum, day) => sum + day.customers, 0);
  const lowStock = catalog.filter(({ stock }) => stock <= 3);

  if (active === "overview" || active === "analytics") return (
    <>
      <dl className="shop-kpis">
        <div><dt>Revenue</dt><dd><Counter key={revenue} value={revenue} currency /></dd></div>
        <div><dt>Orders</dt><dd><Counter key={orderCount} value={orderCount} /></dd></div>
        <div><dt>Customers</dt><dd><Counter key={customerCount} value={customerCount} /></dd></div>
      </dl>
      <div className="shop-admin-widgets">
        <section className="shop-admin-widget"><h4>Sales by day <small>May 12–18</small></h4><SalesChart data={sales} /></section>
        <section className="shop-admin-widget shop-inventory-alert">
          <h4><AlertCircle size={17} /> Inventory alerts</h4>
          <ul>{lowStock.map((item) => <li key={item.id}><span>{item.name}</span><strong>{item.stock} left</strong></li>)}</ul>
          <button type="button" className="shop-admin-link" onClick={() => select("inventory")}>Review stock <ArrowUpRight size={15} /></button>
        </section>
      </div>
      {active === "overview"
        ? <section className="shop-admin-widget"><h4>Recent orders <button type="button" className="shop-admin-link" onClick={() => select("orders")}>All sample orders <ArrowUpRight size={15} /></button></h4><OrdersTable orders={orders.slice(0, 3)} /></section>
        : <AdminTable label="Daily sales report" columns={["Date", "Orders", "Revenue"]} rows={sales.map((day) => [`May ${day.day}`, day.orders, money(day.revenue)])} />}
    </>
  );

  switch (active) {
    case "orders": return <OrdersTable orders={orders} />;
    case "products": return <AdminTable label="Products" columns={["Product", "Category", "Price"]} rows={catalog.map((item) => [
      <span key="product" className="shop-admin-product"><ProductThumb item={item} />{item.name}</span>, item.category, money(item.price),
    ])} />;
    case "categories": return <AdminTable label="Categories" columns={["Collection", "Visibility", "Products"]} rows={categories.map((category) => [
      category, "Published", catalog.filter((item) => item.category === category).length,
    ])} />;
    case "customers": return <AdminTable label="Customers" columns={["Customer", "Last order", "Total"]} rows={orders.map((item) => [item.customer, item.id, money(item.total)])} />;
    case "inventory": return <AdminTable label="Inventory" columns={["Product", "Availability", "Units"]} rows={catalog.map((item) => [
      item.name, <span key="status" className={`shop-status ${item.stock <= 3 ? "shop-status-low" : "shop-status-delivered"}`}>{item.stock <= 3 ? "Low stock" : "In stock"}</span>, item.stock,
    ])} />;
    case "discounts": return <AdminTable label="Discount codes" columns={["Code", "Scope", "Value"]} rows={[[offerCode, "Sample storefront", "10% off"]]} />;
    case "payments": return <AdminTable label="Payments" columns={["Order", "Transaction", "Total"]} rows={orders.map((item) => [item.id, "Demo · Captured", money(item.total)])} />;
    case "settings": return <AdminTable label="Store settings" columns={["Setting", "Sample configuration"]} rows={[
      ["Store name", "Stillform"], ["Currency", "USD"], ["Shipping", "Standard delivery"], ["Notifications", "Order and dispatch emails"], ["Team access", "Owner · Fulfillment"],
    ]} />;
  }
}

export function AdminShowcase() {
  const [active, setActive] = useState<AdminView>("overview");
  const [catalog, setCatalog] = useState<CatalogProduct[]>(starterCatalog);
  const [categories, setCategories] = useState<string[]>(starterCategories);
  const [composer, setComposer] = useState<"product" | "category" | null>(null);
  const [notice, setNotice] = useState("");
  const nextId = useRef(starterCatalog.length + 1);
  const app = useRef<HTMLDivElement>(null);
  const visible = useInView(app, { once: true, amount: 0.3 });
  const { order } = useDemoSession();
  const view = views.find(({ id }) => id === active) ?? views[0];
  const addingProduct = active === "products" && composer === "product";
  const addingCategory = active === "categories" && composer === "category";

  function select(next: AdminView) {
    setActive(next);
    setComposer(null);
    requestAnimationFrame(() => document.getElementById("shop-admin-view")?.focus({ preventScroll: true }));
  }

  function addProduct(product: { name: string; category: string; price: number }) {
    const id = `added-${nextId.current}`;
    nextId.current += 1;
    setCatalog((current) => [...current, { ...product, id, stock: 12, image: null, alt: "" }]);
    setComposer(null);
    setNotice(`${product.name} is in the catalogue.`);
  }

  function addCategory(name: string) {
    setCategories((current) => [...current, name]);
    setComposer(null);
    setNotice(`${name} is now a category.`);
  }

  return (
    <div className="shop-admin-app" data-ui="" ref={app} data-visible={visible}>
      <div className="shop-admin-top">
        <strong><ShoppingBag size={18} aria-hidden="true" /> Stillform <span>/ Admin</span></strong>
        <span className="shop-demo-label">Illustrative demo data</span>
      </div>
      <label className="shop-admin-select">Dashboard view
        <select value={active} onChange={(event) => {
          const option = views.find(({ id }) => id === event.target.value);
          if (option) select(option.id);
        }}>{views.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}</select>
      </label>
      <ShowcaseTabs label="Admin dashboard views" options={adminTabs} active={active} onChange={select} vertical className="shop-admin-tabs">
        <div className="shop-admin-content">
          <div className="shop-admin-heading" id="shop-admin-view" tabIndex={-1}>
            <div>
              <h3>{view.label}</h3>
              <p>{active === "overview" || active === "analytics" ? "May 12–18 · Sample trading week" : "Stillform · Sample workspace"}</p>
            </div>
            {active === "products" && <button className="shop-demo-button" type="button" aria-expanded={addingProduct} aria-controls="shop-add-product" onClick={() => { setNotice(""); setComposer(addingProduct ? null : "product"); }}><Plus size={16} aria-hidden="true" /> Add product</button>}
            {active === "categories" && <button className="shop-demo-button" type="button" aria-expanded={addingCategory} aria-controls="shop-add-category" onClick={() => { setNotice(""); setComposer(addingCategory ? null : "category"); }}><Plus size={16} aria-hidden="true" /> Add category</button>}
            {order && active === "overview" && <button className="shop-admin-link shop-new-order" type="button" onClick={() => select("orders")}>{order.id} received from the demo storefront <ArrowUpRight size={15} /></button>}
          </div>
          {notice && <p className="shop-admin-notice" role="status">{notice}</p>}
          {addingProduct && <div id="shop-add-product"><ProductComposer categories={categories} onSave={addProduct} onCancel={() => setComposer(null)} /></div>}
          {addingCategory && <div id="shop-add-category"><CategoryComposer categories={categories} onSave={addCategory} onCancel={() => setComposer(null)} /></div>}
          <AdminViewContent active={active} order={order} select={select} catalog={catalog} categories={categories} />
        </div>
      </ShowcaseTabs>
    </div>
  );
}

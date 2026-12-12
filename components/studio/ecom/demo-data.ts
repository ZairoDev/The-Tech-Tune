import dayBag from "@/public/images/ecom/day-bag.webp";
import shoulderBag from "@/public/images/ecom/shoulder-bag.webp";
import marketTote from "@/public/images/ecom/market-tote.webp";
import weekender from "@/public/images/ecom/weekender.webp";

export const products = [
  { id: "day", name: "The Day Bag", category: "Handbags", price: 128, stock: 18, image: dayBag, alt: "Tan textured leather handbag on a studio pedestal", photographer: "Muneeb Malhotra", source: "https://www.pexels.com/photo/leather-bag-on-table-23223854/", description: "Structured leather, an adjustable strap and a pocket for the things you reach for first." },
  { id: "sling", name: "The Shoulder Bag", category: "Handbags", price: 96, stock: 3, image: shoulderBag, alt: "Cream shoulder bag with contrasting brown straps", photographer: "José Martin Segura Benites", source: "https://www.pexels.com/photo/photo-of-purse-with-crocodile-pattern-leather-26954381/", description: "A textured carry with contrast straps and room for your daily essentials." },
  { id: "market", name: "The Market Tote", category: "Handbags", price: 148, stock: 2, image: marketTote, alt: "Tan leather tote with long brown straps", photographer: "Valentin Ivantsov", source: "https://www.pexels.com/photo/elegant-tan-leather-tote-bag-with-straps-36364964/", description: "An easy everyday carry with a roomy interior and straps that fit over the shoulder." },
  { id: "weekend", name: "The Travel Pouch", category: "Travel", price: 112, stock: 24, image: weekender, alt: "Warm brown leather pouch with a wide buckle", photographer: "Mohamed Hergafi", source: "https://www.pexels.com/photo/brown-leather-bag-on-brown-textile-8502482/", description: "A structured pouch for the small things you want to keep together while travelling." },
] as const;

export type Product = (typeof products)[number];
export type OrderStatus = "Paid" | "Packed" | "Shipped" | "Delivered";
export type Order = { id: string; customer: string; day: number; total: number; status: OrderStatus };

export const recentOrders: readonly Order[] = [
  { id: "ST-1047", customer: "Mira Sen", day: 18, total: 128, status: "Paid" },
  { id: "ST-1046", customer: "Ari Flores", day: 18, total: 260, status: "Packed" },
  { id: "ST-1045", customer: "Noah Reed", day: 17, total: 96, status: "Shipped" },
  { id: "ST-1044", customer: "Leena Shah", day: 16, total: 148, status: "Delivered" },
];

export const sales = [
  { day: 12, revenue: 236, orders: 2, customers: 2 },
  { day: 13, revenue: 372, orders: 3, customers: 3 },
  { day: 14, revenue: 224, orders: 2, customers: 1 },
  { day: 15, revenue: 484, orders: 4, customers: 3 },
  { day: 16, revenue: 276, orders: 2, customers: 2 },
  { day: 17, revenue: 352, orders: 3, customers: 2 },
  { day: 18, revenue: 388, orders: 2, customers: 2 },
] as const;

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const money = (amount: number) => currency.format(amount);
export const offerRate = 0.1;
export const offerCode = "STUDIO10";

export function getSales(order: Order | null = null) {
  return sales.map((day) => order?.day === day.day
    ? { ...day, revenue: day.revenue + order.total, orders: day.orders + 1, customers: day.customers + 1 }
    : day);
}

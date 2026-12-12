"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Order } from "./demo-data";

const DemoSession = createContext<{
  order: Order | null;
  placeOrder: (total: number) => void;
} | null>(null);

export function DemoSessionProvider({ children }: { children: ReactNode }) {
  const [order, setOrder] = useState<Order | null>(null);
  return (
    <DemoSession.Provider value={{
      order,
      placeOrder: (total) => setOrder({ id: "ST-1048", customer: "Demo shopper", day: 18, total, status: "Paid" }),
    }}>
      {children}
    </DemoSession.Provider>
  );
}

export function useDemoSession() {
  const session = useContext(DemoSession);
  if (!session) throw new Error("The shop demo requires a demo session.");
  return session;
}

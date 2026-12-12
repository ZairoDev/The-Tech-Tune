import { getSales, money } from "./demo-data";

export function SalesChart({ data = getSales(), compact = false }: { data?: ReturnType<typeof getSales>; compact?: boolean }) {
  const max = Math.ceil(Math.max(...data.map(({ revenue }) => revenue)) / 300) * 300;
  const ticks = [max, max * 2 / 3, max / 3, 0];
  return (
    <figure className={`shop-sales-chart${compact ? " shop-chart-compact" : ""}`}>
      {!compact && <figcaption className="studio-sr">Demo daily sales: {data.map(({ day, revenue }) => `May ${day}, ${money(revenue)}`).join("; ")}.</figcaption>}
      <div className="shop-chart-grid" aria-hidden="true">
        {!compact && <div className="shop-chart-axis">{ticks.map((tick) => <span key={tick}>${tick}</span>)}</div>}
        <div className="shop-chart-plot">
          <div className="shop-chart-lines">{ticks.map((tick) => <span key={tick} />)}</div>
          <div className="shop-chart-bars">
            {data.map(({ day, revenue }, index) => <span key={day} style={{ height: `${revenue / max * 100}%`, animationDelay: `${index * 45}ms` }} title={`May ${day}: ${money(revenue)}`} />)}
          </div>
        </div>
        {!compact && <div className="shop-chart-dates">{data.map(({ day }) => <span key={day}>{day}</span>)}</div>}
      </div>
    </figure>
  );
}

export function AdminStill() {
  const sales = getSales();
  const revenue = sales.reduce((sum, day) => sum + day.revenue, 0);
  return (
    <div className="shop-admin-still" data-ui="">
      <div><strong>Stillform / Admin</strong><small>Demo data</small></div>
      <div className="shop-admin-still-metrics">
        <span>Revenue <strong>{money(revenue)}</strong></span>
        <span>Orders <strong>{sales.reduce((sum, day) => sum + day.orders, 0)}</strong></span>
      </div>
      <SalesChart data={sales} compact />
      <div className="shop-admin-still-order"><span>ST-1047 · New order</span><strong>Paid</strong></div>
    </div>
  );
}

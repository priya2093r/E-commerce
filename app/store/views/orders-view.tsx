import { currency, productById } from "../data";
import type { Order } from "../types";
import { EmptyState, Panel } from "../components/ui";

export function OrdersView({ orders }: { orders: Order[] }) {
  return (
    <Panel title="Orders" eyebrow="Purchase history">
      {orders.length ? (
        <div className="space-y-4">
          {orders.map((order) => (
            <article className="rounded-lg border border-stone-200 bg-[#fbfaf7] p-4" key={order.id}>
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">
                    {order.date}
                  </p>
                  <h3 className="mt-1 text-xl font-black">{order.id}</h3>
                </div>
                <span className="w-fit rounded-md bg-teal-100 px-3 py-1 text-sm font-black text-teal-900">
                  {order.status}
                </span>
              </div>
              <div className="mt-4 space-y-2">
                {order.items.map((item) => {
                  const product = productById(item.productId);
                  if (!product) return null;
                  return (
                    <div className="flex justify-between text-sm font-semibold" key={item.productId}>
                      <span>
                        {product.name} x {item.quantity}
                      </span>
                      <span>{currency.format(product.price * item.quantity)}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 flex justify-between border-t border-stone-200 pt-4 font-black">
                <span>Total</span>
                <span>{currency.format(order.total)}</span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="No orders yet" text="Completed checkout orders will appear here." />
      )}
    </Panel>
  );
}

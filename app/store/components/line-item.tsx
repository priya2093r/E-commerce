/* eslint-disable @next/next/no-img-element */

import { currency } from "../data";
import type { CartLine } from "../types";

export function LineItem({
  item,
  updateQuantity,
}: {
  item: CartLine;
  updateQuantity: (productId: number, quantity: number) => void;
}) {
  return (
    <article className="grid gap-4 rounded-lg border border-stone-200 bg-[#fbfaf7] p-4 sm:grid-cols-[96px_1fr_auto] sm:items-center">
      <div
        className="product-thumb"
        style={
          {
            "--accent": item.product.accent,
            "--soft": item.product.shadow,
          } as React.CSSProperties
        }
      >
        <img alt={item.product.name} referrerPolicy="no-referrer" src={item.product.image} />
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">
          {item.product.category}
        </p>
        <h3 className="mt-1 text-lg font-black">{item.product.name}</h3>
        <p className="mt-1 text-sm font-semibold text-stone-600">
          {currency.format(item.product.price)} each
        </p>
      </div>
      <div className="flex items-center gap-2">
        <button
          className="h-10 w-10 rounded-md border border-stone-300 bg-white text-lg font-black"
          type="button"
          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
        >
          -
        </button>
        <span className="grid h-10 w-12 place-items-center rounded-md border border-stone-300 bg-white text-sm font-black">
          {item.quantity}
        </span>
        <button
          className="h-10 w-10 rounded-md border border-stone-300 bg-white text-lg font-black"
          type="button"
          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
        >
          +
        </button>
      </div>
    </article>
  );
}

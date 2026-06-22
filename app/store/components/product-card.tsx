/* eslint-disable @next/next/no-img-element */

import { currency } from "../data";
import type { Product } from "../types";

export function ProductCard({
  addToCart,
  isWished,
  product,
  toggleWishlist,
}: {
  addToCart: (productId: number) => void;
  isWished: boolean;
  product: Product;
  toggleWishlist: (productId: number) => void;
}) {
  return (
    <article className="rounded-lg border border-orange-100 bg-white p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div
        className="product-card-shot bg-stone-100"
        style={
          {
            "--accent": product.accent,
            "--soft": product.shadow,
          } as React.CSSProperties
        }
      >
        <img alt={product.name} referrerPolicy="no-referrer" src={product.image} />
        <span>{product.tag}</span>
      </div>
      <div className="mt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-stone-500">
              {product.category}
            </p>
            <h3 className="mt-1 text-lg font-black">{product.name}</h3>
          </div>
          <p className="text-lg font-black">{currency.format(product.price)}</p>
        </div>
        <p className="mt-2 min-h-12 text-sm leading-6 text-stone-600">{product.description}</p>
        <div className="mt-4 flex items-center justify-between text-sm font-bold text-stone-600">
          <span>{product.rating} rating</span>
          <span>{product.stock} in stock</span>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <button
            className="h-11 rounded-md bg-teal-700 px-3 text-sm font-black text-white transition hover:bg-teal-800"
            type="button"
            onClick={() => addToCart(product.id)}
          >
            Add to cart
          </button>
          <button
            className={`h-11 rounded-md border px-3 text-sm font-black ${
              isWished
                ? "border-rose-700 bg-rose-50 text-rose-800"
                : "border-stone-300 bg-white text-stone-700"
            }`}
            type="button"
            onClick={() => toggleWishlist(product.id)}
          >
            {isWished ? "In wishlist" : "Add to wishlist"}
          </button>
        </div>
      </div>
    </article>
  );
}

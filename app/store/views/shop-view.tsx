/* eslint-disable @next/next/no-img-element */

import { categories, currency, freeShippingAt, products } from "../data";
import type { Product, SortBy } from "../types";
import { ProductCard } from "../components/product-card";
import { EmptyState } from "../components/ui";

export function ShopView({
  addToCart,
  category,
  filteredProducts,
  maxPrice,
  minRating,
  query,
  setCategory,
  setMaxPrice,
  setMinRating,
  setQuery,
  setSortBy,
  setStockOnly,
  sortBy,
  stockOnly,
  toggleWishlist,
  wishlist,
}: {
  addToCart: (productId: number) => void;
  category: string;
  filteredProducts: Product[];
  maxPrice: number;
  minRating: number;
  query: string;
  setCategory: (category: string) => void;
  setMaxPrice: (price: number) => void;
  setMinRating: (rating: number) => void;
  setQuery: (query: string) => void;
  setSortBy: (sort: SortBy) => void;
  setStockOnly: (stockOnly: boolean) => void;
  sortBy: SortBy;
  stockOnly: boolean;
  toggleWishlist: (productId: number) => void;
  wishlist: number[];
}) {
  return (
    <div className="space-y-6">
      <section className="grid gap-6 overflow-hidden rounded-lg border border-orange-200 bg-gradient-to-br from-white via-amber-50 to-teal-50 p-5 shadow-sm md:grid-cols-[1.05fr_0.95fr] md:p-8">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-rose-700">
            Summer collection
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
            Everyday essentials with a polished retail feel.
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-stone-600">
            Discover clean wardrobe staples, useful carry pieces, home accents, and
            personal audio in one simple storefront.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className="rounded-md bg-stone-950 px-5 py-3 text-sm font-black text-white"
              href="#products"
            >
              Browse products
            </a>
            <span className="rounded-md border border-stone-300 px-5 py-3 text-sm font-black text-stone-800">
              Free shipping over {currency.format(freeShippingAt)}
            </span>
          </div>
          <div className="mt-6 grid max-w-xl grid-cols-3 gap-3 text-sm">
            {[
              ["2-day", "delivery"],
              ["30-day", "returns"],
              ["4.7/5", "avg rating"],
            ].map(([value, label]) => (
              <div className="rounded-md border border-orange-200 bg-white/80 p-3" key={label}>
                <p className="text-lg font-black text-fuchsia-700">{value}</p>
                <p className="font-bold text-stone-600">{label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="hero-photo-grid">
          <img
            alt="Colorful sneakers on a bright background"
            className="hero-photo"
            referrerPolicy="no-referrer"
            src={products[0].image}
          />
          <img
            alt="Linen shirt product photography"
            className="hero-photo"
            referrerPolicy="no-referrer"
            src={products[1].image}
          />
          <img
            alt="Ceramic bowls product photography"
            className="hero-photo"
            referrerPolicy="no-referrer"
            src={products[5].image}
          />
        </div>
      </section>

      <section className="rounded-lg border border-orange-200 bg-white p-4 shadow-sm" id="products">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
              Products
            </p>
            <h2 className="mt-1 text-2xl font-black">Shop Products</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              className="h-11 rounded-md border border-stone-300 px-3 text-sm font-semibold outline-none transition focus:border-teal-700"
              placeholder="Search products"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <select
              className="h-11 rounded-md border border-orange-200 bg-orange-50 px-3 text-sm font-bold outline-none focus:border-fuchsia-600"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortBy)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
        </div>

        <div className="mt-4 grid gap-4 rounded-lg border border-orange-100 bg-gradient-to-r from-orange-50 via-pink-50 to-cyan-50 p-4 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
          <label className="text-sm font-black text-stone-800">
            Max price: {currency.format(maxPrice)}
            <input
              className="mt-3 w-full accent-fuchsia-700"
              max="250"
              min="50"
              step="10"
              type="range"
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
            />
          </label>
          <label className="text-sm font-black text-stone-800">
            Minimum rating: {minRating.toFixed(1)}
            <input
              className="mt-3 w-full accent-teal-700"
              max="5"
              min="4"
              step="0.1"
              type="range"
              value={minRating}
              onChange={(event) => setMinRating(Number(event.target.value))}
            />
          </label>
          <label className="flex h-11 items-center gap-3 rounded-md border border-teal-200 bg-white px-3 text-sm font-black text-teal-900">
            <input
              checked={stockOnly}
              className="h-4 w-4 accent-teal-700"
              type="checkbox"
              onChange={(event) => setStockOnly(event.target.checked)}
            />
            In stock only
          </label>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              className={`h-11 rounded-md border px-3 text-sm font-bold ${
                category === item
                  ? "border-fuchsia-700 bg-fuchsia-700 text-white"
                  : "border-orange-200 bg-orange-50 text-orange-950"
              }`}
              key={item}
              type="button"
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              addToCart={addToCart}
              isWished={wishlist.includes(product.id)}
              key={product.id}
              product={product}
              toggleWishlist={toggleWishlist}
            />
          ))}
          {!filteredProducts.length ? (
            <div className="sm:col-span-2 xl:col-span-3">
              <EmptyState
                title="No products match"
                text="Try a higher price, lower rating, or a different category."
              />
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}

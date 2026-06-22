import { currency, freeShippingAt } from "../data";
import type { Theme, User, View } from "../types";
import { SummaryLine } from "./ui";

export function StoreHeader({
  cartCount,
  notice,
  setNotice,
  setView,
  theme,
  toggleTheme,
  user,
  view,
  wishlistCount,
}: {
  cartCount: number;
  notice: string;
  setNotice: (notice: string) => void;
  setView: (view: View) => void;
  theme: Theme;
  toggleTheme: () => void;
  user: User | null;
  view: View;
  wishlistCount: number;
}) {
  return (
    <header className="sticky top-0 z-20 border-b border-fuchsia-200 bg-white/90 shadow-sm backdrop-blur">
      <div className="bg-stone-950 px-4 py-2 text-center text-xs font-black uppercase tracking-[0.18em] text-amber-200">
        New season sale: free shipping on orders over {currency.format(freeShippingAt)}
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <button className="w-fit text-left" type="button" onClick={() => setView("shop")}>
            <span className="block text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-700">
              Kovai Kongu
            </span>
            <span className="text-2xl font-black tracking-tight text-orange-950">
              Modern Goods Store
            </span>
          </button>
          <nav className="flex flex-wrap gap-2">
            {[
              ["shop", "Shop"],
              ["wishlist", `Wishlist ${wishlistCount}`],
              ["cart", `Cart ${cartCount}`],
              ["orders", "Orders"],
              ["profile", user ? user.name.split(" ")[0] : "Login"],
            ].map(([key, label]) => (
              <button
                className={`h-10 rounded-md border px-3 text-sm font-bold transition ${
                  view === key
                    ? "border-fuchsia-700 bg-fuchsia-700 text-white"
                    : "border-orange-200 bg-orange-50 text-orange-950 hover:border-fuchsia-500"
                }`}
                key={key}
                type="button"
                onClick={() => setView(key as View)}
              >
                {label}
              </button>
            ))}
            <button
              className="h-10 rounded-md border border-teal-200 bg-teal-50 px-3 text-sm font-black text-teal-900"
              type="button"
              onClick={toggleTheme}
            >
              {theme === "light" ? "Dark mode" : "Light mode"}
            </button>
          </nav>
        </div>
        {notice ? (
          <div className="flex items-center justify-between rounded-md border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-bold text-teal-900">
            <span>{notice}</span>
            <button type="button" onClick={() => setNotice("")}>
              Dismiss
            </button>
          </div>
        ) : null}
      </div>
    </header>
  );
}

export function CartSummary({
  cartCount,
  setView,
  shipping,
  subtotal,
  tax,
  total,
}: {
  cartCount: number;
  setView: (view: View) => void;
  shipping: number;
  subtotal: number;
  tax: number;
  total: number;
}) {
  return (
    <aside className="h-fit rounded-lg border border-orange-200 bg-white p-5 shadow-sm lg:sticky lg:top-32">
      <div className="flex items-start justify-between border-b border-stone-200 pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-stone-500">Summary</p>
          <h2 className="mt-1 text-2xl font-black">Bag total</h2>
        </div>
        <span className="rounded-md bg-amber-100 px-2.5 py-1 text-xs font-black text-amber-900">
          {cartCount} items
        </span>
      </div>
      <div className="space-y-3 py-4 text-sm font-semibold text-stone-700">
        <SummaryLine label="Subtotal" value={currency.format(subtotal)} />
        <SummaryLine label="Shipping" value={shipping ? currency.format(shipping) : "Free"} />
        <SummaryLine label="Estimated tax" value={currency.format(tax)} />
      </div>
      <div className="flex items-center justify-between border-t border-stone-200 pt-4">
        <span className="text-lg font-black">Total</span>
        <span className="text-2xl font-black">{currency.format(total)}</span>
      </div>
      <button
        className="mt-5 h-12 w-full rounded-md bg-teal-700 px-4 text-sm font-black text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:bg-stone-300"
        disabled={!cartCount}
        type="button"
        onClick={() => setView("checkout")}
      >
        Checkout
      </button>
      <p className="mt-3 text-sm leading-6 text-stone-600">
        {subtotal >= freeShippingAt
          ? "Your order qualifies for free shipping."
          : `${currency.format(freeShippingAt - subtotal)} away from free shipping.`}
      </p>
    </aside>
  );
}

export function StoreFooter() {
  return (
    <footer className="mt-8 border-t border-orange-200 bg-stone-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.22em] text-amber-300">
            Kovai Kongu
          </p>
          <h2 className="mt-3 text-3xl font-black">Bright picks, quick checkout.</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-stone-300">
            Shop curated apparel, accessories, home pieces, and audio essentials with quick
            checkout and saved preferences.
          </p>
        </div>
        <div>
          <h3 className="font-black text-teal-200">Shop</h3>
          <div className="mt-3 space-y-2 text-sm font-semibold text-stone-300">
            <p>Footwear</p>
            <p>Apparel</p>
            <p>Audio</p>
            <p>Home</p>
          </div>
        </div>
        <div>
          <h3 className="font-black text-fuchsia-200">Service</h3>
          <div className="mt-3 space-y-2 text-sm font-semibold text-stone-300">
            <p>Free shipping over {currency.format(freeShippingAt)}</p>
            <p>Easy returns</p>
            <p>Secure checkout</p>
            <p>Order tracking</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { currency } from "../data";
import type { CartLine, SubmitHandler, User, View } from "../types";
import { EmptyState, Field, Panel } from "../components/ui";

export function CheckoutView({
  cartLines,
  placeOrder,
  setView,
  user,
}: {
  cartLines: CartLine[];
  placeOrder: SubmitHandler;
  setView: (view: View) => void;
  user: User | null;
}) {
  return (
    <Panel title="Checkout" eyebrow="Secure checkout">
      {cartLines.length ? (
        <form className="grid gap-5 lg:grid-cols-2" onSubmit={placeOrder}>
          <div className="space-y-4">
            {!user ? (
              <div className="rounded-md border border-amber-200 bg-amber-50 p-4 text-sm font-bold text-amber-900">
                Please log in or register from Profile before placing an order.
              </div>
            ) : null}
            <Field label="Full name" value={user?.name || ""} readOnly />
            <Field label="Email" value={user?.email || ""} readOnly />
            <Field label="Delivery address" value={user?.address || ""} readOnly />
            <button
              className="h-11 rounded-md border border-stone-300 px-4 text-sm font-black text-stone-800"
              type="button"
              onClick={() => setView("profile")}
            >
              Edit profile details
            </button>
          </div>
          <div className="space-y-3">
            {cartLines.map((item) => (
              <div
                className="flex items-center justify-between rounded-md border border-stone-200 bg-[#fbfaf7] p-3"
                key={item.productId}
              >
                <div>
                  <p className="font-black">{item.product.name}</p>
                  <p className="text-sm font-semibold text-stone-600">Qty {item.quantity}</p>
                </div>
                <p className="font-black">{currency.format(item.product.price * item.quantity)}</p>
              </div>
            ))}
            <button
              className="h-12 w-full rounded-md bg-stone-950 px-4 text-sm font-black text-white disabled:cursor-not-allowed disabled:bg-stone-300"
              disabled={!user}
              type="submit"
            >
              Place order
            </button>
          </div>
        </form>
      ) : (
        <EmptyState title="Nothing to checkout" text="Your bag is ready for products." />
      )}
    </Panel>
  );
}

import type { CartLine } from "../types";
import { LineItem } from "../components/line-item";
import { EmptyState, Panel } from "../components/ui";

export function CartView({
  cartLines,
  goCheckout,
  updateQuantity,
}: {
  cartLines: CartLine[];
  goCheckout: () => void;
  updateQuantity: (productId: number, quantity: number) => void;
}) {
  return (
    <Panel title="Shopping Cart" eyebrow="Review">
      {cartLines.length ? (
        <div className="space-y-3">
          {cartLines.map((item) => (
            <LineItem item={item} key={item.productId} updateQuantity={updateQuantity} />
          ))}
          <button
            className="mt-3 h-12 w-full rounded-md bg-teal-700 text-sm font-black text-white hover:bg-teal-800"
            type="button"
            onClick={goCheckout}
          >
            Continue to checkout
          </button>
        </div>
      ) : (
        <EmptyState title="Your cart is empty" text="Add a product to start a new order." />
      )}
    </Panel>
  );
}

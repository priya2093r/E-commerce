import { products } from "../data";
import { ProductCard } from "../components/product-card";
import { EmptyState, Panel } from "../components/ui";

export function WishlistView({
  addToCart,
  toggleWishlist,
  wishlist,
}: {
  addToCart: (productId: number) => void;
  toggleWishlist: (productId: number) => void;
  wishlist: number[];
}) {
  const wishedProducts = products.filter((product) => wishlist.includes(product.id));

  return (
    <Panel title="Wishlist" eyebrow="Saved for later">
      {wishedProducts.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {wishedProducts.map((product) => (
            <ProductCard
              addToCart={addToCart}
              isWished
              key={product.id}
              product={product}
              toggleWishlist={toggleWishlist}
            />
          ))}
        </div>
      ) : (
        <EmptyState title="No wishlist items" text="Save products from the catalog to compare them later." />
      )}
    </Panel>
  );
}

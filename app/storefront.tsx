"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { productById, products, freeShippingAt } from "./store/data";
import { readCookie, writeCookie } from "./store/cookies";
import type { AuthMode, CartItem, CartLine, Order, Theme, User, View, SortBy } from "./store/types";
import { CartSummary, StoreFooter, StoreHeader } from "./store/components/store-shell";
import { CartView } from "./store/views/cart-view";
import { CheckoutView } from "./store/views/checkout-view";
import { OrdersView } from "./store/views/orders-view";
import { ProfileView } from "./store/views/profile-view";
import { ShopView } from "./store/views/shop-view";
import { WishlistView } from "./store/views/wishlist-view";

export default function EcomClient() {
  const [view, setView] = useState<View>("shop");
  const [theme, setTheme] = useState<Theme>("light");
  const [authMode, setAuthMode] = useState<AuthMode>("login");
  const [user, setUser] = useState<User | null>(null);
  const [savedUsers, setSavedUsers] = useState<User[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(250);
  const [minRating, setMinRating] = useState(4.4);
  const [stockOnly, setStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortBy>("featured");
  const [authError, setAuthError] = useState("");
  const [notice, setNotice] = useState("");
  const [profileDraft, setProfileDraft] = useState<User>({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const loadedUser = readCookie<User | null>("aurora_user", null);
      setTheme(readCookie<Theme>("aurora_theme", "light"));
      setUser(loadedUser);
      setSavedUsers(readCookie<User[]>("aurora_users", []));
      setCart(readCookie<CartItem[]>("aurora_cart", []));
      setWishlist(readCookie<number[]>("aurora_wishlist", []));
      setOrders(readCookie<Order[]>("aurora_orders", []));
      if (loadedUser) setProfileDraft(loadedUser);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => writeCookie("aurora_theme", theme), [theme]);
  useEffect(() => writeCookie("aurora_user", user), [user]);
  useEffect(() => writeCookie("aurora_users", savedUsers), [savedUsers]);
  useEffect(() => writeCookie("aurora_cart", cart), [cart]);
  useEffect(() => writeCookie("aurora_wishlist", wishlist), [wishlist]);
  useEffect(() => writeCookie("aurora_orders", orders), [orders]);

  const cartLines = useMemo((): CartLine[] =>
    cart
      .map((item) => {
        const product = productById(item.productId);
        return product ? { ...item, product } : null;
      })
      .filter((x): x is CartLine => x !== null),
    [cart],
  );

  const subtotal = cartLines.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const shipping = subtotal === 0 || subtotal >= freeShippingAt ? 0 : 12;
  const tax = Math.round(subtotal * 0.07);
  const total = subtotal + shipping + tax;
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = [...products]
    .filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const search = `${product.name} ${product.category} ${product.description}`.toLowerCase();
      return (
        matchesCategory &&
        search.includes(query.toLowerCase()) &&
        product.price <= maxPrice &&
        product.rating >= minRating &&
        (!stockOnly || product.stock > 0)
      );
    })
    .sort((first, second) => {
      if (sortBy === "price-low") return first.price - second.price;
      if (sortBy === "price-high") return second.price - first.price;
      if (sortBy === "rating") return second.rating - first.rating;
      return first.id - second.id;
    });

  function addToCart(productId: number) {
    setCart((current) => {
      const existing = current.find((item) => item.productId === productId);
      if (existing) {
        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(item.quantity + 1, 9) }
            : item,
        );
      }
      return [...current, { productId, quantity: 1 }];
    });
    setNotice("Added to cart");
  }

  function updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      setCart((current) => current.filter((item) => item.productId !== productId));
      return;
    }

    setCart((current) =>
      current.map((item) =>
        item.productId === productId ? { ...item, quantity: Math.min(quantity, 9) } : item,
      ),
    );
  }

  function toggleWishlist(productId: number) {
    setWishlist((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId],
    );
  }

  function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAuthError("");

    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "").trim().toLowerCase();
    const name = String(form.get("name") || "").trim();

    if (!email) {
      setAuthError("Please enter an email address.");
      return;
    }

    if (authMode === "register") {
      if (!name) {
        setAuthError("Please enter your name.");
        return;
      }

      const nextUser = { name, email, phone: "", address: "" };
      setSavedUsers((current) => [
        ...current.filter((person) => person.email !== email),
        nextUser,
      ]);
      setUser(nextUser);
      setProfileDraft(nextUser);
      setNotice("Account created");
      return;
    }

    const existing = savedUsers.find((person) => person.email === email);
    if (!existing) {
      setAuthError("No account found. Register first to create one.");
      return;
    }

    setUser(existing);
    setProfileDraft(existing);
    setNotice("Signed in");
  }

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setUser(profileDraft);
    setSavedUsers((current) => [
      ...current.filter((person) => person.email !== profileDraft.email),
      profileDraft,
    ]);
    setNotice("Profile saved");
  }

  function placeOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!user) {
      setView("profile");
      setNotice("Sign in before checkout");
      return;
    }

    if (cartLines.length === 0) return;

    const order: Order = {
      id: `AUR-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      total,
      status: "Processing",
      items: cart,
    };

    setOrders((current) => [order, ...current]);
    setCart([]);
    setView("orders");
    setNotice("Order placed");
  }

  function signOut() {
    setUser(null);
    setProfileDraft({ name: "", email: "", phone: "", address: "" });
    setNotice("Signed out");
  }

  return (
    <main className={`theme-${theme} min-h-screen bg-[#fffaf3] text-stone-950`}>
      <StoreHeader
        cartCount={cartCount}
        notice={notice}
        setNotice={setNotice}
        setView={setView}
        theme={theme}
        toggleTheme={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
        user={user}
        view={view}
        wishlistCount={wishlist.length}
      />

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <section className="min-w-0">
          {view === "shop" ? (
            <ShopView
              addToCart={addToCart}
              category={category}
              filteredProducts={filteredProducts}
              maxPrice={maxPrice}
              minRating={minRating}
              query={query}
              setCategory={setCategory}
              setMaxPrice={setMaxPrice}
              setMinRating={setMinRating}
              setQuery={setQuery}
              setSortBy={setSortBy}
              setStockOnly={setStockOnly}
              sortBy={sortBy}
              stockOnly={stockOnly}
              toggleWishlist={toggleWishlist}
              wishlist={wishlist}
            />
          ) : null}
          {view === "wishlist" ? (
            <WishlistView
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              wishlist={wishlist}
            />
          ) : null}
          {view === "cart" ? (
            <CartView
              cartLines={cartLines}
              goCheckout={() => setView("checkout")}
              updateQuantity={updateQuantity}
            />
          ) : null}
          {view === "checkout" ? (
            <CheckoutView
              cartLines={cartLines}
              placeOrder={placeOrder}
              setView={setView}
              user={user}
            />
          ) : null}
          {view === "orders" ? <OrdersView orders={orders} /> : null}
          {view === "profile" ? (
            <ProfileView
              authError={authError}
              authMode={authMode}
              handleAuth={handleAuth}
              profileDraft={profileDraft}
              saveProfile={saveProfile}
              setAuthMode={setAuthMode}
              setProfileDraft={setProfileDraft}
              signOut={signOut}
              user={user}
            />
          ) : null}
        </section>

        <CartSummary
          cartCount={cartCount}
          setView={setView}
          shipping={shipping}
          subtotal={subtotal}
          tax={tax}
          total={total}
        />
      </div>

      <StoreFooter />
    </main>
  );
}

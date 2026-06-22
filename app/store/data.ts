import type { Product } from "./types";

export const products: Product[] = [
  {
    id: 1,
    name: "Aero Knit Sneakers",
    category: "Footwear",
    price: 129,
    rating: 4.8,
    stock: 18,
    accent: "#2563eb",
    shadow: "#bfdbfe",
    tag: "New",
    description: "Lightweight daily trainers with a breathable mesh upper.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    name: "Relaxed Linen Shirt",
    category: "Apparel",
    price: 74,
    rating: 4.6,
    stock: 31,
    accent: "#0f766e",
    shadow: "#99f6e4",
    tag: "Best seller",
    description: "Relaxed linen shirt with soft structure and cool drape.",
    image:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    name: "Canvas Carry Tote",
    category: "Bags",
    price: 96,
    rating: 4.7,
    stock: 12,
    accent: "#b45309",
    shadow: "#fde68a",
    tag: "Limited",
    description: "Everyday canvas tote with protected laptop storage.",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    name: "Wireless Noise Pods",
    category: "Audio",
    price: 149,
    rating: 4.9,
    stock: 9,
    accent: "#0891b2",
    shadow: "#cffafe",
    tag: "Popular",
    description: "Compact wireless earbuds with rich sound and all-day charging.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 5,
    name: "Cloud Rib Hoodie",
    category: "Apparel",
    price: 88,
    rating: 4.5,
    stock: 24,
    accent: "#be123c",
    shadow: "#fecdd3",
    tag: "Soft touch",
    description: "Midweight rib hoodie with a brushed inner finish.",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 6,
    name: "Nest Ceramic Set",
    category: "Home",
    price: 64,
    rating: 4.4,
    stock: 20,
    accent: "#4d7c0f",
    shadow: "#d9f99d",
    tag: "Gift pick",
    description: "Stackable ceramic bowls with a satin glaze finish.",
    image:
      "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80",
  },
];

export const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))];
export const freeShippingAt = 250;

export const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function productById(productId: number) {
  return products.find((product) => product.id === productId);
}

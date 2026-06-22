import type { FormEvent } from "react";

export type View = "shop" | "wishlist" | "cart" | "checkout" | "orders" | "profile";
export type AuthMode = "login" | "register";
export type SortBy = "featured" | "price-low" | "price-high" | "rating";
export type Theme = "light" | "dark";

export type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
  accent: string;
  shadow: string;
  tag: string;
  description: string;
  image: string;
};

export type CartItem = {
  productId: number;
  quantity: number;
};

export type User = {
  name: string;
  email: string;
  phone: string;
  address: string;
};

export type Order = {
  id: string;
  date: string;
  total: number;
  status: string;
  items: CartItem[];
};

export type CartLine = CartItem & { product: Product };

export type SubmitHandler = (event: FormEvent<HTMLFormElement>) => void;

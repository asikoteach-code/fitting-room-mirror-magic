export type AiStatus = "pending" | "processing" | "ready" | "failed";
export type CategoryGroup = "Women" | "Men" | "Kids";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: CategoryGroup;
  type: string;
  image: string;
  images: string[];
  colors: { name: string; hex: string }[];
  sizes: string[];
  sku: string;
  stock: number;
  enabled: boolean;
  featured: boolean;
  aiStatus: AiStatus;
  tryOns: number;
}

export interface Category {
  id: string;
  name: string;
  group: CategoryGroup | "Collection";
  image: string;
  description: string;
  enabled: boolean;
}

export interface KioskDevice {
  id: string;
  name: string;
  location: string;
  code: string;
  online: boolean;
  enabled: boolean;
  idleTimeout: number;
  sessionDuration: number;
  lastSeen: string;
}

export interface Store {
  id: string;
  name: string;
  slug: string;
  location: string;
  plan: "Studio" | "Boutique" | "Flagship";
  status: "active" | "suspended";
  products: number;
  tryOns: number;
  kiosks: number;
  monthlyRevenue: number;
}
